import assert from 'node:assert/strict';
import { test } from 'node:test';
import { alphaFindings, betaFindings, checkPage, llmsCopy, foundingLeadFindings, oldAiPriceFindings, readingGrade } from './content-qa.mjs';

// Plain sentences a 7th grader reads easily; links to pricing (CTA) and to a source.
const CLEAN = `# Move off Freshdesk before your renewal

Your team pays for every agent on Freshdesk. The bill grows when you hire. We think that is the wrong way to price a helpdesk.

Colliedesk costs the same for one agent or ten. You pay for the workspace. Read the [Freshdesk pricing history](https://colliedesk.com/freshdesk-pricing-history) to see what changed and when.

Start with a free trial and bring your tickets with you. See [pricing](https://colliedesk.com/pricing) for the plans.

Small team? Read [the helpdesk guide for small teams](/helpdesk-for-small-teams).
`;

const page = (md, path = '/blog/move-off-freshdesk', head = {}) => checkPage({ path, md, ...head });

test('clean article passes every rule', () => {
  assert.deepEqual(page(CLEAN), []);
});

test('reading grade: short plain sentences score low, dense jargon scores high', () => {
  const plain = 'The cat sat on the mat. The dog ran to the door. We like to read short words. '.repeat(5);
  const dense = 'Organizational interoperability necessitates comprehensive infrastructural standardization methodologies, facilitating multidimensional operational optimization considerations. '.repeat(5);
  assert.ok(readingGrade(plain) < 4, `plain grade ${readingGrade(plain)}`);
  assert.ok(readingGrade(dense) > 15, `dense grade ${readingGrade(dense)}`);
});

test('fails prose above the reading grade limit', () => {
  const dense = 'Organizational interoperability necessitates comprehensive infrastructural standardization methodologies, facilitating multidimensional operational optimization considerations. '.repeat(5);
  const findings = page(`${CLEAN}\n${dense}\n`);
  assert.equal(findings.length, 1);
  assert.match(findings[0], /reading grade/);
});

test('fails an em dash in prose but allows one as an empty table cell', () => {
  assert.deepEqual(page(`${CLEAN}\n| Plan | AI |\n|---|---|\n| Free | — |\n`), []);
  const findings = page(CLEAN.replace('We think that is', 'We think — honestly — that is'));
  assert.equal(findings.length, 1);
  assert.match(findings[0], /em dash/);
});

test('fails AI-slop phrases, case-insensitive, naming each one', () => {
  const findings = page(CLEAN.replace('Your team pays', 'Let us delve into how your team pays. Seamless migration is a game-changer. Your team pays'));
  assert.equal(findings.length, 1);
  assert.match(findings[0], /delve/);
  assert.match(findings[0], /Seamless/);
  assert.match(findings[0], /game-changer/);
});

test('fails a body with no link to pricing, migration, founding or the app', () => {
  const findings = page(CLEAN.replace('See [pricing](https://colliedesk.com/pricing) for the plans.', ''));
  assert.equal(findings.length, 1);
  assert.match(findings[0], /no call to action/);
});

test('accepts each conversion target as a call to action', () => {
  const noCta = CLEAN.replace('See [pricing](https://colliedesk.com/pricing) for the plans.', '');
  for (const href of ['/pricing', 'https://colliedesk.com/migrate/freshdesk', 'https://colliedesk.com/#founding', 'https://app.colliedesk.com/sign-in']) {
    assert.deepEqual(page(`${noCta}\n[Go](${href})\n`), [], href);
  }
});

test('fails a competitor price with no source link on the page', () => {
  const unsourced = CLEAN.replace('Read the [Freshdesk pricing history](https://colliedesk.com/freshdesk-pricing-history) to see what changed and when.', 'Zendesk now charges $55 per agent.');
  const findings = page(unsourced);
  assert.equal(findings.length, 1);
  assert.match(findings[0], /competitor price/);
});

test('accepts an external link or a /vs page as the source of a competitor price', () => {
  const base = CLEAN.replace('Read the [Freshdesk pricing history](https://colliedesk.com/freshdesk-pricing-history) to see what changed and when.', 'Zendesk now charges $55 per agent.');
  assert.deepEqual(page(`${base}\nSource: [zendesk.com/pricing](https://www.zendesk.com/pricing/).\n`), []);
  assert.deepEqual(page(`${base}\nSee [Colliedesk vs Zendesk](https://colliedesk.com/vs/zendesk).\n`), []);
});

test("Colliedesk's own prices need no outside source", () => {
  const own = CLEAN.replace('Read the [Freshdesk pricing history](https://colliedesk.com/freshdesk-pricing-history) to see what changed and when.', 'Colliedesk Cloud Team is $69 a month.');
  assert.deepEqual(page(own), []);
});

// Titles and descriptions of the pages ranking top 3 for our keywords, measured 20 October 2026
// (docs/seo/serp-patterns.md): titles 47 to 60 characters, descriptions 132 to 156.
const TITLE_OK = 'Help Scout vs Freshdesk: An Honest 2026 Breakdown';
const DESC_OK = 'Freshdesk ticketing runs from $19 per agent per month to $89 on annual billing. Here is what a 10-agent team pays, with every add-on counted.';

test('accepts a title of 60 characters or fewer and a description of 120 to 160', () => {
  assert.deepEqual(page(CLEAN, undefined, { title: TITLE_OK, description: DESC_OK }), []);
});

test('fails a title over 60 characters, which Google cuts off', () => {
  const title = 'Colliedesk vs Freshdesk: $49 or $99 a month for the whole team, not $19–107 per agent';
  const findings = page(CLEAN, undefined, { title, description: DESC_OK });
  assert.equal(findings.length, 1);
  assert.match(findings[0], /title is 85 characters/);
});

test('fails a description shorter than 120 or longer than 160 characters', () => {
  for (const description of ['Freshdesk pricing, explained.', `${DESC_OK} ${DESC_OK}`]) {
    const findings = page(CLEAN, undefined, { title: TITLE_OK, description });
    assert.equal(findings.length, 1, description);
    assert.match(findings[0], /meta description is \d+ characters/);
  }
});

test('fails a body that links fewer than 2 other pages on this site', () => {
  const findings = page(CLEAN.replace('Small team? Read [the helpdesk guide for small teams](/helpdesk-for-small-teams).', '')
    .replace('Read the [Freshdesk pricing history](https://colliedesk.com/freshdesk-pricing-history) to see what changed and when.', ''));
  assert.equal(findings.length, 1);
  assert.match(findings[0], /links 1 other page/);
});

test('a link to the page itself or to the app is not an internal link', () => {
  const md = CLEAN.replace('/helpdesk-for-small-teams', '/blog/move-off-freshdesk')
    .replace('https://colliedesk.com/freshdesk-pricing-history', 'https://app.colliedesk.com/sign-in');
  const findings = page(md);
  assert.equal(findings.length, 1);
  assert.match(findings[0], /links 1 other page/);
});

// A support lead reads these pages; a long script in the open pushes the prose off the screen.
const codeBlock = (lines) => `\`\`\`bash\n${Array.from({ length: lines }, (_, i) => `echo step ${i + 1}`).join('\n')}\n\`\`\``;

test('allows a code block of 12 lines or fewer in the open', () => {
  assert.deepEqual(page(`${CLEAN}\n${codeBlock(12)}\n`), []);
});

test('fails a code block over 12 lines that is not inside a closed details block', () => {
  const findings = page(`${CLEAN}\n${codeBlock(13)}\n`);
  assert.equal(findings.length, 1);
  assert.match(findings[0], /code block of 13 lines/);
  assert.match(findings[0], /<details>/);
});

test('allows a long code block inside a details block with a summary', () => {
  const md = `${CLEAN}\n<details>\n<summary>Show the script (44 lines of bash)</summary>\n\n${codeBlock(44)}\n\n</details>\n`;
  assert.deepEqual(page(md), []);
});

test('counts tilde fences and fences indented under a list item', () => {
  const tilde = codeBlock(13).replace(/```/g, '~~~');
  const indented = `1. Run it:\n\n${codeBlock(13).replace(/^/gm, '   ')}\n`;
  for (const md of [tilde, indented]) {
    const findings = page(`${CLEAN}\n${md}\n`);
    assert.equal(findings.length, 1, md.slice(0, 20));
    assert.match(findings[0], /code block of 13 lines/);
  }
});

test('a details block with attributes hides its code, unless it is open', () => {
  const wrap = (tag) => `${CLEAN}\n${tag}\n<summary>Show the script</summary>\n\n${codeBlock(20)}\n\n</details>\n`;
  assert.deepEqual(page(wrap('<details class="script">')), []);
  assert.match(page(wrap('<details open>')).join('\n'), /code block of 20 lines/);
});

test('an empty fence does not pair with the next fence across the prose', () => {
  const prose = Array.from({ length: 14 }, (_, i) => `Plain line ${i + 1}.`).join('\n\n');
  const md = `${CLEAN}\n\`\`\`\n\`\`\`\n\n${prose}\n\n${codeBlock(3)}\n`;
  assert.deepEqual(page(md), []);
});

test('a longer fence holds a shorter one inside it, and its lines all count', () => {
  const inner = Array.from({ length: 12 }, (_, i) => `line ${i + 1}`).join('\n');
  const md = `${CLEAN}\n\`\`\`\`md\n\`\`\`bash\necho hi\n\`\`\`\n${inner}\n\`\`\`\`\n`;
  assert.match(page(md).join('\n'), /code block of 15 lines/);
});

test('counts a fence that opens on a list marker or inside a blockquote', () => {
  const body = Array.from({ length: 13 }, (_, i) => `echo ${i + 1}`);
  const listed = `4. \`\`\`bash\n${body.map((l) => `   ${l}`).join('\n')}\n   \`\`\`\n\nPlain words after.\n`;
  const quoted = `> \`\`\`bash\n${body.map((l) => `> ${l}`).join('\n')}\n> \`\`\`\n`;
  for (const md of [listed, quoted]) {
    assert.match(page(`${CLEAN}\n${md}`).join('\n'), /code block of 13 lines/, md.slice(0, 12));
  }
});

test('only an open attribute opens a details block, not a class or title with the word', () => {
  const wrap = (tag) => `${CLEAN}\n${tag}\n<summary>Show it</summary>\n\n${codeBlock(20)}\n\n</details>\n`;
  for (const tag of ['<details class="open-source">', '<details title="Open the script">', '<details data-open="1">']) {
    assert.deepEqual(page(wrap(tag)), [], tag);
  }
  assert.match(page(wrap('<details open="">')).join('\n'), /code block of 20 lines/);
});

test('details tags written inside a code block do not hide code', () => {
  const html = `\`\`\`html\n<details>\n${Array.from({ length: 14 }, (_, i) => `<p>${i}</p>`).join('\n')}\n</details>\n\`\`\``;
  assert.match(page(`${CLEAN}\n${html}\n`).join('\n'), /code block of 16 lines/);
});

test('a backtick line with a backtick in its info string is inline code, not a fence', () => {
  const md = `${CLEAN}\n\`\`\`not a fence\` here\n\n${Array.from({ length: 14 }, (_, i) => `Line ${i}.`).join('\n\n')}\n`;
  assert.deepEqual(page(md), []);
});

test('a details tag mentioned in prose or never closed does not hide later code', () => {
  const inline = `${CLEAN}\nWrap long code in \`<details>\` so it starts closed.\n\n${codeBlock(20)}\n`;
  const unclosed = `${CLEAN}\n<details>\n<summary>Show it</summary>\n\n${codeBlock(3)}\n\n</detail>\n\n${codeBlock(20)}\n`;
  for (const md of [inline, unclosed]) assert.match(page(md).join('\n'), /code block of 20 lines/);
});

test('counts code blocks in a page with Windows line endings', () => {
  assert.match(page(`${CLEAN}\n${codeBlock(13)}\n`.replace(/\n/g, '\r\n')).join('\n'), /code block of 13 lines/);
});

// Colliedesk is generally available; nothing on the site may call the product, a release or a feature beta.
test('fails the word beta in any case, quoting where it appears', () => {
  for (const text of ['AI is coming after beta.', '| Gmail mailboxes | **Beta** |', 'Our BETA programme', 'Not there yet (beta).']) {
    const findings = betaFindings('/pricing', text);
    assert.equal(findings.length, 1, text);
    assert.match(findings[0], /^\/pricing: says "beta"/i);
  }
});

test('reports every line that says beta, not only the first', () => {
  assert.equal(betaFindings('/', 'Beta next.\nAlpha now.\nAI after beta.').length, 2);
});

test('allows words that only contain the letters beta', () => {
  assert.deepEqual(betaFindings('/', 'Colliedesk is generally available. A Betamax tape. The alphabet.'), []);
});

test('allows beta inside a URL or a Markdown link target', () => {
  assert.deepEqual(betaFindings('/vs/x', 'Source: [their pricing](https://example.com/beta/pricing) and https://beta.example.com/plans'), []);
});

// Colliedesk is generally available since 1.0.0; no page may still describe it as alpha. Dated changelog
// entries are history and are not checked (the caller skips /changelog).
test('fails the word alpha in any case, quoting where it appears', () => {
  for (const text of [
    'Colliedesk as a whole is alpha.',
    '| Freshdesk importer | Shipped (alpha) |',
    'Alpha software: the interface may change.',
    'Auto-answer is $0.50 per resolution while alpha.',
    'Do not call it pre-alpha.',
    'Colliedesk is in ALPHA today.',
  ]) {
    const findings = alphaFindings('/pricing', text);
    assert.equal(findings.length, 1, text);
    assert.match(findings[0], /^\/pricing: says "alpha"; Colliedesk is generally available/);
  }
});

test('reports every line that says alpha, not only the first', () => {
  assert.equal(alphaFindings('/', 'Alpha now.\nGenerally available.\nShipped in alpha.').length, 2);
});

test('allows general availability copy and words that only contain the letters alpha', () => {
  assert.deepEqual(alphaFindings('/', 'Colliedesk is generally available. Sorted alphabetically. The alphabet. Alphanumeric codes.'), []);
});

test('allows alpha inside a URL or a Markdown link target', () => {
  assert.deepEqual(alphaFindings('/vs/x', 'Source: [their notes](https://example.com/alpha/notes) and https://alpha.example.com/plans'), []);
});

// AI is priced per resolution and by allowance now; the old "model cost plus 30%" price must not come back.
test('fails the retired AI price in any of its wordings, quoting where it appears', () => {
  for (const text of [
    'AI at LLM cost +30% or your own key.',
    '| AI | Model cost +30% on our key |',
    'Use ours at cost plus 30%.',
    'AI usage at cost + 30 %',
    'A flat price with AI at model cost.',
    'One flat price with AI included at cost.',
    '## AI in every plan, at model cost',
  ]) {
    const findings = oldAiPriceFindings('/pricing', text);
    assert.equal(findings.length, 1, text);
    assert.match(findings[0], /^\/pricing: states the retired AI price/);
  }
});

test('allows the current AI price and unrelated percentages', () => {
  const ok = [
    'Auto-answer costs $0.50 per resolution.',
    'Reply drafts and triage are included in every plan, with a monthly allowance.',
    'Bring your own key: Colliedesk adds no fee.',
    'We warn you at 80%. Freshdesk raised prices by 30% in 2024.',
  ].join('\n');
  assert.deepEqual(oldAiPriceFindings('/pricing', ok), []);
});

// While Founding is open it is the only Cloud plan on sale. A page that names a monthly Cloud plan price
// must name Founding first, so a visitor from search never meets only a price they cannot buy.
test('fails a Cloud plan price with no Founding before it while Founding is open, quoting it', () => {
  for (const text of [
    'Five agents pay $505 a month. Colliedesk Cloud Team is $69 for the whole workspace.',
    '| 5 agents | $115 | $505 | $69 (Team) |',
    'Colliedesk Cloud runs the same code from $19 per workspace per month (Team: $69 for up to 10 agents).',
    '| **Colliedesk** | **$57.50** (Team, $690 a year) | Flat per workspace |',
    'Cloud Team 25 covers up to 25 agents for a flat $149 per workspace per month.',
    'Colliedesk flat plans: Solo $19 a month for 1 agent, Small $39 for up to 3.',
    'Colliedesk Team at a flat $69 per workspace. The founding offer is $99 every 3 months.',
  ]) {
    const findings = foundingLeadFindings('/vs/x', text, true);
    assert.equal(findings.length, 1, text);
    assert.match(findings[0], /^\/vs\/x: names a Cloud plan price before Founding/);
  }
});

test('allows a Cloud plan price once Founding is named before it, and any price once Founding closes', () => {
  const led = 'Founding is $99 every 3 months for up to 10 agents. After the 10 Founding places are taken, Team is $69 a month.';
  assert.deepEqual(foundingLeadFindings('/vs/x', led, true), []);
  assert.deepEqual(foundingLeadFindings('/vs/x', 'the founding offer, then Solo $19 a month', true), []);
  assert.deepEqual(foundingLeadFindings('/vs/x', 'Colliedesk Cloud Team is $69 for the whole workspace.', false), []);
});

test('ignores competitor plans and prices that are not Colliedesk Cloud plans', () => {
  const competitors = [
    'Support Team €19 / €25, Suite Team €55 / €69, Suite Professional €115 / €149',
    'Freshdesk Growth $23 / $19, Pro $66 / $55 per agent per month',
    'Five agents pay $1,140–5,040 on Freshdesk; a small team of three pays $303.',
    '- **Zendesk.** Suite Team is $55 per agent a month paid yearly, Suite Professional $115.',
  ].join('\n');
  assert.deepEqual(foundingLeadFindings('/vs/x', competitors, true), []);
});

// llms.txt lists every changelog entry with its summary. Those entries are dated history and may name the
// alpha releases, like the /changelog pages; every other line is still checked.
test('changelog entries in llms.txt are history, other lines are copy', () => {
  const origin = 'https://colliedesk' + '.com';
  const text = [
    `- [Colliedesk v0.0.1 is the first public alpha](${origin}/changelog/first-alpha.md): The first alpha.`,
    `- [Pricing](${origin}/pricing.md): Alpha pricing.`,
  ].join('\n');
  const findings = alphaFindings('/llms.txt', llmsCopy(text));
  assert.equal(findings.length, 1);
  assert.match(findings[0], /Alpha pricing/);
});
