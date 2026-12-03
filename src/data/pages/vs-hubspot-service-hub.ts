const PRICES_READ = '16 October 2026';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'How does HubSpot charge for its AI customer agent?',
    a: 'In HubSpot Credits, on Professional and up. Resolving one text conversation uses 50 credits.',
  },
  {
    q: 'Can I export tickets from HubSpot?',
    a: 'Yes, as CSV, XLS or XLSX from CRM > Tickets, with export permissions. Download links expire after 30 days.',
  },
];

const body = `## The short answer

- **Choose HubSpot Service Hub** if your sales and marketing already run on HubSpot and you want tickets on the same contact records.
- **Choose Colliedesk** if you need a helpdesk without a CRM suite, with AI reply drafts on every plan and your data exportable at any time. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | HubSpot Service Hub | Colliedesk |
|---|---|---|
| AI customer agent | Professional and up; 50 HubSpot Credits per resolved conversation | ${c.ai} |
| Free option | Free plan, no card | ${c.free} |
| Source code | Proprietary | ${c.source} |

## Leaving: what HubSpot gives you

- Tickets export from **CRM > Tickets** as **CSV, XLS or XLSX**; you need export permissions.
- Download links **expire after 30 days**.
- Up to **300 exports in 24 hours**, three at a time; very large exports split into several files.

${c.export}

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs Zendesk](/vs/zendesk)
- [Colliedesk vs Zoho Desk](/vs/zoho-desk)
- [Colliedesk pricing](/pricing)
- [Every Colliedesk comparison](/compare)

## Sources

Read on ${PRICES_READ}.

- Service Hub product page: [hubspot.com/products/service](https://www.hubspot.com/products/service)
- Product and services catalog: [legal.hubspot.com](https://legal.hubspot.com/hubspot-product-and-services-catalog)
- Export records: [knowledge.hubspot.com](https://knowledge.hubspot.com/import-and-export/export-records)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/hubspot-service-hub',
  updated: '2026-10-16',
  section: 'Compare',
  title: 'Colliedesk vs HubSpot Service Hub: helpdesk or CRM suite',
  description:
    'HubSpot Service Hub puts tickets inside a CRM suite, with AI on credits. Colliedesk is an open-source helpdesk with AI drafts on every plan and a ZIP export.',
  summary: 'HubSpot Service Hub tickets inside a CRM suite, AI customer agent on HubSpot Credits vs Colliedesk open-source helpdesk, AI reply drafts on every plan, ZIP export of the whole workspace',
  eyebrow: 'Compare · HubSpot Service Hub alternative',
  h1: 'Colliedesk vs HubSpot Service Hub',
  lede: 'HubSpot Service Hub puts tickets inside a CRM suite. Colliedesk is a helpdesk on its own, built for teams leaving Freshdesk. Here is where each one fits, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
