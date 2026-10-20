import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const exec=promisify(execFile);
const origin='https://sthuthi-tech.com';
const {images}=JSON.parse(await readFile('public/blog/content-plan-editorial-manifest.json','utf8'));
const get=async path=>(await exec('curl',['--fail','--silent','--show-error','--max-time','30',origin+path],{encoding:'buffer',maxBuffer:8*1024*1024})).stdout;
const digest=b=>createHash('sha256').update(b).digest('hex');
const slugs=[...new Set(images.map(x=>x.slug))];
for(const slug of slugs){
  const html=(await get('/blog/'+slug)).toString();
  const expected=images.filter(x=>x.slug===slug);
  for(const image of expected)assert.ok(html.includes(image.path.slice(6)),`${image.key} not rendered`);
  const srcs=[...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(x=>x[1]).filter(x=>x.startsWith('/blog/'));
  assert.deepEqual(srcs,expected.map(x=>x.path.slice(6)),`${slug}: unexpected or borrowed article illustration`);
  const old=(await exec('curl',['--silent','--show-error','--max-time','20','--output','/dev/null','--write-out','%{http_code}',origin+'/blog/'+slug+'/featured.png'])).stdout;
  assert.equal(old,'404',`${slug}: old placeholder still publicly served`);
  console.log(`Article verified: ${slug} (${expected.length} images)`);
}
let next=0;
await Promise.all(Array.from({length:4},async()=>{while(next<images.length){const x=images[next++];const [actual,local]=await Promise.all([get(x.path.slice(6)),readFile(x.path)]);assert.equal(digest(actual),digest(local),`Published bytes differ: ${x.path}`);assert.equal(actual.readUInt32BE(16),x.width);assert.equal(actual.readUInt32BE(20),x.height);}}));
console.log(JSON.stringify({articles:slugs.length,images:images.length,publishedHashesMatch:true,dimensions:true,placeholderCovers404:true,borrowedIllustrationsRemoved:true}));
