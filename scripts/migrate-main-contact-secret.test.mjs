import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contactConfiguration, requiredKeys } from './migrate-main-contact-secret.mjs';

test('selects only contact settings, never unrelated credentials', () => {
  const text = requiredKeys.map(key => `${key}="dummy-${key}"`).join('\n') + '\nDATABASE_URL=unrelated\n';
  assert.deepEqual(Object.keys(contactConfiguration(text)), requiredKeys);
  assert.equal(contactConfiguration(text).DATABASE_URL, undefined);
});
test('reports missing setting names without disclosing values', () => {
  assert.throws(() => contactConfiguration('RESEND_API_KEY=private-test\n'), error => error.message === 'Missing required setting: CONTACT_FROM_EMAIL');
});
