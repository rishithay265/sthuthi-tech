import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const exec = promisify(execFile);
const base = 'https://sthuthi-tech.com';
const output = process.argv[2] ?? 'output/search-console-repair-2026-10-16/crawl.json';
const attribute = (tag, name) => tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'))?.[1] ?? '';
const decode = s => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'");
async function get(url) {
  const { stdout } = await exec('curl', ['-sS', '--max-time', '30', '--connect-timeout', '10', '-A', 'Sthuthi-Technical-SEO-Audit/1.0', '-w', '\n__SEO_RESULT__%{http_code}\t%{content_type}\t%{redirect_url}', url], { maxBuffer: 5 * 1024 * 1024 });
  const cut = stdout.lastIndexOf('\n__SEO_RESULT__');
  const [status, contentType, redirect] = stdout.slice(cut + 15).split('\t');
  return { status: Number(status), contentType, redirect, body: stdout.slice(0, cut) };
}
async function mapLimit(items, fn) {
  const results = new Array(items.length); let cursor = 0;
  await Promise.all(Array.from({length:4}, async () => { while(cursor < items.length) { const i = cursor++; try { results[i] = await fn(items[i]); } catch(error) { results[i] = {url:items[i],error:error.message}; } } }));
  return results;
}
const sitemap = await get(base + '/sitemap.xml');
if(sitemap.status !== 200 || !sitemap.body.includes('http://www.sitemaps.org/schemas/sitemap/0.9')) throw Error('Sitemap unavailable or invalid namespace');
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => decode(m[1]));
if(new Set(urls).size !== urls.length) throw Error('Duplicate sitemap URLs');
const audit = async url => {
  const response = await get(url), html = response.body;
  const links = [...html.matchAll(/<a\b[^>]*>/gi)].map(m=>attribute(m[0],'href')).filter(Boolean).map(href=>{try{return new URL(decode(href),url)}catch{return null}}).filter(u=>u?.origin===base&&!u.search).map(u=>u.origin+u.pathname).filter(u=>!u.includes('/api/')&&!u.endsWith('.txt'));
  const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)].filter(m=>attribute(m[0],'rel').toLowerCase()==='canonical').map(m=>decode(attribute(m[0],'href')));
  const robots = [...html.matchAll(/<meta\b[^>]*>/gi)].filter(m=>['robots','googlebot'].includes(attribute(m[0],'name').toLowerCase())).map(m=>attribute(m[0],'content'));
  const jsonLd = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const invalidJsonLd = jsonLd.map(m=>{try{JSON.parse(m[1]);return null}catch(e){return e.message}}).filter(Boolean);
  return {url,status:response.status,contentType:response.contentType,redirect:response.redirect,title:decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]??''),canonicals,robots,hasH1:/<h1\b/i.test(html),jsonLdBlocks:jsonLd.length,invalidJsonLd,links:[...new Set(links)],bytes:Buffer.byteLength(html)};
};
const pages = await mapLimit(urls,audit);
const extra = [...new Set(pages.flatMap(p=>p.links??[]))].filter(u=>!urls.includes(u)&&!u.endsWith('.png')&&!u.endsWith('.jpg')).slice(0,150);
const extras = await mapLimit(extra,audit);
const incoming = Object.fromEntries(urls.map(url=>[url,pages.filter(p=>p.url!==url&&p.links?.includes(url)).length]));
const files = await mapLimit(['/robots.txt','/llms.txt','/llms-full.txt'],async p=>{const r=await get(base+p);return {url:base+p,status:r.status,contentType:r.contentType,bytes:Buffer.byteLength(r.body),body:r.body.slice(0,25000)}});
const issues = pages.flatMap(p=>[...(p.error?[`${p.url}: ${p.error}`]:[]),...(p.status!==200?[`${p.url}: status ${p.status}`]:[]),...(p.canonicals?.length!==1||p.canonicals?.[0]!==p.url?[`${p.url}: canonical mismatch`]:[]),...(p.robots?.some(r=>/noindex|none/i.test(r))?[`${p.url}: noindex in sitemap`]:[]),...(!p.hasH1?[`${p.url}: missing H1`]:[]),...(p.invalidJsonLd?.length?[`${p.url}: invalid JSON-LD`]:[]),...(incoming[p.url]===0?[`${p.url}: no incoming links from other sitemap pages`]:[])]);
const result={checkedAt:new Date().toISOString(),origin:base,sitemapUrls:urls.length,pages,extras,incoming,files,issues};
await mkdir(path.dirname(output),{recursive:true}); await writeFile(output,JSON.stringify(result,null,2));
console.log(JSON.stringify({output,urls:urls.length,extraLinks:extras.length,issues,extraNon200:extras.filter(p=>p.status!==200).map(p=>({url:p.url,status:p.status,redirect:p.redirect,error:p.error})),files:files.map(({url,status,contentType})=>({url,status,contentType}))},null,2));
