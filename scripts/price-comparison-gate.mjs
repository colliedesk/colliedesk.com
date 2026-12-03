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
const EXEMPT = [/^\/docs(\/|$)/, /^\/llms\//, /^\/changelog$/, /^\/terms$/, /^\/privacy$/, /^\/roadmap$/];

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
const OUR_AMOUNTS = ['$99 every 3 months', '$396', '$0.75 per', '$1,490', '$4,990', '$57.50', '$7.60'];
// Only our product has Offer prices in this site's JSON-LD.
const JSON_LD_PRICE = /"price"\s*:\s*"[1-9]/;
const COMPETITOR_PRICE = new RegExp(
  `\\b${COMPETITOR}\\b[^.!?|]{0,60}[$€£]\\s?\\d|[$€£]\\s?\\d[\\d,.]*\\s*(?:\\/|per|an?|each)\\s*(?:agent|seat|user)s?\\b`,
  'i',
);
const SAVING = new RegExp([
  '\\bcheaper\\b', '\\bcheapest\\b', '\\bcosts? (?:you )?less\\b', '\\bpays? less\\b', '\\blowest (?:price|cost|bill|plan)\\b',
  '\\bsav(?:e|es|ing)\\b[^.!?]{0,20}[$€£]\\s?\\d', '\\bsavings?\\b', '\\b\\d+\\s?% (?:less|cheaper|lower)\\b',
  '\\ba (?:month|year) less\\b', '\\bfraction of the (?:price|cost)\\b', '\\bkeep the difference\\b',
  '\\bless than (?:half|a third|a quarter)\\b',
].join('|'), 'i');

const decode = (s) => s
  .replace(/&#x27;|&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** The units a reader takes in one go: HTML title, meta descriptions, JSON-LD, then each paragraph, list item, table row and heading; Markdown lines. */
export function blocksOf(text, format) {
  if (format !== 'html') return text.split('\n').filter((line) => line.trim());
  const head = [
    ...[...text.matchAll(/<title>([\s\S]*?)<\/title>/g)].map((m) => m[1]),
    ...[...text.matchAll(/<meta\s[^>]*(?:name|property)="(?:description|og:description|twitter:description|og:title|twitter:title)"[^>]*>/g)]
      .map((m) => m[0].match(/content="([^"]*)"/)?.[1] ?? ''),
    ...[...text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
  ];
  const body = text
    .replace(/<head>[\s\S]*?<\/head>/, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<\/(?:p|li|tr|h[1-6]|dt|dd|figcaption|summary|blockquote)>|<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, ' ');
  return [...head, ...body.split('\n')].map((b) => decode(b).replace(/\s+/g, ' ').trim()).filter(Boolean);
}

const statesOurPrice = (block) =>
  (AMOUNT.test(block) && OURS.test(block)) || OUR_AMOUNTS.some((a) => block.includes(a)) || JSON_LD_PRICE.test(block);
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
    if (FACTS_ONLY.includes(path) && !OURS.test(b)) continue;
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
