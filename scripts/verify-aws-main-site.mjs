import assert from 'node:assert/strict';
import { request } from 'node:http';
import { resolve } from 'node:path';
import { getRoutes } from '../dist-ssr/entry-server.js';
import { createMainSiteServer } from '../infra/main-website/server.mjs';
import { PRODUCTS } from '../src/lib/products.ts';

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
  // Every product page shows the catalog price in its buy box and JSON-LD offer,
  // and the generated feed lists the same seven prices.
  for (const product of PRODUCTS) {
    const page = await read(product.path);
    assert.ok(page.body.includes(`data-product-sku="${product.sku}"`), `Buy box missing: ${product.path}`);
    assert.ok(page.body.includes(`data-product-price="${product.unitAmount}"`), `Price mismatch: ${product.path}`);
    assert.ok(page.body.includes(`"price":"${(product.unitAmount / 100).toFixed(2)}"`), `Offer price missing: ${product.path}`);
  }
  const feed = await read('/product-feed.csv');
  assert.equal(feed.status, 200); assert.match(feed.headers['content-type'], /^text\/csv/);
  const feedRows = feed.body.trim().split('\n').slice(1);
  assert.equal(feedRows.length, PRODUCTS.length);
  for (const product of PRODUCTS) assert.ok(feedRows.some(row => row.startsWith(product.sku + ',') && row.includes(`,${(product.unitAmount / 100).toFixed(2)} USD,`)), `Feed price mismatch: ${product.sku}`);
  const success = await read('/checkout/success');
  assert.match(success.body, /noindex/);
  console.log(JSON.stringify({ routesVerified: routes.length, prerenderedTitles: true, canonicalUrls: true, realNotFound: true, productPrices: PRODUCTS.length, feedRows: feedRows.length, providerCalls: 0 }));
} finally {
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
