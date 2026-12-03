const PRICES_READ = '16 October 2026';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'Is AI included in HappyFox?',
    a: 'No. HappyFox sells its AI as separate products with their own pricing, Autopilot among them.',
  },
];

const body = `## The short answer

- **Choose HappyFox** if you need a mature, established helpdesk today.
- **Choose Colliedesk** if you have 3 to 10 agents and want AI reply drafts on every plan, an import that proves nothing was lost, and your data in an open database. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | HappyFox | Colliedesk |
|---|---|---|
| AI | Separate products with their own pricing, Autopilot among them | ${c.ai} |
| Free option | 14-day trial, no card | ${c.free} |
| Source code | Proprietary | ${c.source} |

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs Zoho Desk](/vs/zoho-desk)
- [Colliedesk vs Freshdesk](/vs/freshdesk)
- [Colliedesk pricing](/pricing)
- [Every Colliedesk comparison](/compare)

## Sources

Read on ${PRICES_READ}.

- HappyFox plans: [happyfox.com/help-desk-price](https://www.happyfox.com/help-desk-price/)
- HappyFox Autopilot: [happyfox.com/autopilot](https://www.happyfox.com/autopilot/)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/happyfox',
  updated: '2026-12-03',
  section: 'Compare',
  title: 'Colliedesk vs HappyFox: open-source alternative',
  description:
    'HappyFox is a mature helpdesk with AI sold as separate products. Colliedesk is open source, with AI reply drafts on every plan and a Freshdesk importer.',
  summary: 'HappyFox mature helpdesk, AI sold as separate products vs Colliedesk open source (AGPL-3.0), AI reply drafts on every plan, Freshdesk importer with a reconcile report',
  eyebrow: 'Compare · HappyFox alternative',
  h1: 'Colliedesk vs HappyFox',
  lede: 'HappyFox is a mature helpdesk, with AI sold as separate products. Colliedesk is younger and open source. Here is where each one fits, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
