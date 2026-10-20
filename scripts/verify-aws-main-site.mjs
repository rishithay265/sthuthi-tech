import assert from 'node:assert/strict';
import { request } from 'node:http';
import { resolve } from 'node:path';
import { getRoutes } from '../dist-ssr/entry-server.js';
import { createMainSiteServer } from '../infra/main-website/server.mjs';

// Verify the real complete build, not only a synthetic static-server fixture.
const server = await createMainSiteServer({ directory: resolve('dist'), contactHandler: async (_req, res) => res.status(503).json({ ok: false }) });
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const read = path => new Promise((resolve, reject) => {
  const req = request({ host: '127.0.0.1', port: server.address().port, path, headers: { host: 'sthuthi-tech.com', connection: 'close' } }, res => {
    const chunks = []; res.on('data', chunk => chunks.push(chunk)); res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString(), headers: res.headers }));
  });
  req.on('error', reject); req.end();
});
try {
  const routes = getRoutes();
  assert.ok(routes.length > 0);
  for (const route of routes) {
    const result = await read(route);
    assert.equal(result.status, 200, route);
    assert.match(result.body, /<title>[^<]+<\/title>/, route);
    assert.ok(result.body.includes('https://sthuthi-tech.com' + route), `Canonical missing: ${route}`);
    assert.match(result.headers['content-type'], /^text\/html/, route);
  }
  assert.equal((await read('/this-page-does-not-exist')).status, 404);
  console.log(JSON.stringify({ routesVerified: routes.length, prerenderedTitles: true, canonicalUrls: true, realNotFound: true, providerCalls: 0 }));
} finally {
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
