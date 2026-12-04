// The changelog is one Markdown file per change in colliedesk/colliedesk (docs/changelog/). These tests
// read a fixture directory for the parser, then the built _site/ for the list page, one page per entry
// and the RSS feed. The built-site tests skip without _site/ (CI builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, copyFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const { readChangelog, parseEntry } = await import('../src/lib/changelog.ts');
const fixture = new URL('./fixtures/changelog/', import.meta.url).pathname;

test('entries are read newest first; README.md and not-listed.md are not entries', () => {
  const entries = readChangelog(fixture);
  assert.deepEqual(entries.map((e) => e.slug), ['rules-on-arrival', 'send-and-resolve-next', 'generally-available']);
  const rules = entries[0];
  assert.equal(rules.date, '2026-12-02');
  assert.equal(rules.title, 'Rules route new conversations as they arrive');
  assert.equal(rules.summary, 'Assign, tag, set priority and set status when a customer writes in.');
  assert.deepEqual(rules.areas, ['inbox']);
  assert.deepEqual(rules.docs, ['../user/rules.md']);
  assert.deepEqual(rules.prs, [854]);
  assert.equal(rules.stage, undefined);
  assert.equal(rules.md, 'Set them in [Settings](../user/rules.md#add-a-rule).');
  assert.equal(entries[1].md, '', 'an entry may have no body');
});

test('an entry already in the RSS feed keeps its guid; a new one gets colliedesk-<slug>', () => {
  const [rules, , ga] = readChangelog(fixture);
  assert.equal(rules.guid, 'colliedesk-rules-on-arrival');
  assert.equal(ga.guid, 'colliedesk-v1.0.0');
  assert.equal(ga.stage, 'ga');
});

const valid = '---\ntitle: A title\nsummary: One sentence.\nareas: [inbox]\n---\n';

test('a broken entry fails the build and names its file', () => {
  const bad = (text, re, file = '2026-12-01-x.md') => assert.throws(() => parseEntry(file, text), (err) => err.message.startsWith(file) && re.test(err.message));
  bad(valid.replace('summary: One sentence.\n', ''), /summary/);
  bad(valid.replace('[inbox]', '[billing]'), /area "billing"/);
  bad(valid.replace('areas: [inbox]\n', 'areas: [inbox]\nstage: alpha\n'), /stage "alpha"/);
  // Colliedesk is generally available: a change is shipped or not built yet, never "beta".
  bad(valid.replace('areas: [inbox]\n', 'areas: [inbox]\nstage: beta\n'), /stage "beta"/);
  bad(valid.replace('areas: [inbox]\n', 'areas: [inbox]\ncolour: red\n'), /unknown field "colour"/);
  bad(valid.replace('One sentence.', 'No period'), /summary.*period/);
  bad(valid, /file name/, 'rules.md');
  bad('no front matter', /front matter/);
});

test('two entries with one slug fail the build', () => {
  const dir = mkdtempSync(join(tmpdir(), 'changelog-'));
  for (const f of readdirSync(fixture)) copyFileSync(join(fixture, f), join(dir, f));
  writeFileSync(join(dir, '2026-12-03-rules-on-arrival.md'), valid);
  assert.throws(() => readChangelog(dir), /slug "rules-on-arrival"/);
});

// Built site, from the product checkout the build read.
const site = new URL('../_site/', import.meta.url);
const built = existsSync(new URL('changelog.html', site));
if (!built && process.env.CI) throw new Error('_site/ is missing: run `pnpm build` before `pnpm test`');
const opts = { skip: built ? false : 'no _site/: run `pnpm build` first' };
const read = (path) => readFileSync(new URL(path, site), 'utf8');
const productEntries = () => readChangelog(join(process.env['PRODUCT_DIR'] || 'product', 'docs/changelog'));

test('/changelog lists every entry newest first, each linking to its own page', opts, () => {
  const html = read('changelog.html');
  const links = [...html.matchAll(/<h2 class="changelog-title"><a href="\/changelog\/([a-z0-9-]+)">/g)].map((m) => m[1]);
  assert.deepEqual(links, productEntries().map((e) => e.slug));
  assert.match(html, /<time date[tT]ime="\d{4}-\d{2}-\d{2}">[A-Z][a-z]{2} \d{1,2}, \d{4}<\/time>/, 'dates read like "Dec 2, 2026"');
});

// Like claude.com/changelog: the entries grouped by day on a vertical timeline. Each day has one dot and
// its date (they stick under the header while the day scrolls by), and only the newest day's dot is ink.
// The title and the filter sit in a column of their own.
const feedOf = (html) => html.slice(html.indexOf('<div class="changelog-feed">'), html.indexOf('class="changelog-empty"'));
const daysOf = (feed) => [...feed.matchAll(/<section class="changelog-day( is-latest)?" data-date="(\d{4}-\d{2}-\d{2})">([\s\S]*?)<\/section>/g)]
  .map((m) => ({ latest: Boolean(m[1]), date: m[2], html: m[3] }));

test('/changelog is a timeline of days: one dated dot per day, its entries under it', opts, () => {
  const html = read('changelog.html');
  const entries = productEntries();
  const feed = feedOf(html);
  assert.ok(feed.length > 0, 'no <div class="changelog-feed">');
  const days = daysOf(feed);
  assert.deepEqual(days.map((d) => d.date), [...new Set(entries.map((e) => e.date))], 'one section per day, newest first');
  assert.deepEqual(days.map((d) => d.latest), days.map((_, i) => i === 0), 'only the newest day is marked latest');
  for (const day of days) {
    assert.equal(day.html.match(/<time date[tT]ime="(\d{4}-\d{2}-\d{2})"/g)?.length, 1, `${day.date}: the date is named once`);
    assert.match(day.html, /<p class="changelog-when"><i aria-hidden="true"><\/i><time/, `${day.date}: the dot sits before the date`);
    const slugs = [...day.html.matchAll(/<li class="changelog-entry" data-areas="[a-z -]+" data-date="([\d-]+)">[\s\S]*?href="\/changelog\/([a-z0-9-]+)"/g)];
    assert.deepEqual(slugs.map((m) => m[2]), entries.filter((e) => e.date === day.date).map((e) => e.slug), `${day.date}: its entries, in order`);
    for (const m of slugs) assert.equal(m[1], day.date, `${m[2]}: carries its day for the filter`);
  }
  const side = html.match(/<aside class="changelog-side">[\s\S]*?<\/aside>/)?.[0] ?? '';
  assert.match(side, /<h1>Changelog<\/h1>/, 'the title sits in the side column');
  assert.match(side, /<details class="changelog-filter"[^>]*><summary>Area/, 'the area filter folds like the filter groups on claude.com');
});

test('each entry has a page with its title, summary, areas and earlier updates', opts, () => {
  const [first, second] = productEntries();
  const html = read(`changelog/${first.slug}.html`);
  assert.ok(html.includes(`>${first.title.replace(/&/g, '&amp;')}</h1>`), 'h1 is the entry title');
  assert.match(html, new RegExp(`<p class="changelog-kicker">[\\s\\S]*?<time date[tT]ime="${first.date}"`), 'the date sits above the title');
  assert.match(html, /<h2[^>]*>Earlier updates/);
  assert.ok(daysOf(html).length > 0, 'earlier updates sit on the same day timeline');
  assert.ok(html.includes(`href="/changelog/${second.slug}"`), 'earlier updates link the next entry');
  assert.ok(html.includes('href="/changelog"'), 'a way back to all updates');
  assert.ok(existsSync(new URL(`changelog/${first.slug}.md`, site)), 'Markdown twin');
});

test('the RSS feed has one item per entry, linking to its page, with stable guids', opts, () => {
  const xml = read('changelog.xml');
  const entries = productEntries();
  assert.equal((xml.match(/<item>/g) ?? []).length, entries.length);
  for (const e of entries) {
    assert.ok(xml.includes(`<link>https://colliedesk.com/changelog/${e.slug}</link>`), `${e.slug}: link`);
    assert.ok(xml.includes(`<guid isPermaLink="false">${e.guid}</guid>`), `${e.slug}: guid`);
  }
  // Items readers already have (the feed before one file per change) keep their ids.
  for (const old of ['colliedesk-v0.0.1', 'colliedesk-v1.0.0', 'colliedesk-terms-2026-11-06', 'colliedesk-privacy-2026-11-20', 'colliedesk-privacy-2026-11-21']) {
    assert.ok(xml.includes(`<guid isPermaLink="false">${old}</guid>`), `${old} kept`);
  }
});
