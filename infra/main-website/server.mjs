import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { isIP } from 'node:net';
import { pipeline } from 'node:stream/promises';
import { pathToFileURL } from 'node:url';

const canonical = 'https://sthuthi-tech.com';
const redirects = new Map([
  ['/certifications/microsoft-copilot', '/certifications/github-copilot'],
  ['/blog/microsoft-copilot-certification', '/blog/github-copilot-certification'],
]);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.csv': 'text/csv; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.mp4': 'video/mp4' };

export async function createMainSiteServer({ directory, contactHandler, checkoutHandler, webhookHandler, orderSummaryHandler, trustAlb = false, contactLimit = 5, checkoutLimit = 30, summaryLimit = 60, now = Date.now }) {
  const root = await realpath(directory);
  await stat(resolve(root, 'index.html'));
  await stat(resolve(root, '404.html'));
  // Per-client request budgets, one map per endpoint, each a 15-minute window.
  const budgets = { contact: new Map(), checkout: new Map(), summary: new Map() };
  const overBudget = (name, client, limit) => {
    const claims = budgets[name]; const at = now();
    for (const [key, entry] of claims) if (entry.until <= at) claims.delete(key);
    const previous = claims.get(client) ?? { count: 0, until: at + 900000 };
    if (claims.size >= 10000 && !claims.has(client) || previous.count >= limit) return true;
    previous.count++; claims.set(client, previous);
    return false;
  };
  // Trusted only on private tasks accepting ingress exclusively from the
  // configured ALB security group, with ALB XFF append mode verified.
  const clientOf = req => {
    const xff = req.headers['x-forwarded-for'];
    const client = trustAlb && typeof xff === 'string' ? xff.split(',').at(-1).trim() : req.socket.remoteAddress;
    return client && isIP(client) ? client : undefined;
  };
  const readBody = async (req, res, max) => {
    let length = 0; const chunks = [];
    for await (const chunk of req) { length += chunk.length; if (length <= max) chunks.push(chunk); else { json(res, 413, { ok: false }); req.resume(); return undefined; } }
    return Buffer.concat(chunks);
  };
  const json = (res, status, body) => { res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(body)); };
  const file = async (res, path, status, head, noStore = false) => {
    const actual = await realpath(path);
    if (!actual.startsWith(root + sep)) throw new Error('Outside static root');
    const info = await stat(actual);
    if (!info.isFile()) throw new Error('Not a file');
    res.writeHead(status, { 'content-type': mime[extname(actual)] ?? 'application/octet-stream', 'content-length': info.size,
      'cache-control': noStore || actual.startsWith(resolve(root, 'credentials') + sep) ? 'no-store' : actual.endsWith('.html') ? 'no-cache' : actual.includes(`${sep}assets${sep}`) && /-[\w-]{8,}\./.test(actual) ? 'public,max-age=31536000,immutable' : 'public,max-age=3600' });
    if (head) res.end(); else await pipeline(createReadStream(actual), res);
  };
  const server = createServer({ maxHeaderSize: 16384 }, async (req, res) => {
    res.setHeader('x-content-type-options', 'nosniff');
    res.setHeader('referrer-policy', 'strict-origin-when-cross-origin');
    res.setHeader('x-frame-options', 'DENY');
    res.setHeader('strict-transport-security', 'max-age=31536000');
    try {
      const raw = req.url ?? '';
      if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes('#')) return json(res, 400, { ok: false });
      const cut = raw.indexOf('?');
      const rawPath = cut < 0 ? raw : raw.slice(0, cut);
      const query = cut < 0 ? '' : raw.slice(cut);
      let pathname;
      try { pathname = decodeURIComponent(rawPath); } catch { return json(res, 400, { ok: false }); }
      if (pathname.includes('\\') || /[\u0000-\u001f\u007f]/.test(pathname) || pathname.split('/').some(part => part === '.' || part === '..' || part.startsWith('.'))) return json(res, 400, { ok: false });
      if (['GET', 'HEAD'].includes(req.method) && ['/health/live', '/health/ready'].includes(pathname)) return json(res, 200, { ok: true });
      const host = req.headers.host;
      if (host !== 'sthuthi-tech.com' && host !== 'www.sthuthi-tech.com') return json(res, 421, { ok: false });
      if (host === 'www.sthuthi-tech.com') { res.writeHead(308, { location: canonical + raw }); return res.end(); }
      if (pathname === '/api/contact') {
        if (req.method !== 'POST') { res.setHeader('allow', 'POST'); return json(res, 405, { ok: false }); }
        if (req.headers.origin !== canonical) return json(res, 403, { ok: false, error: 'Request origin is not permitted.' });
        if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] ?? '')) return json(res, 415, { ok: false });
        const client = clientOf(req);
        if (!client) return json(res, 403, { ok: false });
        if (overBudget('contact', client, contactLimit)) return json(res, 429, { ok: false });
        const raw = await readBody(req, res, 16384);
        if (!raw) return;
        let body;
        try { body = JSON.parse(raw.toString('utf8')); } catch { return json(res, 400, { ok: false }); }
        if (!body || Array.isArray(body) || typeof body !== 'object' || Object.entries(body).some(([key, value]) => !['name', 'email', 'company', 'reason', 'track', 'message', 'website'].includes(key) || typeof value !== 'string' || value.length > (key === 'message' ? 8000 : 500))) return json(res, 400, { ok: false });
        let status = 200; let ended = false;
        await contactHandler({ method: 'POST', body }, { status(code) { status = code; return this; }, json(value) { if (!ended) { ended = true; json(res, status, value); } } });
        if (!ended) json(res, 502, { ok: false, error: 'Contact delivery was not confirmed.' });
        return;
      }
      if (pathname === '/api/checkout' && checkoutHandler) {
        if (req.method !== 'POST') { res.setHeader('allow', 'POST'); return json(res, 405, { ok: false }); }
        if (req.headers.origin !== canonical) return json(res, 403, { ok: false, error: 'Request origin is not permitted.' });
        if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] ?? '')) return json(res, 415, { ok: false });
        const client = clientOf(req);
        if (!client) return json(res, 403, { ok: false });
        if (overBudget('checkout', client, checkoutLimit)) return json(res, 429, { ok: false, error: 'Too many checkout attempts. Please wait a few minutes.' });
        const raw = await readBody(req, res, 1024);
        if (!raw) return;
        let body;
        try { body = JSON.parse(raw.toString('utf8')); } catch { return json(res, 400, { ok: false }); }
        // oppref/obref: the OpenAI pixel's own first-party cookies, forwarded for ad attribution.
        const optionalRef = key => body[key] === undefined || (typeof body[key] === 'string' && body[key].length <= 512);
        if (!body || Array.isArray(body) || typeof body !== 'object' || Object.keys(body).some(key => !['sku', 'quantity', 'oppref', 'obref'].includes(key)) || typeof body.sku !== 'string' || body.sku.length > 64 || (body.quantity !== undefined && typeof body.quantity !== 'number') || !optionalRef('oppref') || !optionalRef('obref')) return json(res, 400, { ok: false });
        const userAgent = typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'].slice(0, 500) : undefined;
        const result = await checkoutHandler({ sku: body.sku, quantity: body.quantity, oppref: body.oppref, obref: body.obref, ip: client, userAgent });
        return json(res, result.status, result.body);
      }
      if (pathname === '/api/order-summary' && orderSummaryHandler) {
        if (!['GET', 'HEAD'].includes(req.method)) { res.setHeader('allow', 'GET, HEAD'); return json(res, 405, { ok: false }); }
        const client = clientOf(req);
        if (!client) return json(res, 403, { ok: false });
        if (overBudget('summary', client, summaryLimit)) return json(res, 429, { ok: false });
        const result = await orderSummaryHandler(new URLSearchParams(query).get('session_id'));
        return json(res, result.status, result.body);
      }
      if (pathname === '/api/stripe-webhook' && webhookHandler) {
        // Called by Stripe's servers: no Origin, authenticated by signature over the exact raw bytes.
        if (req.method !== 'POST') { res.setHeader('allow', 'POST'); return json(res, 405, { ok: false }); }
        const raw = await readBody(req, res, 1048576);
        if (!raw) return;
        const signature = req.headers['stripe-signature'];
        const result = await webhookHandler({ rawBody: raw, signature: typeof signature === 'string' ? signature : undefined });
        return json(res, result.status, result.body);
      }
      if (!['GET', 'HEAD'].includes(req.method)) { res.setHeader('allow', 'GET, HEAD'); return json(res, 405, { ok: false }); }
      if (redirects.has(pathname)) { res.writeHead(308, { location: redirects.get(pathname) + query }); return res.end(); }
      if (pathname === '/api' || pathname.startsWith('/api/')) return json(res, 404, { ok: false });
      const target = resolve(root, '.' + pathname);
      if (target !== root && !target.startsWith(root + sep)) return json(res, 400, { ok: false });
      try {
        const info = await stat(target);
        return await file(res, info.isDirectory() ? resolve(target, 'index.html') : target, 200, req.method === 'HEAD', pathname.startsWith('/credentials/'));
      } catch (error) {
        if (res.headersSent) throw error;
        if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
        return await file(res, resolve(root, '404.html'), 404, req.method === 'HEAD', pathname.startsWith('/credentials/'));
      }
    } catch {
      if (!res.headersSent) json(res, 500, { ok: false, error: 'Request failed.' });
      else res.destroy();
    }
  });
  server.requestTimeout = 15000;
  server.headersTimeout = 10000;
  server.keepAliveTimeout = 5000;
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const name of ['RESEND_API_KEY', 'CONTACT_FROM_EMAIL', 'CONTACT_TO_EMAIL', 'VERIFY_TO_EMAIL']) if (!process.env[name]) throw new Error(`Required server configuration is missing: ${name}`);
  // Stripe keys are optional at startup: without them checkout answers 503 and
  // the rest of the site keeps working.
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) console.error('Stripe is not configured: online checkout is disabled');
  const { default: contactHandler } = await import('../../api/contact.ts');
  const { createCheckout: checkoutHandler } = await import('../../api/checkout.ts');
  const { handleStripeWebhook: webhookHandler } = await import('../../api/stripe-webhook.ts');
  const { getOrderSummary: orderSummaryHandler } = await import('../../api/order-summary.ts');
  const server = await createMainSiteServer({ directory: process.env.STATIC_DIRECTORY ?? '/app/dist', contactHandler, checkoutHandler, webhookHandler, orderSummaryHandler, trustAlb: process.env.TRUST_ALB === 'true' });
  const port = Number(process.env.PORT ?? 8080);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid server port');
  server.listen(port, '0.0.0.0');
  for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(1), 10000).unref(); });
}
