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
