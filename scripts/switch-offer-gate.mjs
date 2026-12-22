// The Business plan and the switch offer, applied by scripts/check.mjs to the built site. Business is
// for teams of 26 to 100 agents at $499 a month ($4,990 a year), 1 TB of attachments, sold through a
// call with the founder, never a checkout; it replaces the Unlimited plan, so "Unlimited" is gone from
// the site. Teams of 11 to 100 agents on Freshdesk get two offers on Team 25 and Business: we migrate
// them and they pay when their team answers its first real ticket in Colliedesk, and the last invoice
// of their old helpdesk buys their first month, capped at that invoice. The 14-day trial is unchanged.
// /migrate/freshdesk/switch is the page ads and emails link to. Each function returns findings; an
// empty array passes.

export const SWITCH_PATH = '/migrate/freshdesk/switch';
export const SWITCH_CALL = 'https://cal.com/chinh/colliedesk-switch';
const TRIAL = 'https://app.colliedesk.com/sign-in?intent=trial';

const decode = (s) => s.replace(/&#x27;|&#39;|&rsquo;|’/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const linksIn = (html) => [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map(([, href, label]) => ({
  href: decode(href), label: label.replace(/<[^>]+>/g, '').trim(),
}));

/** The plan card named `plan` in an HTML page, or ''. */
export const cardOf = (html, plan) =>
  html.match(new RegExp(`<article class="plan[^"]*"[^>]*>\\s*<h2 class="plan-name"[^>]*>${plan}</h2>[\\s\\S]*?</article>`))?.[0] ?? '';

/** Findings for the Business card of an HTML page that sells it. */
export function businessCardFindings({ path, html }) {
  const card = cardOf(html, 'Business');
  if (!card) return [`${path}: no Business card`];
  const findings = [];
  for (const needle of ['$499', '$4,990', '26 to 100 agents', '1 TB of attachments']) {
    if (!card.includes(needle)) findings.push(`${path}: Business card lacks "${needle}"`);
  }
  const links = linksIn(card);
  if (!links.some((l) => l.href === SWITCH_CALL && l.label === 'Talk to us')) findings.push(`${path}: Business card has no "Talk to us" link to ${SWITCH_CALL}`);
  const checkout = links.find((l) => /app\.colliedesk\.com|polar\.sh/.test(l.href));
  if (checkout) findings.push(`${path}: Business card links ${checkout.href}; Business is sold through a call, not a checkout or a trial`);
  return findings;
}

// The two offers, word for word where a buyer relies on them.
export const SWITCH_LINE = 'you pay when your team answers its first real ticket in Colliedesk';
export const INVOICE_LINE = "Don't pay twice while you switch.";
const OFFER_TERMS = [SWITCH_LINE, INVOICE_LINE, 'up to the amount on that invoice', 'Team 25 and Business only', 'The 14-day free trial is unchanged'];

/** Findings for a page (HTML or Markdown twin) that must carry the switch and invoice offers. */
export function offerFindings({ path, text }) {
  const plain = decode(text);
  const findings = OFFER_TERMS.filter((t) => !plain.includes(t)).map((t) => `${path}: switch offer lacks "${t}"`);
  if (!plain.includes(SWITCH_CALL)) findings.push(`${path}: switch offer has no link to the switch call ${SWITCH_CALL}`);
  return findings;
}

// What the done-for-you migration moves (the Freshdesk importer), and the reasons to trust Colliedesk.
const WHAT_MOVES = ['archived', 'replies', 'private notes', 'attachments', 'tags', 'contacts', 'companies', 'time entries', 'reconcile report', 'SHA-256'];
const TRUST = ['generally available', 'next to Freshdesk', 'We run the import', 'nightly', 'restore', 'open source'];

/** Findings for the switch page HTML. */
export function switchPageFindings({ path, html }) {
  const findings = [];
  const lower = decode(html).toLowerCase();
  const links = linksIn(html);
  if (!links.some((l) => l.href === TRIAL && l.label === 'Start free trial')) findings.push(`${path}: no "Start free trial" link to ${TRIAL}`);
  if (!links.some((l) => l.href === SWITCH_CALL && l.label === 'Book a 30-min switch call')) findings.push(`${path}: no "Book a 30-min switch call" link to ${SWITCH_CALL}`);
  for (const plan of ['Team 25', 'Business']) if (!cardOf(html, plan)) findings.push(`${path}: no ${plan} card`);
  for (const w of WHAT_MOVES) if (!lower.includes(w.toLowerCase())) findings.push(`${path}: does not say the migration moves "${w}"`);
  for (const w of TRUST) if (!lower.includes(w.toLowerCase())) findings.push(`${path}: trust paragraph lacks "${w}"`);
  // Perceived latency: the page is static HTML with the site's own scripts, styles and fonts; no
  // resource from another origin loads with it (the canonical link is not a resource).
  for (const [tag] of html.matchAll(/<(?:script|img|iframe|link|source|video|audio)\b[^>]*>/g)) {
    if (/rel="canonical"/.test(tag)) continue;
    if (/\b(?:src|href|srcset)="(?:https?:)?\/\//.test(tag)) findings.push(`${path}: loads a resource from another origin: ${tag.slice(0, 100)}`);
  }
  return findings;
}

/** Findings for the done-for-you page: it sends teams of 11 to 100 agents to the switch page. */
export function doneForYouFindings({ path, text }) {
  const findings = [];
  if (!text.includes(SWITCH_PATH)) findings.push(`${path}: does not link the switch offer at ${SWITCH_PATH}`);
  if (!/\bBusiness\b/.test(text)) findings.push(`${path}: does not say Team 25 and Business include the migration`);
  return findings;
}

// Business replaced Unlimited (owner decision 03/11/2026). "Unlimited conversations" is a feature.
const UNLIMITED = /\bUnlimited\b(?! conversations)/;
// The terms publish the 99.9% uptime commitment (owner 06/11/2026: "công khai SLA đi"), so a page that
// still says the commitment is coming, or that no number is stated, is out of date.
const UPTIME_PENDING = /uptime commitment (?:is )?coming|no uptime number|commitment appears here only once/i;

/** Findings for any page, Markdown twin or llms file this site writes. */
export function retiredClaimFindings({ path, text }) {
  const findings = [];
  const unlimited = text.match(UNLIMITED);
  if (unlimited) findings.push(`${path}: names the retired Unlimited plan ("${text.slice(Math.max(0, unlimited.index - 30), unlimited.index + 40).replace(/\s+/g, ' ')}"); Business replaced it`);
  if (UPTIME_PENDING.test(text)) findings.push(`${path}: says the uptime commitment is still coming; it is published in /terms#availability (99.9% a month)`);
  return findings;
}

// A customer's helpdesk API key opens every conversation they have, so it never passes through us (owner
// 27/11/2026): the customer pastes it in their own workspace, where the app encrypts it and erases it later.
// A page that asks for the key contradicts that.
const KEY = String.raw`\b(?:API|Freshdesk|Zendesk|Intercom|Help Scout)(?: API)? (?:key|token)\b`;
const HAND = String.raw`\b(?:send(?:ing)?|giv(?:e|ing)|e-?mail(?:ing)?|shar(?:e|ing)|provid(?:e|ing)|hand(?:ing)?)(?: over)?\b`;
// Words up to the key, inside one instruction: a comma, "then", "when", "if" or "paste" starts another one.
const SAME = String.raw`(?:(?!\b(?:then|when|once|if|after|past(?:e|ed|ing))\b)[^,;:])`;
const KEY_REQUESTS = [
  new RegExp(String.raw`${HAND} us\b${SAME}{0,60}?${KEY}`, 'gi'), // send us a Freshdesk API key
  new RegExp(String.raw`${HAND} ${SAME}{0,40}?${KEY}${SAME}{0,30}? (?:to|with) (?:us\b|\S+@colliedesk\.com)`, 'gi'), // share your API key with us
  new RegExp(String.raw`^(?!.*\bpast(?:e|ed|ing)\b).*?${KEY}.{0,80}?${HAND} it (?:to|with) us\b`, 'gi'), // create an API key and send it to us
  new RegExp(String.raw`^(?!.*\bpast(?:e|ed|ing)\b).*?${KEY}.{0,80}?${HAND} us (?:the|that|your) key\b`, 'gi'), // create an API key and send us the key
  new RegExp(String.raw`\breply\b${SAME}{0,40}? with (?:an?|the|your)\b${SAME}{0,20}?${KEY}`, 'gi'), // reply with your API key
  new RegExp(String.raw`\b(?:you send|send over) (?:an?|the|your)\b${SAME}{0,20}?${KEY}`, 'gi'), // you send an API key
  new RegExp(String.raw`\bwe need (?:an?|the|your)\b${SAME}{0,20}?${KEY}`, 'gi'), // we need your API key
];
const USED_BY_US = new RegExp(String.raw`${KEY}[^.\n]{0,60}\. We use it\b`, 'gi'); // a key on a "what we need" list
const REFUSED = /\b(?:never|not|no need|nobody|don't|doesn't)\b[^,;:]*$/i;

/** Findings for a page, twin or llms file that asks the customer to send us their API key. */
export function keyRequestFindings({ path, text }) {
  const plain = decode(text).replace(/<\/?(?:strong|em|b|i|code|a|span)\b[^>]*>|\*\*|`/g, '');
  const found = new Set([...plain.matchAll(USED_BY_US)].map((m) => m[0]));
  for (const sentence of plain.split(/[.!?](?=\s|$|["<])|[\n<>]/)) {
    for (const pattern of KEY_REQUESTS) {
      for (const match of sentence.matchAll(pattern)) {
        if (!REFUSED.test(sentence.slice(0, match.index))) found.add(match[0].trim());
      }
    }
  }
  return found.size ? [`${path}: asks the customer to send us their API key ("${[...found].join('", "')}"); they paste it in their own workspace`] : [];
}
