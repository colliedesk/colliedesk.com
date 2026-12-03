import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'What is a good open-source Front alternative?',
    a: 'Colliedesk is an open-source (AGPL-3.0) shared inbox and helpdesk. You can export the whole workspace as a ZIP at any time, self-host it for free, and let your AI agent work in it through MCP with the permissions you give it. It is generally available, and the email channel works today. [See pricing](/pricing).',
  },
  {
    q: 'Can I export my conversations from Front?',
    a: 'Not by yourself. A company admin asks Front Support for an account data export. It covers shared inboxes only, and leaves out contacts, message templates, tags and individual inboxes. Front acknowledges the request within 72 hours.',
  },
  {
    q: 'Does Colliedesk import from Front?',
    a: 'Not yet. Colliedesk imports from Freshdesk and Help Scout today. Tell us on GitHub if you need a Front importer; requests decide the order.',
  },
];

const body = `## The short answer

- **Choose Front** if your team lives in email across many shared and personal inboxes, wants a Gmail-like workspace with comments on every thread, and needs many channels today. It is a mature product.
- **Choose Colliedesk** if you want a shared inbox whose data you can export or self-host without asking anyone. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | Front | Colliedesk |
|---|---|---|
| AI drafting | Copilot, an add-on on Starter and Professional; included on Enterprise | ${c.ai} |
| Free option | No free plan; 14-day trial | ${c.free} |
| Source code | Proprietary | ${c.source} |

## Leaving: what Front gives you

- There is **no self-serve export** of conversations. A company admin asks Front Support for an account data export.
- The export covers **shared inboxes**: conversations, messages, discussions, comments, and attachments as EML.
- It **leaves out** individual inboxes, contact data, message templates and tags.
- Front acknowledges the request within **72 hours**, then sends the files when they are ready.

${c.export}

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs Help Scout](/vs/help-scout)
- [Colliedesk vs Groove](/vs/groove)
- [Colliedesk pricing](/pricing)
- [Every Colliedesk comparison](/compare)

## Sources

- Front plans and Copilot: [front.com/pricing](https://front.com/pricing)
- Account data export: [help.front.com](https://help.front.com/t/182vg7)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/front',
  updated: '2026-10-15',
  section: 'Compare',
  title: 'Colliedesk vs Front: open-source alternative',
  description:
    'Colliedesk vs Front for small support teams: export only through Front Support vs a ZIP of your whole workspace at any time, open source and MCP for AI agents.',
  summary: 'Front exports conversations only through Front Support and leaves out contacts, templates and tags; Colliedesk exports the whole workspace as a ZIP at any time, is open source (AGPL-3.0) and gives your AI agent MCP tools',
  eyebrow: 'Compare · Front alternative',
  h1: 'Colliedesk vs Front',
  lede: 'Front is a polished shared inbox. Getting your data out of it takes a request to Front Support. Here is where each one fits, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
