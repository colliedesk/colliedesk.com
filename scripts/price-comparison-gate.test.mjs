import assert from 'node:assert/strict';
import { test } from 'node:test';
import { llmsPriceFindings, priceComparisonFindings } from './price-comparison-gate.mjs';

// Fixtures are written by hand from the owner's rule (03/12/2026): Colliedesk does not compete on
// price. No page compares our price with a competitor's, no page says we are cheaper or save money,
// and our own price is stated only on /pricing (and the switch offer pages with plan cards).
const check = (path, text, format = 'md') => priceComparisonFindings({ path, text, format });
const one = (findings, re) => {
  assert.equal(findings.length, 1, findings.join('\n'));
  assert.match(findings[0], re);
};

test('/pricing states our price as a fact and may name Freshdesk as where teams come from', () => {
  assert.deepEqual(check('/pricing', '<p>Founding is $99 every 3 months per workspace, locked for life. We move your Freshdesk history for you.</p>', 'html'), []);
  assert.deepEqual(check('/pricing', '| Team 25 | $149 a month, or $1,490 a year per workspace | We run the Freshdesk import with you. |'), []);
});

test('the Freshdesk price history may report Freshdesk prices and their rises', () => {
  assert.deepEqual(check('/freshdesk-pricing-history', 'In 2024 Freshdesk raised Growth from $15 to $19 per agent per month.'), []);
  assert.deepEqual(check('/freshdesk-pricing-history', "Freshdesk's cheapest plan with AI Copilot is Pro."), []);
});

test('a competitor price alone, with no price of ours on the page, is not a comparison', () => {
  assert.deepEqual(check('/vs/zoho-desk', 'Zoho Desk Express is $7 per user per month, billed annually.'), []);
  // Help Scout's AI Answers price equals our auto-answer price; without our name it is Help Scout's.
  assert.deepEqual(check('/zendesk-alternative', '- **Help Scout**: Standard $25 per user per month; AI answers cost $0.75 per resolution.'), []);
});

test('a link to colliedesk.com or our name in JSON-LD metadata does not make a competitor price ours', () => {
  assert.deepEqual(check('/vs/freshdesk', 'Freshdesk Pro is $66 per agent per month: [Freshdesk pricing history](https://colliedesk.com/freshdesk-pricing-history).'), []);
  const ld = '<script type="application/ld+json">{"@type":"TechArticle","headline":"Freshdesk pricing: $19 to $89 per agent","url":"https://colliedesk.com/freshdesk-pricing-history","about":{"@type":"SoftwareApplication","name":"Colliedesk"}}</script>';
  assert.deepEqual(check('/freshdesk-pricing-history', ld, 'html'), []);
});

test('/pricing may say where Founding teams come from right before our price', () => {
  assert.deepEqual(check('/pricing', 'Founding is for teams of 3 to 10 agents leaving Freshdesk: $99 every 3 months, locked for life.'), []);
  assert.deepEqual(check('/pricing', 'We migrate your Freshdesk data, and you pay your first $99 when your team answers its first real ticket.'), []);
  one(check('/pricing', 'Founding is $99 every 3 months.\nFor comparison, Help Scout AI Answers costs $0.75 per resolution.'), /quotes a competitor price.*Help Scout AI Answers/);
});

test('the home page links to pricing instead of stating a price', () => {
  assert.deepEqual(check('/', '<p class="hero-note"><a href="/pricing">See pricing</a> 14-day free trial, no card</p>', 'html'), []);
});

test('product docs, legal pages and release notes are exempt', () => {
  assert.deepEqual(check('/docs/billing', 'Founding is $99 every 3 months. It costs less than Team.'), []);
  assert.deepEqual(check('/terms', 'Founding is $99 every 3 months per workspace.'), []);
});

test('our price on any page other than /pricing fails, with or without our name beside it', () => {
  one(check('/', '<p class="hero-note"><strong>3–10 agents: $396 a year, flat.</strong></p>', 'html'), /^\/: states a Colliedesk price.*\$396/);
  one(check('/vs/zendesk', '| Plans | Support Team €19 / €25 | Founding today: $99 every 3 months per workspace |'), /states a Colliedesk price/);
  one(check('/freshdesk-pricing-history', 'Colliedesk Team is $69 a month for the whole team.'), /^\/freshdesk-pricing-history: states a Colliedesk price/);
});

test('a table row prices us when its header names us, in Markdown and in HTML', () => {
  const md = '| Agents | Freshdesk Growth | Freshdesk Pro + Copilot | Colliedesk |\n|---|---|---|---|\n| 5 | $115 | $505 | $69 a month |';
  one(check('/helpdesk-for-small-teams', md), /states a Colliedesk price.*\$69 a month/);
  const html = '<table><thead><tr><th>Agents</th><th>Freshdesk Pro</th><th>Colliedesk</th></tr></thead><tbody><tr><td>5</td><td>$330</td><td>$69 a month</td></tr></tbody></table>';
  one(check('/helpdesk-for-small-teams', html, 'html'), /states a Colliedesk price.*\$69 a month/);
  assert.deepEqual(check('/zendesk-alternative', '| Helpdesk | Price |\n|---|---|\n| Zammad Starter | €7 per agent a month |'), []);
});

test('one of our plans named next to an amount prices us, without our name', () => {
  one(check('/helpdesk-for-small-teams', '| 5 | $115 | $505 | $69 (Team) |'), /states a Colliedesk price/);
  one(check('/', 'After the 10 places: Cloud Team at $690 a year.'), /states a Colliedesk price/);
  one(check('/vs/chatwoot', 'Business is $499 a month for 26 to 100 agents, through a call.'), /states a Colliedesk price/);
  assert.deepEqual(check('/vs/zendesk', 'Zendesk Suite Team is €55 per agent a month.'), []);
  assert.deepEqual(check('/vs/chatwoot', 'Chatwoot Business is $39 per agent per month.'), []);
});

test('our price in a title, a meta description or JSON-LD fails too', () => {
  one(check('/compare', '<head><meta name="description" content="Colliedesk Founding is $396 a year, not per agent."></head>', 'html'), /states a Colliedesk price/);
  one(check('/', '<script type="application/ld+json">{"@type":"Offer","name":"Founding customer","price":"99"}</script>', 'html'), /states a Colliedesk price/);
  assert.deepEqual(check('/', '<script type="application/ld+json">{"@type":"Offer","name":"Self-hosted","price":"0"}</script>', 'html'), []);
});

test('a competitor price on a page that states ours fails, /pricing included', () => {
  one(check('/pricing', 'For five agents, Freshdesk Pro with Freddy AI Copilot lists at $5,040 a year billed annually. Founding is $396 a year.'), /^\/pricing: quotes a competitor price on a page that states ours/);
  const findings = check('/migrate/freshdesk/switch', '<li>Team 25: $149 a month</li><li>Zendesk Suite Team: €55 per agent per month</li>', 'html');
  one(findings, /quotes a competitor price.*Zendesk Suite Team/);
});

test('saying Colliedesk is cheaper, costs less or saves money fails anywhere', () => {
  one(check('/vs/zoho-desk', 'Colliedesk costs less from 3 to 25 agents.'), /competes on price/);
  one(check('/vs/freshdesk', '<p class="vs-saving">$436 a month less than Freshdesk Pro.</p>', 'html'), /competes on price/);
  one(check('/vs/zendesk', '[Cheapest Zendesk alternatives for small teams](/zendesk-alternative)'), /competes on price/);
  one(check('/helpdesk-for-small-teams', 'Switch and save $5,232 a year.'), /competes on price/);
  one(check('/', '<h2 id="closing">Bring your tickets. Keep the difference.</h2>', 'html'), /competes on price/);
  one(check('/freshdesk-pricing-history', 'Colliedesk is cheaper.'), /competes on price/);
  one(check('/zendesk-alternative', 'For five agents Colliedesk is the lowest of the nine.'), /competes on price/);
  one(check('/zendesk-alternative', 'Colliedesk is the least expensive option.'), /competes on price/);
});

test('llms.txt lines follow the page they link; other lines follow the home page', () => {
  assert.deepEqual(llmsPriceFindings('- [Pricing](https://colliedesk.com/pricing.md): Founding $99 every 3 months, Team 25 $149 a month'), []);
  one(llmsPriceFindings('- [Compare](https://colliedesk.com/compare.md): Founding at $396 a year against Freshdesk'), /^\/llms\.txt \/compare: states a Colliedesk price/);
  one(llmsPriceFindings('> Colliedesk is an open-source helpdesk: $396 a year for 10 agents.'), /^\/llms\.txt \/: states a Colliedesk price/);
});
