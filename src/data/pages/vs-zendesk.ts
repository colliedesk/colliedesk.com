import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { AGENT_REPLY_FAQ, AI_INCLUDED_FAQ } from './direct-answers';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'What is a good open-source Zendesk alternative?',
    a: 'Colliedesk is an open-source (AGPL-3.0) helpdesk for small support teams. Self-hosting is free, you can export the whole workspace as a ZIP at any time, and your AI agent can work in it through MCP with the permissions you give it. It is generally available. [See pricing](/pricing).',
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
- **Choose Colliedesk** if you are a small team that wants an open-source helpdesk you can self-host or use on Colliedesk Cloud, with your data exportable at any time. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | Zendesk | Colliedesk |
|---|---|---|
| AI drafting | Copilot, an add-on per agent | ${c.ai} |
| Free option | No free plan; 14-day trial | ${c.free} |
| Source code | Proprietary | ${c.source} |

Zendesk charges per agent, and adds Copilot per agent on Suite Professional and up ([Zendesk pricing](https://www.zendesk.com/pricing/), read 16 December 2026). Each Suite plan price change in archived copies of the Zendesk pricing page since 2021: [Zendesk pricing history](/zendesk-pricing-history).

## Leaving: what Zendesk gives you

- The native export (JSON, CSV, XML) is **off by default**. The account owner asks Zendesk Support to turn it on. It is **not available on Team plans**.
- The **CSV export has no comments**, so it cannot carry a conversation.
- The **Incremental Export API** returns tickets with full comments (\`include=comment_events\`), 1,000 per page, at **10 requests per minute**.

${c.export} A Zendesk importer is on the [roadmap](/roadmap) for later. Until then, [export your Zendesk tickets](/migrate/zendesk/export) with every comment, and see how that export compares with Freshdesk's and Help Scout's on [helpdesk migration](/migrate). Weighing more than one option? [Zendesk alternatives for small teams](/zendesk-alternative).

## What Colliedesk does today

${statusTable}

## Sources

- Zendesk plans and Copilot: [zendesk.de/pricing](https://www.zendesk.de/pricing/)
- Native data export: [support.zendesk.com article 203662346](https://support.zendesk.com/hc/en-us/articles/203662346-Exporting-data-to-a-JSON-CSV-or-XML-file)
- Incremental Export API: [developer.zendesk.com](https://developer.zendesk.com/api-reference/ticketing/ticket-management/incremental_exports/)
- API rate limits: [developer.zendesk.com rate limits](https://developer.zendesk.com/api-reference/introduction/rate-limits/)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/zendesk',
  section: 'Compare',
  updated: '2026-12-16',
  title: 'Colliedesk vs Zendesk: open-source alternative',
  description:
    'Colliedesk vs Zendesk for small support teams: an export that is off by default vs a ZIP of your whole workspace at any time, open source and MCP for AI agents.',
  summary: 'Zendesk export off by default and the CSV has no comments vs Colliedesk ZIP export of the whole workspace, open source (AGPL-3.0), MCP tools for your AI agent; Zendesk importer on the roadmap',
  eyebrow: 'Compare · Zendesk alternative',
  h1: 'Colliedesk vs Zendesk',
  lede: 'Zendesk is the enterprise default, and it earns that. Getting your data out of it takes a request to Zendesk Support. Here is where each one fits, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
