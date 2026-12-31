import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { BUSINESS_AGENTS, CONTACT_EMAIL, SWITCH_OFFER_BLOCK_MD, TEAM_25 } from '../../lib/site';
import { valuesMarkdown } from '../../lib/values';
import { collieFacts as c, statusTable } from './collie-status';

// Freshdesk's per-agent pricing is why teams leave; its amounts and changes, with sources, are on
// /freshdesk-pricing-history. Colliedesk's price is on /pricing only (scripts/price-comparison-gate.mjs).
const READ = '17 October 2026';
// The short answer's Freshdesk reasons were read on the vendor's pages on this date.
const CHOOSE_READ = '15 December 2026';

const forYou = [
  'You pay Freshdesk per agent, then again per agent for AI, and the bill grows with every hire.',
  'Most of your support is email. The email channel (inbound and outbound, threading) is available now.',
  'You want your tickets in a PostgreSQL database you control, or to self-host for free.',
  'Your Freshdesk renewal is months away, so you can plan the move around our [roadmap](/roadmap).',
];
const notForYou = [
  `Your team has more than 25 agents and wants to buy without a call: Business, for ${BUSINESS_AGENTS} agents, is sold on a call with the founder, and above 100 agents email ${CONTACT_EMAIL}. Or self-host with no agent limit.`,
  'You need phone, WhatsApp or a marketplace of apps today.',
  'You need AI that answers most tickets on its own from day one: Colliedesk sends by itself only from articles whose drafts were sent as written 10 times, so it starts small.',
  'You want Founding and have more than 20 GiB of Freshdesk attachments: Founding includes 20 GiB, imported files included.',
];
const list = (items: readonly string[]): string => items.map((i) => `- ${i}`).join('\n');

const faq: Faq[] = [
  {
    q: 'What is the best open-source alternative to Freshdesk?',
    a: 'Colliedesk is an open-source (AGPL-3.0) helpdesk built for small teams leaving Freshdesk. Its Freshdesk importer brings tickets, replies and attachments (archived tickets where your Freshdesk plan allows the archive API) and counts each record on both sides. AI reply drafts are included, and your AI agent can work through MCP within its permissions. It is generally available; check the status table for what is not built yet before you switch.',
  },
  {
    q: 'How does Freshdesk charge for agents and AI?',
    a: 'Per agent, and Freddy AI Copilot per agent on top, on Pro and Enterprise. So the bill grows with every hire, and again when you add AI. Freshdesk has raised these prices before. Every plan, add-on and change since 2021, with sources: [Freshdesk pricing history](/freshdesk-pricing-history).',
  },
  {
    q: 'Is Colliedesk ready to replace Freshdesk today?',
    a: 'For a small team that mostly answers email, yes. Colliedesk is generally available on Colliedesk Cloud, with the email channel, Cc on replies, saved replies, attachments, a new conversation from the inbox, contact history, AI reply drafts and the Freshdesk importer. Response targets in business hours and a Results page that compares your last 30 days with Freshdesk are shipped too. AI auto-answer is shipped, off until an admin turns it on, and sends only where drafts proved right. Live chat on your website is shipped too. Customer ratings after resolve, rules on arrival and rules after a wait (assign, tag, priority, status) and macros (a saved reply plus status, priority, assignee and tags, in one step you can undo) are shipped too. Not built yet: phone. If you rely on those, stay on Freshdesk for now. If your renewal is months away, the founding offer locks your price for life and includes the migration.',
  },
  {
    q: 'Can I get my tickets out of Freshdesk with the full conversation?',
    a: 'Not with the ticket export in the Freshdesk UI: it exports ticket fields to CSV or Excel, without the conversation. The full thread needs the account export or the Freshdesk API. See [how to export tickets from Freshdesk](/migrate/freshdesk/export).',
  },
];

const body = `## The short answer

- **Choose Freshdesk** if you need phone support today (Freshdesk Omni with its voice add-on), custom dashboards (Pro and Enterprise), or apps from the Freshworks Marketplace. It is a mature product.
- **Choose Colliedesk** if your team mostly answers email and you want your Freshdesk tickets brought over (archived tickets where your Freshdesk plan allows the archive API), counted on both sides and kept in sync until your team switches, with your data in PostgreSQL, on your own server if you want. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Who Colliedesk fits

**Colliedesk is for you if**

${list(forYou)}

**Not for you yet if**

${list(notForYou)}

## Leaving: what Freshdesk gives you

- The ticket export in the Freshdesk UI gives **ticket fields only**, as CSV or Excel. It does not include the conversation, and archived tickets are excluded.
- The API lists **100 tickets per page, up to 300 pages** (30,000 tickets) per filter, and only the **last 30 days** unless you pass \`updated_since\`.
- Closed tickets with no activity for 120 days are **archived** and fetched through a separate endpoint.
- API rate limits are **100, 400 or 700 calls per minute** on Growth, Pro and Enterprise.

Colliedesk keeps your data in PostgreSQL with an open, documented model. ${c.export} The step-by-step guide: [migrate from Freshdesk](/migrate/freshdesk). How the Freshdesk export compares with Zendesk's and Help Scout's: [helpdesk migration](/migrate).

## Where Freshdesk does more, and where Colliedesk does

Freshdesk has had more than a decade to grow. If you need a row marked "Freshdesk" today, stay on Freshdesk for now.

| Feature | Freshdesk | Colliedesk |
|---|---|---|
| Customer ratings after resolve (CSAT) | **Freshdesk**: yes | Shipped: one click by email, per agent in Reports |
| Automations and macros | **Freshdesk**: yes | Rules on arrival and after a wait (assign, tag, priority, status); macros: a saved reply plus status, priority, assignee and tags in one step, with undo |
| Reports and dashboards | **Freshdesk**: custom reports and dashboards | Team report for any period up to a year: created and resolved, first response and resolution time (median and p90) per agent and per tag, with CSV; Results puts your last 30 or 7 days next to Freshdesk. No custom dashboards |
| SLA and business hours | Yes | Yes: response targets by priority, in business hours |
| Channels beyond email (chat, phone, social) | **Freshdesk**: yes | Email and live chat on your website today |
| App marketplace | **Freshdesk**: yes | No. Signed [webhooks](/docs/webhooks) tell Zapier, n8n or your own code when a conversation changes |
| Shared inbox, Cc, private notes, saved replies | Yes | Yes, shipped |
| Knowledge base and help center | Yes | Yes, shipped |
| AI drafting | Freddy AI Copilot, an add-on for Pro and Enterprise | ${c.ai} |
| Full export with conversations | Account export or API; the ticket export has fields only | **Colliedesk**: whole workspace as a ZIP, any time |
| Source code and self-hosting | Proprietary, cloud only | **Colliedesk**: AGPL-3.0, self-host free |

## Switching with 11 to 100 agents

${TEAM_25.name} (up to ${TEAM_25.agents} agents) and Business (${BUSINESS_AGENTS} agents) come with two offers for teams leaving Freshdesk.

${SWITCH_OFFER_BLOCK_MD}

## What Colliedesk does today

${statusTable}

## Sources

Read on ${READ}.

- Freshdesk plans and add-ons: [freshworks.com/freshdesk/pricing](https://www.freshworks.com/freshdesk/pricing/)
- Ticket export (fields only, archived excluded): [support.freshdesk.com article 225158](https://support.freshdesk.com/support/solutions/articles/225158)
- API pagination, 30-day default, archived tickets: [developers.freshdesk.com/api](https://developers.freshdesk.com/api/)
- API rate limits: [support.freshdesk.com article 225439](https://support.freshdesk.com/support/solutions/articles/225439-what-are-the-rate-limits-for-the-api-calls-to-freshdesk-)

Read on ${CHOOSE_READ}:

- Phone through Freshdesk Omni and its voice add-on: [freshworks.com/freshdesk/omni/pricing](https://www.freshworks.com/freshdesk/omni/pricing/)
- Custom dashboards on Pro: [freshworks.com/freshdesk/pricing](https://www.freshworks.com/freshdesk/pricing/)
- Freshdesk apps: [Freshworks Marketplace](https://www.freshworks.com/apps/freshdesk/)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/freshdesk',
  section: 'Compare',
  updated: '2026-12-26',
  title: 'Colliedesk vs Freshdesk: tickets counted on both sides',
  description:
    "Freshdesk's CSV export leaves conversations out; Colliedesk imports tickets and counts both sides. Export limits, AI agents and what is not built yet.",
  summary: 'Freshdesk vs Colliedesk: what the Freshdesk export leaves out, the import counted on both sides, AI agents through MCP, where Freshdesk does more, who Colliedesk fits; honest status',
  eyebrow: 'Compare · Freshdesk alternative',
  h1: 'Colliedesk vs Freshdesk',
  lede: "Freshdesk's CSV export leaves your conversations behind. Colliedesk brings your tickets and replies, counts each record on both sides, and lets you run both helpdesks until your team is sure. Here is where Freshdesk does more, and where Colliedesk does.",
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
