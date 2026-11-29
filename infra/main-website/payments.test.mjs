import test from 'node:test';
import assert from 'node:assert/strict';
import Stripe from 'stripe';

// Real handlers, no network: validation paths return before any Stripe call,
// and webhook signatures are generated and verified locally.
process.env.STRIPE_SECRET_KEY = 'sk_test_unit_only';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_unit_only';
const { createCheckout } = await import('../../api/checkout.ts');
const { handleStripeWebhook } = await import('../../api/stripe-webhook.ts');
const { PRODUCTS, MAX_SEATS } = await import('../../src/lib/products.ts');
const { buildOrderEvent, sha256Email } = await import('../../api/conversions.ts');
const { getOrderSummary } = await import('../../api/order-summary.ts');

const signed = event => {
  const payload = JSON.stringify(event);
  const header = Stripe.webhooks.generateTestHeaderString({ payload, secret: process.env.STRIPE_WEBHOOK_SECRET });
  return { rawBody: Buffer.from(payload), signature: header };
};
const sessionEvent = (session, type = 'checkout.session.completed') => ({ id: 'evt_test', object: 'event', type, data: { object: { id: 'cs_test_1', object: 'checkout.session', ...session } } });

test('catalog has the 7 feed products with unique skus and lookup keys', () => {
  assert.equal(PRODUCTS.length, 7);
  assert.equal(new Set(PRODUCTS.map(p => p.sku)).size, 7);
  assert.equal(new Set(PRODUCTS.map(p => p.lookupKey)).size, 7);
  for (const p of PRODUCTS) assert.ok(Number.isInteger(p.unitAmount) && p.unitAmount > 0, p.sku);
});

test('checkout rejects unknown products and out-of-range seat counts before calling Stripe', async () => {
  assert.equal((await createCheckout({ sku: 'STH-NOT-REAL', quantity: 1 })).status, 400);
  for (const quantity of [0, -1, 1.5, MAX_SEATS + 1, '2']) assert.equal((await createCheckout({ sku: 'STH-CODEX-TEAMS', quantity })).status, 400, String(quantity));
});

test('checkout answers 503 instead of crashing when Stripe is not configured', async () => {
  const key = process.env.STRIPE_SECRET_KEY;
  delete process.env.STRIPE_SECRET_KEY;
  try {
    // A fresh import shares the cached client, so test the guard via a new module instance.
    const { createCheckout: fresh } = await import(`../../api/checkout.ts?nokey=${Date.now()}`);
    const result = await fresh({ sku: 'STH-CODEX-TEAMS', quantity: 1 });
    assert.equal(result.status, 503);
  } finally { process.env.STRIPE_SECRET_KEY = key; }
});

test('webhook rejects missing and forged signatures', async () => {
  const good = signed(sessionEvent({ metadata: { site: 'sthuthi-tech', sku: 'STH-CODEX-TEAMS' }, payment_status: 'paid' }));
  assert.equal((await handleStripeWebhook({ rawBody: good.rawBody, signature: undefined })).status, 400);
  assert.equal((await handleStripeWebhook({ rawBody: good.rawBody, signature: 't=1,v1=deadbeef' })).status, 400);
  const tampered = Buffer.from(good.rawBody.toString().replace('paid', 'unpaid'));
  assert.equal((await handleStripeWebhook({ rawBody: tampered, signature: good.signature })).status, 400);
});

test('webhook ignores other event types, the other storefront, and unpaid sessions', async () => {
  const other = await handleStripeWebhook(signed({ id: 'evt_x', object: 'event', type: 'payment_intent.created', data: { object: {} } }));
  assert.deepEqual(other, { status: 200, body: { ok: true, ignored: 'payment_intent.created' } });
  const art = await handleStripeWebhook(signed(sessionEvent({ metadata: { lovable_external_id: 'a_painting' }, payment_status: 'paid' })));
  assert.deepEqual(art.body, { ok: true, ignored: 'other site' });
  const unpaid = await handleStripeWebhook(signed(sessionEvent({ metadata: { site: 'sthuthi-tech', sku: 'STH-CODEX-TEAMS' }, payment_status: 'unpaid' })));
  assert.deepEqual(unpaid.body, { ok: true, ignored: 'awaiting payment' });
});

test('order_created event: integer cents excluding tax, contents, hashed email, oppref and obref placement', () => {
  const session = {
    id: 'cs_live_abc', created: 1795920000, amount_total: 107784, currency: 'usd', total_details: { amount_tax: 7984 },
    metadata: { site: 'sthuthi-tech', sku: 'STH-CODEX-TEAMS', oai_oppref: 'opp_123', oai_obref: 'ob_456', oai_ip: '203.0.113.9', oai_ua: 'Mozilla/5.0' },
    customer_details: { email: '  Buyer@Example.COM ', name: 'A Buyer', address: { country: 'US', state: 'CA', city: 'San Francisco', postal_code: '94107' } },
  };
  const event = buildOrderEvent(session, [{ quantity: 2, price: { unit_amount: 49900 } }]);
  assert.equal(event.id, 'cs_live_abc'); assert.equal(event.type, 'order_created'); assert.equal(event.timestamp_ms, 1795920000000);
  assert.equal(event.source_url, 'https://sthuthi-tech.com/certifications/codex');
  assert.equal(event.oppref, 'opp_123');
  assert.deepEqual(event.data, { type: 'contents', amount: 99800, currency: 'USD', contents: [{ id: 'STH-CODEX-TEAMS', name: PRODUCTS.find(p => p.sku === 'STH-CODEX-TEAMS').title, content_type: 'product', quantity: 2, amount: 49900, currency: 'USD' }] });
  assert.equal(sha256Email('  Buyer@Example.COM '), sha256Email('buyer@example.com'));
  assert.match(event.user.emails_sha256[0], /^[0-9a-f]{64}$/);
  assert.equal(event.user.emails_sha256[0], sha256Email('buyer@example.com'));
  assert.ok(!JSON.stringify(event).includes('Buyer@Example') && !JSON.stringify(event).includes('A Buyer'));
  assert.equal(event.user.obref, 'ob_456'); assert.equal(event.user.ip_address, '203.0.113.9'); assert.equal(event.user.user_agent, 'Mozilla/5.0');
  assert.deepEqual(event.user.countries, ['US']); assert.deepEqual(event.user.postal_codes, ['94107']);
  for (const v of [event.data.amount, event.data.contents[0].amount, event.data.contents[0].quantity]) assert.ok(Number.isInteger(v));
});

test('order_created event omits attribution and user fields that are missing', () => {
  const event = buildOrderEvent({ id: 'cs_live_x', created: 1, amount_total: 0, currency: 'usd', total_details: { amount_tax: 0 }, metadata: { site: 'sthuthi-tech', sku: 'STH-CURSOR-TEAMS' }, customer_details: null }, [{ quantity: 1, price: { unit_amount: 49900 } }]);
  assert.ok(!('oppref' in event)); assert.ok(!('user' in event)); assert.equal(event.data.amount, 0);
});

test('order summary rejects malformed session ids before calling Stripe', async () => {
  for (const id of [null, '', 'pi_123', 'cs_live_', 'cs_live_abc def', 'cs_live_' + 'a'.repeat(201)]) assert.equal((await getOrderSummary(id)).status, 400, String(id));
});
