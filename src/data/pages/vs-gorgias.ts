const PRICES_READ = '16 October 2026';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'How does Gorgias charge?',
    a: 'By ticket volume, not by agent: each plan includes a number of tickets a month. AI Agent is an add-on with a set number of automated interactions. The current plans are on the [Gorgias pricing page](https://www.gorgias.com/pricing).',
  },
  {
    q: 'Is Gorgias or Colliedesk better for an online store?',
    a: 'Gorgias, if your support lives inside Shopify, BigCommerce or WooCommerce and you want order actions in the inbox today. Colliedesk has no store integrations yet; it is a general helpdesk for teams whose support is mostly email.',
  },
];

const body = `## The short answer

- **Choose Gorgias** if you run an e-commerce store and want store and order data next to every ticket, with order management automation. That is what it is built for.
- **Choose Colliedesk** if you are not an e-commerce team, you want your data in an open database, and you want an AI agent that works in your helpdesk within the permissions you give it. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | Gorgias | Colliedesk |
|---|---|---|
| Ticket volume | Each plan includes a number of tickets a month | Unlimited conversations on every Colliedesk Cloud plan |
| Free option | 7-day trial | ${c.free} |
| AI | AI Agent, an add-on with a set number of automated interactions | ${c.ai} |
| Source code | Proprietary | ${c.source} |

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs Zendesk](/vs/zendesk)
- [Colliedesk vs Help Scout](/vs/help-scout)
- [Colliedesk pricing](/pricing)
- [Every Colliedesk comparison](/compare)

## Sources

Read on ${PRICES_READ}.

- Gorgias plans and AI Agent: [gorgias.com/pricing](https://www.gorgias.com/pricing)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/gorgias',
  updated: '2026-12-03',
  section: 'Compare',
  title: 'Colliedesk vs Gorgias: store helpdesk or email helpdesk',
  description:
    'Gorgias is a helpdesk for online stores with order actions in the inbox. Colliedesk is an open-source helpdesk for email support teams leaving Freshdesk.',
  summary: 'Gorgias store helpdesk sized by ticket volume with an AI Agent add-on vs Colliedesk open-source email helpdesk with unlimited conversations, a Freshdesk importer and MCP tools for your AI agent',
  eyebrow: 'Compare · Gorgias alternative',
  h1: 'Colliedesk vs Gorgias',
  lede: 'Gorgias is a helpdesk for online stores. Colliedesk is a general helpdesk for teams whose support is mostly email. Here is where each one fits, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
