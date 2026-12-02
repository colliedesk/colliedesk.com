import { AI_EXTRA, AI_RESOLUTION, PRICES_READ } from '../../lib/site';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { AGENT_REPLY_FAQ, AI_INCLUDED_FAQ } from './direct-answers';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION, OUR_CELL, OUR_PLAN, OUR_PRICE, foundingFirst } from '../../lib/cloud-price';

const faq: Faq[] = [
  {
    q: 'Is there a Zendesk alternative that is not priced per agent?',
    a: `Yes. ${foundingFirst('Colliedesk Cloud is one flat price per workspace: Team is $69 a month for up to 10 agents, Team 25 $149 for up to 25.')} Self-hosting is free. Colliedesk is open source (AGPL-3.0) and generally available.`,
  },
  {
    q: 'How does Zendesk charge for AI?',
    a: `On the Zendesk pricing page read on ${PRICES_READ}: Copilot is €50 per agent per month billed annually, and AI agents are billed per automated resolution, €1.50 committed or €2.00 pay-as-you-go, with some resolutions included per agent.`,
  },
  {
    q: 'Can I export all my Zendesk tickets?',
    a: 'Zendesk\'s native data export is off by default: the account owner must ask Zendesk Support to enable it, and it is not available on Team plans. The CSV format has no comments. The Incremental Export API returns full comments but is limited to 10 requests per minute. Step by step: [how to export tickets from Zendesk](/migrate/zendesk/export).',
  },
  {
    q: 'Does Colliedesk import from Zendesk?',
    a: 'No, not yet: Colliedesk imports from Freshdesk and Help Scout today, and a Zendesk importer is on the [roadmap](/roadmap) for later.',
  },
  AI_INCLUDED_FAQ,
  AGENT_REPLY_FAQ,
];

const body = `## The short answer

- **Choose Zendesk** if you need the enterprise default: a huge app marketplace, many channels, and AI agents that are already in production.
- **Choose Colliedesk** if you are a small team where per-agent seats and per-resolution AI fees make up most of the bill, and you want an open-source helpdesk you can self-host or rent for a flat price. Colliedesk is generally available; read the status table for what is not built yet.

## Price, side by side

Zendesk prices below are from the Zendesk pricing page in euros (our request for zendesk.com/pricing was served the euro page), per agent per month, read on ${PRICES_READ}.

| Topic | Zendesk | Colliedesk |
|---|---|---|
| Plans (annual / monthly billing) | Support Team €19 / €25, Suite Team €55 / €69, Suite Professional €115 / €149; Enterprise on quote | ${c.price} |
| AI drafting | Copilot €50 per agent per month, billed annually | ${c.ai} |
| AI agent | Per automated resolution: €1.50 committed, €2.00 pay-as-you-go; some included per agent | Auto-answer only where drafts proved right, included until billing ships, then ${AI_RESOLUTION} per resolution, only when no person is needed afterwards |
| Free option | No free plan; 14-day trial | ${c.free} |
| Source code | Proprietary | ${c.source} |

Third-party sites list US prices of $19, $55 and $115 for the same three plans; we could not confirm them on Zendesk's own site.

### What five agents pay

| Team | Zendesk Suite Professional + Copilot (annual) | Colliedesk Cloud |
|---|---|---|
| 5 agents | 5 × (€115 + €50) = **€825 per month**, plus AI agent resolutions beyond the included amount | ${OUR_CELL} + ${AI_EXTRA} |

## Leaving: what Zendesk gives you

- The native export (JSON, CSV, XML) is **off by default**. The account owner asks Zendesk Support to turn it on. It is **not available on Team plans**.
- The **CSV export has no comments**, so it cannot carry a conversation.
- The **Incremental Export API** returns tickets with full comments (\`include=comment_events\`), 1,000 per page, at **10 requests per minute**.

${c.export} A Zendesk importer is on the [roadmap](/roadmap) for later. Until then, [export your Zendesk tickets](/migrate/zendesk/export) with every comment, and see how that export compares with Freshdesk's and Help Scout's on [helpdesk migration](/migrate). Weighing more than one option? [Cheapest Zendesk alternatives for small teams](/zendesk-alternative) prices nine of them for 5 agents.

## What Colliedesk does today

${statusTable}

## Sources

Read on ${PRICES_READ}. Prices change; check the vendor page before you decide.

- Zendesk pricing (euro page): [zendesk.de/pricing](https://www.zendesk.de/pricing/)
- Native data export: [support.zendesk.com article 203662346](https://support.zendesk.com/hc/en-us/articles/203662346-Exporting-data-to-a-JSON-CSV-or-XML-file)
- Incremental Export API: [developer.zendesk.com](https://developer.zendesk.com/api-reference/ticketing/ticket-management/incremental_exports/)
- API rate limits: [developer.zendesk.com rate limits](https://developer.zendesk.com/api-reference/introduction/rate-limits/)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/zendesk',
  section: 'Compare',
  title: 'Colliedesk vs Zendesk: flat-priced, open-source alternative',
  description:
    'Colliedesk vs Zendesk for small support teams: per-agent seats and per-resolution AI fees vs one flat workspace price. Sourced prices and export limits.',
  summary: `Zendesk per-agent seats, €50 Copilot and per-resolution AI vs Colliedesk ${OUR_PLAN} at a flat ${OUR_PRICE} per workspace; export off by default`,
  eyebrow: 'Compare · Zendesk alternative',
  h1: 'Colliedesk vs Zendesk',
  lede: 'Zendesk is the enterprise default, and it earns that. For a team of five, the seat count and the AI meter decide the bill. Here are the numbers, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
