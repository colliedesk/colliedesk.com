// Colliedesk does not compete on price (owner decision 03/12/2026): no page compares our price with a
// competitor's, and our own price is stated only where a buyer pays. scripts/check.mjs applies these
// rules to the built site: every HTML page (title, meta descriptions and JSON-LD included), every
// Markdown twin and each page line of llms.txt. Each function returns findings; an empty array passes.
//
// 1. Our price appears only on OUR_PRICE_PAGES (/pricing and the switch offer pages that hold plan
//    cards). Checkout itself is in the app.
// 2. A page that states our price quotes no competitor price.
// 3. No page says Colliedesk is cheaper, costs less or saves money ("save $X", "% less", "cheapest").
//    FACTS_ONLY pages report a competitor's own price history; there only a sentence that names
//    Colliedesk is held to this rule.
// Docs, legal pages and release notes are not marketing copy and are exempt.

export const OUR_PRICE_PAGES = ['/pricing', '/migrate/freshdesk/switch', '/migrate/freshdesk/done-for-you'];
export const FACTS_ONLY = ['/freshdesk-pricing-history'];
const EXEMPT = [/^\/docs(\/|$)/, /^\/llms\//, /^\/changelog(\/|$)/, /^\/terms$/, /^\/privacy$/, /^\/roadmap$/];

const COMPETITORS = [
  'Freshdesk', 'Freshworks', 'Freddy', 'Zendesk', 'Help Scout', 'Front', 'Zoho', 'Gorgias', 'HubSpot', 'HappyFox',
  'Groove', 'Helply', 'Intercom', 'Zammad', 'Chatwoot', 'FreeScout', 'Kayako', 'Hiver', 'Jira Service',
];
const COMPETITOR = `(?:${COMPETITORS.join('|')})`;
const AMOUNT = /[$€£]\s?\d/;
// A block names us or one of our plans. Bare plan names such as "Team" or "Solo" are also competitor
// plan names, so they do not count on their own.
const OURS = /\bColliedesk\b|\bFounding\b|\bTeam 25\b|\bper workspace\b|\bour (?:price|plan)s?\b/i;
// Amounts only Colliedesk charges, so they mark our price even without our name next to them.
const OUR_AMOUNTS = ['$99 every 3 months', '$396', '$499 a month', '$1,490', '$4,990', '$57.50', '$7.60'];
// One of our plan names with an amount: "Cloud Team at $690", "$69 (Team)". Zendesk's "Suite Team" and
// "Support Team" are not ours, nor are "small teams".
const OUR_PLAN_PRICE = /(?<!\b(?:Suite|Support) )\b(?:Solo|Small(?! teams?\b)|Team)\b[^.;|\n$€£]{0,40}[$€£]\s?\d|[$€£]\s?\d[\d,.]*\**\s*\((?:Solo|Small|Team|Business)\b/;
// Only our product has Offer prices in this site's JSON-LD.
const JSON_LD_PRICE = /"price"\s*:\s*"[1-9]/;
// A competitor's price: a per-agent, per-seat or per-user amount, or a competitor name followed by its
// capitalised plan or product words and an amount ("Freshdesk Pro is $66", "Help Scout AI Answers
// costs $0.75"). "Teams leaving Freshdesk: $99 every 3 months" names where our buyers come from.
const COMPETITOR_PRICE = new RegExp(
  `[$€£]\\s?\\d[\\d,.]*\\s*(?:\\/|per|an?|each)\\s*(?:agent|seat|user)s?\\b|\\b${COMPETITOR}(?:\\s+[A-Z][\\w+-]*){0,4}\\s+(?:(?:is|are|costs?|lists?(?: at)?|starts? at|from|at)\\s+)?[$€£]\\s?\\d`,
);
const SAVING = new RegExp([
  '\\bcheaper\\b', '\\bcheapest\\b', '\\bcosts? (?:you )?less\\b', '\\bpays? less\\b', '\\blowest (?:price|cost|bill|plan)\\b',
  '\\bsav(?:e|es|ing)\\b[^.!?]{0,20}[$€£]\\s?\\d', '\\bsavings?\\b', '\\b\\d+\\s?% (?:less|cheaper|lower)\\b',
  '\\ba (?:month|year) less\\b', '\\bfraction of the (?:price|cost)\\b', '\\bkeep the difference\\b',
  '\\bless than (?:half|a third|a quarter)\\b', '\\b(?:is|are) the lowest\\b', '\\bleast expensive\\b',
].join('|'), 'i');

const decode = (s) => s
  .replace(/&#x27;|&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// A table row is read with its header row, so a column named "Colliedesk" prices us in every row.
function withHeaderInRows(table) {
  const rows = [...table.matchAll(/<tr\b[\s\S]*?<\/tr>/g)].map((m) => m[0]);
  const head = (rows[0] ?? '').replace(/<\/?tr\b[^>]*>/g, ' ');
  return rows.map((row, i) => (i === 0 ? row : row.replace(/<\/tr>$/, ` ${head}</tr>`))).join('');
}

function markdownBlocks(text) {
  const lines = text.split('\n');
  let head = '';
  return lines.flatMap((line, i) => {
    if (!line.trim()) return [];
    if (!line.trimStart().startsWith('|')) { head = ''; return [line]; }
    if (/^\s*\|[\s|:-]+\|\s*$/.test(line)) return [];
    if (!head && /^\s*\|[\s|:-]+\|\s*$/.test(lines[i + 1] ?? '')) { head = line; return [line]; }
    return [head ? `${line} ${head}` : line];
  });
}

// JSON-LD: every string is its own block, and an Offer with a price above zero becomes a block that
// states our price. A script that does not parse is one block, as written.
function jsonLdBlocks(json) {
  let data;
  try { data = JSON.parse(json); } catch { return [json]; }
  const out = [];
  const walk = (v, key) => {
    if (typeof v === 'string') out.push(key === 'price' && /^[1-9]/.test(v) ? `"price":"${v}"` : v);
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(data);
  return out;
}

/** The units a reader takes in one go: HTML title, meta descriptions, JSON-LD, then each paragraph, list item, table row and heading; Markdown lines. */
export function blocksOf(text, format) {
  if (format !== 'html') return markdownBlocks(text);
  const head = [
    ...[...text.matchAll(/<title>([\s\S]*?)<\/title>/g)].map((m) => m[1]),
    ...[...text.matchAll(/<meta\s[^>]*(?:name|property)="(?:description|og:description|twitter:description|og:title|twitter:title)"[^>]*>/g)]
      .map((m) => m[0].match(/content="([^"]*)"/)?.[1] ?? ''),
    ...[...text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => jsonLdBlocks(m[1])),
  ];
  const body = text
    .replace(/<head>[\s\S]*?<\/head>/, '')
    .replace(/<table\b[\s\S]*?<\/table>/g, withHeaderInRows)
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<\/(?:p|li|tr|h[1-6]|dt|dd|figcaption|summary|blockquote)>|<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, ' ');
  return [...head, ...body.split('\n')].map((b) => decode(b).replace(/\s+/g, ' ').trim()).filter(Boolean);
}

// Link targets and addresses are not words a reader reads: "colliedesk.com" in a URL is not our name.
const words = (block) => block.replace(/\]\([^)]*\)/g, ']').replace(/\bhttps?:\/\/\S+/g, '');
const statesOurPrice = (block) => {
  const text = words(block);
  return (AMOUNT.test(text) && OURS.test(text)) || OUR_PLAN_PRICE.test(text) || OUR_AMOUNTS.some((a) => text.includes(a)) || JSON_LD_PRICE.test(block);
};
const quote = (block, at = 0) => block.slice(Math.max(0, at - 30), at + 70).trim();

/** Findings for one built page: `path` is its URL path, `text` its HTML or Markdown. */
export function priceComparisonFindings({ path, text, format = 'md' }) {
  if (EXEMPT.some((re) => re.test(path))) return [];
  const findings = [];
  const blocks = blocksOf(text, format);
  const ourPriceBlocks = blocks.filter(statesOurPrice);
  if (!OUR_PRICE_PAGES.includes(path)) {
    for (const b of ourPriceBlocks) findings.push(`${path}: states a Colliedesk price; our price is stated on /pricing only: "${quote(b)}"`);
  }
  if (ourPriceBlocks.length) {
    for (const b of blocks.filter((x) => COMPETITOR_PRICE.test(x))) {
      findings.push(`${path}: quotes a competitor price on a page that states ours: "${quote(b, b.search(COMPETITOR_PRICE))}"`);
    }
  }
  for (const b of blocks) {
    if (!SAVING.test(b)) continue;
    if (FACTS_ONLY.includes(path) && !OURS.test(words(b))) continue;
    findings.push(`${path}: competes on price ("cheaper", "save", "costs less"); say what the team gets instead: "${quote(b, b.search(SAVING))}"`);
  }
  return [...new Set(findings)];
}

/** Findings for llms.txt: a line that links a page is held to that page's rules, any other line to the home page's. */
export function llmsPriceFindings(text) {
  return text.split('\n').flatMap((line) => {
    const path = line.match(/\]\(https:\/\/colliedesk\.com(\/[^)\s]*?)(?:\.md|\/llms\.txt)?\)/)?.[1] ?? '/';
    const page = path === '/index' ? '/' : path;
    return priceComparisonFindings({ path: page, text: line }).map((f) => `/llms.txt ${f}`);
  });
}
