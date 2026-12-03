// Zoho Desk, Gorgias, HappyFox and HubSpot pages were read on the same day.
const PRICES_READ = '16 October 2026';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'Which Zoho Desk plan has Zia AI?',
    a: 'Zoho\'s pricing page lists Zia on Professional and Enterprise. Express uses AI agents with your own model key or Zoho\'s LLM.',
  },
  {
    q: 'Can I export everything from Zoho Desk?',
    a: 'Zoho Desk backups are a ZIP of CSV files per module, up to 10 million records, created and downloaded only by the primary contact. Attachments are not in the file: it holds secure download links, so you fetch the files separately. The backup file is available for 7 days.',
  },
];

const body = `## The short answer

- **Choose Zoho Desk** if you already run Zoho CRM or Zoho One, or the free plan for three users is enough.
- **Choose Colliedesk** if you have 4 to 10 agents, want AI reply drafts on every plan, and want your data in an open database you can self-host. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | Zoho Desk | Colliedesk |
|---|---|---|
| AI | Zia on Professional and Enterprise; Express AI agents with your own key or Zoho's LLM | ${c.ai} |
| Free option | Free plan for 3 users; 15-day trial | ${c.free} |
| Source code | Proprietary | ${c.source} |

## Leaving: what Zoho Desk gives you

- Only the **primary contact** can create and download a backup.
- The backup is a ZIP of **CSV files per module**, up to **10 million records**; a custom backup covers up to **31 days**.
- **Attachments are not in the file.** It holds secure download links; you fetch each file separately.
- The file stays available for **7 days**.

${c.export}

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs Freshdesk](/vs/freshdesk)
- [Colliedesk vs HappyFox](/vs/happyfox)
- [Colliedesk pricing](/pricing)
- [Every Colliedesk comparison](/compare)

## Sources

Read on ${PRICES_READ}.

- Zoho Desk plans and Zia: [zoho.com/desk/pricing](https://www.zoho.com/desk/pricing.html)
- Express plan: [zoho.com/desk/express](https://www.zoho.com/desk/express/)
- Backups: [help.zoho.com, backing up your help desk data](https://help.zoho.com/portal/en/kb/desk/data-administration/backup-and-data-archive/articles/backing-up-your-help-desk-data)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/zoho-desk',
  updated: '2026-10-16',
  section: 'Compare',
  title: 'Colliedesk vs Zoho Desk: open-source alternative',
  description:
    'Zoho Desk has Zia on Professional and up, and backups without attachments. Colliedesk exports the whole workspace as a ZIP and is open source. Compared.',
  summary: 'Zoho Desk free for 3 users, Zia from Professional, backups by the primary contact without attachments vs Colliedesk AI drafts on every plan, ZIP export of the whole workspace, open source',
  eyebrow: 'Compare · Zoho Desk alternative',
  h1: 'Colliedesk vs Zoho Desk',
  lede: 'Zoho Desk is strong inside the Zoho suite. Its backup leaves the attachments behind as links. Here is where each one fits, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
