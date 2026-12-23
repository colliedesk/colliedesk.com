// Zammad, Chatwoot and FreeScout pages were read on the same day.
const PRICES_READ = '16 October 2026';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'Is Colliedesk or Zammad better for leaving Freshdesk today?',
    a: 'Zammad, if you need its mature feature set today: its Freshdesk migrator is released and self-serve. Colliedesk is generally available and its Freshdesk importer is available now. Choose Colliedesk if you want AI drafts included, a reconcile report that counts each record on both sides and MCP tools for your AI agent, and you do not need what the status table marks as not built yet.',
  },
  {
    q: 'Are Zammad and Colliedesk both open source?',
    a: 'Yes. Both are licensed AGPL-3.0 and free to self-host. Zammad is a Ruby on Rails application that runs on PostgreSQL, with Elasticsearch strongly recommended. Colliedesk is one server container plus PostgreSQL.',
  },
];

const body = `## The short answer

- **Choose Zammad** if you need a mature open-source helpdesk now: many channels (email, chat, Telegram, Facebook, WhatsApp, SMS, phone), SLAs, a knowledge base, and a released Freshdesk migrator.
- **Choose Colliedesk** if your team is 3 to 10 agents and you want AI reply drafts included, an AI agent that works through MCP within its permissions, and an import that proves nothing was lost. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | Zammad | Colliedesk |
|---|---|---|
| AI | Optional on the Professional and Plus hosted plans | ${c.ai} |
| Self-host | Free; paid support available | ${c.free} |
| Licence | AGPL-3.0 | ${c.source} |

## Moving from Freshdesk

Zammad is ahead here, and we say so.

| Import | Zammad migrator | Colliedesk importer (**Shipped**) |
|---|---|---|
| Status | Released, self-serve wizard or console | Shipped, generally available |
| Imports | Groups, organizations, users, tickets | Tickets (archived ones too, where your Freshdesk plan allows the archive API), replies, notes, attachments, tags, contacts, companies, time entries |
| Into an existing instance | No: "Migrations are only possible on new instances" | Into one workspace |
| Catch-up after the first run | No: "Differential migrations are not supported" | Yes: automatic sync until you switch, and \`--since\` |
| Proof that nothing was lost | Not described | Reconcile report: counts per record type and a SHA-256 checksum per attachment |
| Done for you | Paid migration workshop, price on request | [Free for founding customers](/migrate/freshdesk/done-for-you) |

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs FreeScout](/vs/freescout)
- [Colliedesk vs Chatwoot](/vs/chatwoot)
- [Colliedesk open source: license and self-hosting](/open-source)
- [Export your tickets from Freshdesk](/migrate/freshdesk/export)
- [Every Colliedesk comparison](/compare)

## Sources

Read on ${PRICES_READ}.

- Zammad hosted plans: [zammad.com/en/pricing](https://zammad.com/en/pricing)
- Freshdesk migration: [docs.zammad.org migration/freshdesk](https://docs.zammad.org/en/latest/migration/freshdesk.html)
- Migration overview: [docs.zammad.org migration](https://docs.zammad.org/en/latest/migration/index.html)
- Software requirements: [docs.zammad.org prerequisites](https://docs.zammad.org/en/latest/prerequisites/software.html)
- Licence: [github.com/zammad/zammad](https://github.com/zammad/zammad)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/zammad',
  updated: '2026-12-23',
  section: 'Compare',
  title: 'Colliedesk vs Zammad: two open-source helpdesks',
  description:
    'Both are AGPL-3.0. Zammad is mature, with many channels and a released Freshdesk migrator; Colliedesk counts your import on both sides in a reconcile report.',
  summary: 'Zammad mature, many channels, released Freshdesk migrator for new instances only vs Colliedesk importer available now with catch-up runs and a reconcile report; both AGPL-3.0',
  eyebrow: 'Compare · Open source',
  h1: 'Colliedesk vs Zammad',
  lede: 'Both are open source under AGPL-3.0. Zammad is mature and has many channels; Colliedesk is young and built for teams leaving Freshdesk. Here is where each one wins, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
