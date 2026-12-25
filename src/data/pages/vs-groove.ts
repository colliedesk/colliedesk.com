const PRICES_READ = '17 November 2026';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'What happened to Groove?',
    a: `Groove is now Helply. On ${PRICES_READ}, groovehq.com redirected to helply.com, whose about page says "Groove is now Helply, rebuilt around AI agents."`,
  },
  {
    q: 'How does Helply charge?',
    a: 'By plan, sized by the number of agents, with AI credits pooled across the team. A triage or summary uses 1 credit, a reply draft 2, and one conversation at most 15. The current plans are on the [Helply pricing page](https://helply.com/pricing).',
  },
  {
    q: 'How do I export my Groove conversations?',
    a: 'The account owner or an admin downloads them from Settings > Company > More > Exports. Groove\'s help says the export is JSON only, with no CSV, one export at a time, and large exports can take up to 72 hours.',
  },
];

const body = `## The short answer

- **Choose Helply** (formerly Groove) if you want AI agents to answer most tickets, with that AI work counted in credits.
- **Choose Colliedesk** if you want a classic shared inbox and helpdesk where AI drafts (off until an admin turns them on) and a human decides, and your data in an open database. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | Helply (formerly Groove) | Colliedesk |
|---|---|---|
| AI | Credits pooled across the team, a set number a month by plan. A triage or summary uses 1, a reply draft 2, one conversation at most 15 | ${c.ai} |
| Free option | 14-day free trial, no card | ${c.free} |
| Source code | Proprietary | ${c.source} |

## Leaving: what Groove gives you

- The account owner and admins can download **all conversation data**.
- The export is **JSON only**; Groove says a CSV export is not available.
- **One export at a time**; large exports can take **up to 72 hours**.

${c.export}

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs Help Scout](/vs/help-scout)
- [Colliedesk vs Front](/vs/front)
- [Colliedesk pricing](/pricing)
- [Every Colliedesk comparison](/compare)

## Sources

Read on ${PRICES_READ}.

- Helply about (formerly Groove): [helply.com/about](https://helply.com/about)
- Helply plans and AI credits: [helply.com/pricing](https://helply.com/pricing)
- Groove export: [help.groovehq.com](https://help.groovehq.com/help/970-export-your-groove-conversations)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/groove',
  updated: '2026-12-03',
  section: 'Compare',
  title: 'Colliedesk vs Groove (now Helply): open-source alternative',
  description:
    'Groove is now Helply, rebuilt around AI agents paid in credits, with a JSON-only export. Colliedesk is an open-source shared inbox where a person decides.',
  summary: 'Groove is now Helply: AI agents with work counted in credits, JSON-only export, vs Colliedesk open-source shared inbox and helpdesk, AI drafts for a person to send, ZIP export of the whole workspace',
  eyebrow: 'Compare · Groove alternative',
  h1: 'Colliedesk vs Groove (now Helply)',
  lede: 'Groove became Helply and rebuilt itself around AI agents, with AI work paid in credits. If you chose Groove for a simple shared inbox, here is the difference, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
