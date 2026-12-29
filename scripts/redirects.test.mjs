import assert from 'node:assert/strict';
import test from 'node:test';
import { REDIRECTS } from '../src/lib/redirects.mjs';

// Addresses printed in published videos and posts, which cannot be corrected everywhere they were shared.
test('addresses printed in published videos lead to the page they name', () => {
  assert.equal(REDIRECTS['/migrate-freshdesk'], '/migrate/freshdesk');
  assert.equal(REDIRECTS['/vs-freshdesk'], '/vs/freshdesk');
});
