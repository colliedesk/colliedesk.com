// Comparison and migration guides name the person behind them: a visible byline under the title that links
// the author page, and a TechArticle whose author is that Person, published by HC Labs. Legal pages, the
// changelog, the docs and the /audit form keep HC Labs as the author and show no byline. Reads _site/, so it
// runs after `pnpm build` (CI builds first). The name is the one on the founder's public booking page
// (https://cal.com/chinh), which the site already links for switch calls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const site = new URL('../_site/', import.meta.url);
const built = existsSync(new URL('vs/freshdesk.html', site));
if (!built && process.env.CI) throw new Error('_site/ is missing: run `pnpm build` before `pnpm test`');
const opts = { skip: built ? false : 'no _site/: run `pnpm build` first' };
const read = (path) => readFileSync(new URL(path, site), 'utf8');
const ldOf = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const articleOf = (html) => ldOf(html).find((d) => d['@type'] === 'TechArticle');

const NAME = 'Chính Hoàng';
const BYLINE = /<p class="byline">By <a href="\/about">Chính Hoàng<\/a>, founder of HC Labs<\/p>/;
const GUIDES = ['vs/freshdesk.html', 'vs/zendesk.html', 'freshdesk-alternative.html', 'migrate/freshdesk/export.html', 'migrate/zendesk/export.html', 'self-hosted-helpdesk.html'];
const NOT_GUIDES = ['privacy.html', 'terms.html', 'changelog.html', 'audit.html', 'docs/connect-codex.html'];

test('every guide shows the byline under its title', opts, () => {
  for (const file of GUIDES) {
    const html = read(file);
    assert.match(html, BYLINE, `${file}: no byline`);
    assert.ok(html.indexOf('class="byline"') > html.indexOf('<h1'), `${file}: the byline sits under the h1`);
  }
});

test('a guide is a TechArticle by a Person, published by HC Labs', opts, () => {
  for (const file of GUIDES) {
    const article = articleOf(read(file));
    assert.ok(article, `${file}: no TechArticle`);
    assert.equal(article.author?.['@type'], 'Person', `${file}: author is not a Person`);
    assert.equal(article.author?.name, NAME);
    assert.equal(article.author?.url, 'https://colliedesk.com/about');
    assert.equal(article.publisher?.['@type'], 'Organization');
    assert.equal(article.publisher?.name, 'HC Labs');
  }
});

test('legal pages, the changelog, docs and the audit form keep HC Labs as author and show no byline', opts, () => {
  for (const file of NOT_GUIDES) {
    const html = read(file);
    assert.doesNotMatch(html, /class="byline"/, `${file}: has a byline`);
    const article = articleOf(html);
    if (article) assert.equal(article.author?.['@type'], 'Organization', `${file}: author changed`);
  }
});

test('/about names the founder, is in the sitemap and in llms.txt', opts, () => {
  const html = read('about.html');
  assert.match(html, /<h1[^>]*>Chính Hoàng<\/h1>/);
  assert.match(html, /founder of HC Labs/);
  const person = ldOf(html).find((d) => d['@type'] === 'ProfilePage')?.mainEntity;
  assert.equal(person?.['@type'], 'Person');
  assert.equal(person?.name, NAME);
  assert.equal(person?.worksFor?.name, 'HC Labs');
  assert.match(read('sitemap.xml'), /<loc>https:\/\/colliedesk\.com\/about<\/loc>/);
  assert.match(read('llms.txt'), /\(https:\/\/colliedesk\.com\/about\.md\)/);
});
