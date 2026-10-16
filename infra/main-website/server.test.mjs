import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { request } from 'node:http';
import { createMainSiteServer } from './server.mjs';

async function fixture(t, options = {}) {
  const root = await mkdtemp(join(tmpdir(), 'sthuthi-main-server-test-'));
  await mkdir(join(root, 'dist', 'blog', 'example'), { recursive: true });
  await mkdir(join(root, 'dist', 'assets'), { recursive: true });
  await mkdir(join(root, 'dist', 'credentials'), { recursive: true });
  await writeFile(join(root, 'dist', 'index.html'), '<title>Sthuthi Technologies</title>');
  await writeFile(join(root, 'dist', '404.html'), '<title>Not found</title>');
  await writeFile(join(root, 'dist', 'blog', 'example', 'index.html'), '<title>Example article</title>');
  await writeFile(join(root, 'dist', 'assets', 'app-12345678.js'), 'console.log("site")');
  // Fixtures live only in the OS temporary directory, never public/credentials.
  await writeFile(join(root, 'dist', 'credentials', 'test.json'), '{"status":"revoked"}');
  await writeFile(join(root, 'dist', 'credentials', 'test.jpg'), 'test-photo');
  await writeFile(join(root, 'private.txt'), 'must never be served');
  await symlink(join(root, 'private.txt'), join(root, 'dist', 'leak.txt'));
  const submitted = [];
  const server = await createMainSiteServer({ directory: join(root, 'dist'), contactHandler: async (req, res) => { submitted.push(req.body); res.status(200).json({ ok: true }); }, ...options });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); });
  const call = (path, { method = 'GET', headers = {}, body } = {}) => new Promise((resolve, reject) => {
    const req = request({ host: '127.0.0.1', port: server.address().port, path, method, headers: { host: 'sthuthi-tech.com', connection: 'close', ...headers } }, res => {
      const chunks = []; res.on('data', chunk => chunks.push(chunk)); res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString() }));
    });
    req.on('error', reject); req.end(body);
  });
  return { call, submitted };
}
const valid = { name: 'Test Person', email: 'test@example.com', company: 'Test', reason: 'book-track', message: 'A test enquiry only.' };
const contact = (body = valid, headers = {}) => ({ method: 'POST', headers: { origin: 'https://sthuthi-tech.com', 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });

test('credential records, photos and missing lookups are never cached, including HEAD and query strings', async t => {
  const { call } = await fixture(t);
  for (const method of ['GET', 'HEAD']) {
    for (const path of ['/credentials/test.json', '/credentials/test.jpg', '/credentials/missing.json', '/credentials/missing.jpg?rev=2']) {
      const response = await call(path, { method });
      assert.equal(response.status, path.includes('missing') ? 404 : 200, path);
      assert.equal(response.headers['cache-control'], 'no-store', path);
      if (method === 'HEAD') assert.equal(response.body, '');
    }
  }
  assert.equal((await call('/credentials/test.json')).headers['content-type'], 'application/json');
  assert.equal((await call('/credentials/test.jpg')).headers['content-type'], 'image/jpeg');
  assert.equal((await call('/')).headers['cache-control'], 'no-cache');
  assert.equal((await call('/unknown')).headers['cache-control'], 'no-cache');
});

test('serves real prerendered routes, HEAD, immutable hashed assets and real 404 without an SPA fallback', async t => {
  const { call } = await fixture(t);
  assert.match((await call('/')).body, /Sthuthi Technologies/);
  assert.match((await call('/blog/example?campaign=aws')).body, /Example article/);
  const head = await call('/blog/example', { method: 'HEAD' }); assert.equal(head.status, 200); assert.equal(head.body, '');
  const asset = await call('/assets/app-12345678.js'); assert.equal(asset.status, 200); assert.match(asset.headers['cache-control'], /immutable/); assert.match(asset.headers['content-type'], /javascript/);
  const unknown = await call('/unknown'); assert.equal(unknown.status, 404); assert.match(unknown.body, /Not found/);
  assert.equal((await call('/api/v1/auth/login')).status, 404);
});
test('preserves canonical and legacy redirects with query strings and rejects foreign host routing', async t => {
  const { call } = await fixture(t);
  const www = await call('/blog/example?utm_source=test', { headers: { host: 'www.sthuthi-tech.com' } }); assert.equal(www.status, 308); assert.equal(www.headers.location, 'https://sthuthi-tech.com/blog/example?utm_source=test');
  for (const [source, destination] of [['/certifications/microsoft-copilot', '/certifications/github-copilot'], ['/blog/microsoft-copilot-certification', '/blog/github-copilot-certification']]) {
    const legacy = await call(source + '?source=old'); assert.equal(legacy.status, 308); assert.equal(legacy.headers.location, destination + '?source=old');
  }
  assert.equal((await call('/', { headers: { host: 'academy.sthuthi-tech.com' } })).status, 421);
  assert.equal((await call('/', { headers: { host: 'sthuthi-tech.com.attacker.invalid' } })).status, 421);
  assert.equal((await call('/health/ready', { headers: { host: '10.42.10.1:8080' } })).status, 200);
});
test('rejects encoded traversal, hidden files and static-root symlink escapes', async t => {
  const { call } = await fixture(t);
  for (const path of ['/%2e%2e/private.txt', '/.env', '/%2eenv', '/bad%00path', '/%5cprivate.txt', '/bad%ZZ']) assert.equal((await call(path)).status, 400, path);
  const escaped = await call('/leak.txt'); assert.equal(escaped.status, 500); assert.ok(!escaped.body.includes('must never be served')); assert.ok(!escaped.body.includes(tmpdir()));
});
test('adapts the existing contact function without contacting a provider and refuses forged origins or unsafe bodies', async t => {
  // This case tests body contracts; the separate test below exercises rate limits.
  const { call, submitted } = await fixture(t, { contactLimit: 20 });
  const result = await call('/api/contact', contact()); assert.equal(result.status, 200); assert.deepEqual(submitted, [valid]);
  assert.equal((await call('/api/contact')).status, 405);
  assert.equal((await call('/api/contact', contact(valid, { origin: 'https://attacker.invalid' }))).status, 403);
  assert.equal((await call('/api/contact', contact(valid, { 'content-type': 'text/plain' }))).status, 415);
  for (const body of [null, [], { ...valid, track: {} }, { ...valid, administrativeRole: 'admin' }, { ...valid, message: 'x'.repeat(8001) }]) assert.equal((await call('/api/contact', contact(body))).status, 400);
  assert.equal(submitted.length, 1);
});
test('bounds contact requests and uses only the ALB-appended last address in explicitly trusted mode', async t => {
  const { call, submitted } = await fixture(t, { trustAlb: true, contactLimit: 1 });
  assert.equal((await call('/api/contact', contact(valid, { 'x-forwarded-for': '1.1.1.1, 203.0.113.10' }))).status, 200);
  assert.equal((await call('/api/contact', contact(valid, { 'x-forwarded-for': '2.2.2.2, 203.0.113.10' }))).status, 429);
  assert.equal((await call('/api/contact', contact(valid, { 'x-forwarded-for': 'invalid' }))).status, 403);
  const oversized = await call('/api/contact', contact({ ...valid, message: 'x'.repeat(17000) }, { 'x-forwarded-for': '203.0.113.11' })); assert.equal(oversized.status, 413);
  assert.equal(submitted.length, 1);
});
