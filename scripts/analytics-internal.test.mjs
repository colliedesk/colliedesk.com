// Our own visits to colliedesk.com are not visitors. Agents and the team open the site with
// ?cd_internal=1; analytics.js then never starts PostHog in that browser, and keeps a flag so the
// pages they click to next stay uncounted too. ?cd_internal=0 clears the flag.
// Why: on 10/11/2026 an agent browser that hides navigator.webdriver submitted the /audit form,
// PostHog counted it, and it was reported as a real lead.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/analytics.js', import.meta.url), 'utf8');

function visit({ search = '', stored = {}, storageBlocked = false } = {}) {
  const calls = { init: 0 };
  const posthog = { __SV: 1, init: () => { calls.init++; }, opt_in_capturing: () => {}, opt_out_capturing: () => {} };
  const store = { ...stored };
  const localStorage = {
    getItem: (key) => { if (storageBlocked) throw new Error('blocked'); return key in store ? store[key] : null; },
    setItem: (key, value) => { if (storageBlocked) throw new Error('blocked'); store[key] = String(value); },
    removeItem: (key) => { if (storageBlocked) throw new Error('blocked'); delete store[key]; },
  };
  runInNewContext(source, {
    posthog, window: { posthog }, document: {}, localStorage, URLSearchParams,
    location: { hostname: 'colliedesk.com', search }, navigator: { webdriver: false },
  });
  return { started: calls.init === 1, store };
}

test('a normal visit starts PostHog', () => {
  assert.equal(visit().started, true);
});

test('?cd_internal=1 keeps PostHog off and marks the browser', () => {
  const v = visit({ search: '?utm_source=meta&cd_internal=1' });
  assert.equal(v.started, false);
  assert.equal(v.store['colliedesk-internal'], '1');
});

test('a marked browser stays uncounted on the next page without the parameter', () => {
  assert.equal(visit({ stored: { 'colliedesk-internal': '1' } }).started, false);
});

test('?cd_internal=0 clears the mark and counts again', () => {
  const v = visit({ search: '?cd_internal=0', stored: { 'colliedesk-internal': '1' } });
  assert.equal(v.started, true);
  assert.equal('colliedesk-internal' in v.store, false);
});

test('blocked storage still honours the parameter on that page', () => {
  assert.equal(visit({ search: '?cd_internal=1', storageBlocked: true }).started, false);
  assert.equal(visit({ storageBlocked: true }).started, true);
});
