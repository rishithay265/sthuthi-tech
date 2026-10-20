import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { getRoutes } from '../dist-ssr/entry-server.js';

// curl uses this host's working proxy/network configuration consistently.
// Do not interpret intermittent local Node transport timeouts as site failures.
const run = promisify(execFile);
async function networkFetch(url, options = {}) {
  const destination = new URL(url);
  assert.ok(['sthuthi-tech.com', 'www.sthuthi-tech.com'].includes(destination.hostname));
  const args = ['-sS', '--connect-timeout', '10', '--max-time', '20', '--dump-header', '-', '--output', '-'];
  for (const [key, value] of Object.entries(options.headers ?? {})) args.push('-H', `${key}: ${value}`);
  if (options.method) args.push('-X', options.method);
  if (options.body !== undefined) args.push('--data-binary', options.body);
  args.push(destination.href);
  const {stdout} = await run('curl', args, {maxBuffer: 5 * 1024 * 1024});
  let rest = stdout;
  let status;
  let responseHeaders;
  // HTTPS proxy CONNECT headers may precede the actual response headers.
  while (rest.startsWith('HTTP/')) {
    const end = rest.indexOf('\r\n\r\n');
    assert.ok(end >= 0, 'Missing response header boundary');
    const lines = rest.slice(0, end).split('\r\n');
    status = Number(lines.shift().match(/^HTTP\/\S+\s+(\d+)/)?.[1]);
    responseHeaders = new Map(lines.map(line => {const split = line.indexOf(':'); return [line.slice(0, split).toLowerCase(), line.slice(split + 1).trim()];}));
    rest = rest.slice(end + 4);
  }
  assert.ok(status && responseHeaders, 'Missing HTTP response');
  return {status, headers: responseHeaders, body: {cancel: async () => {}}, text: async () => rest, json: async () => JSON.parse(rest)};
}

const preflight = process.argv.includes('--preflight');
const headers = preflight ? {'x-sthuthi-deployment-check': 'aws-main-20261014'} : {};
const inventory = getRoutes();
assert.ok(inventory.length > 0, 'Build dist-ssr before running production smoke tests');
const call = (path, options = {}) => networkFetch(new URL(path, 'https://sthuthi-tech.com'), {...options, headers: {...headers, ...options.headers}});
let count = 0;
for (let start = 0; start < inventory.length; start += 3) {
  await Promise.all(inventory.slice(start, start + 3).map(async path => {
    const response = await call(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type'), /text\/html/);
    const html = await response.text();
    assert.match(html, /<title>[^<]+<\/title>/);
    const links = html.match(/<link\b[^>]*>/g) ?? [];
    const canonical = links.find(link => /rel="canonical"/.test(link))?.match(/href="([^"]+)"/)?.[1];
    assert.equal(canonical?.replace(/\/$/, ''), new URL(path, 'https://sthuthi-tech.com').href.replace(/\/$/, ''), path);
    count++;
  }));
}
for (const [path, destination] of [['/certifications/microsoft-copilot', '/certifications/github-copilot'], ['/blog/microsoft-copilot-certification', '/blog/github-copilot-certification']]) {
  const response = await call(path + '?check=aws');
  assert.equal(response.status, 308);
  assert.equal(response.headers.get('location'), destination + '?check=aws');
  await response.body?.cancel();
}
const www = await networkFetch('https://www.sthuthi-tech.com/contact?check=aws', {headers});
assert.equal(www.status, 308);
assert.equal(www.headers.get('location'), 'https://sthuthi-tech.com/contact?check=aws');
await www.body?.cancel();
if (!preflight) {
  const legacyIcon = await call('/favicon.ico');
  assert.equal(legacyIcon.status, 301);
  assert.equal(new URL(legacyIcon.headers.get('location')).href, 'https://sthuthi-tech.com/brand/logo-mark-round.png');
  await legacyIcon.body?.cancel();
  for (const host of ['sthuthi-tech.com', 'www.sthuthi-tech.com']) {
    const http = await networkFetch(`http://${host}/contact?check=aws`);
    assert.equal(http.status, 301);
    assert.equal(new URL(http.headers.get('location')).href, 'https://sthuthi-tech.com/contact?check=aws');
    await http.body?.cancel();
  }
}
for (const [path, expected] of [['/brand/logo-mark-round.png', 200], ['/robots.txt', 200], ['/sitemap.xml', 200], ['/aws-deployment-not-found-check', 404], ['/api/v1/auth/login', 404]]) {
  const response = await call(path);
  assert.equal(response.status, expected, path);
  await response.body?.cancel();
}
const root = await (await call('/')).text();
const assetPaths = [...new Set([...root.matchAll(/(?:src|href)="(\/assets\/[^"?]+)"/g)].map(match => match[1]))];
assert.ok(assetPaths.length > 0);
for (const path of assetPaths) {const response = await call(path); assert.equal(response.status, 200, path); await response.body?.cancel();}
const honeypot = await call('/api/contact', {method: 'POST', headers: {origin: 'https://sthuthi-tech.com', 'content-type': 'application/json'}, body: JSON.stringify({website: 'deployment-honeypot-check'})});
assert.equal(honeypot.status, 200);
assert.deepEqual(await honeypot.json(), {ok: true});
const forged = await call('/api/contact', {method: 'POST', headers: {origin: 'https://attacker.invalid', 'content-type': 'application/json'}, body: '{}'});
assert.equal(forged.status, 403);
await forged.body?.cancel();
console.log(JSON.stringify({preflight, verifiedPages: count, canonicalUrls: true, assets: assetPaths.length, configuredFavicon: true, httpAndLegacyIconRedirects: !preflight, wwwAndLegacyRedirects: true, real404: true, contactHoneypotAndOriginChecks: true, actualEmailDeliveryTested: false}));
