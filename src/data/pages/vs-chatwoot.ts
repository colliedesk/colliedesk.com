const PRICES_READ = '23 November 2026';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { AI_EXTRA } from '../../lib/site';
import { FOUNDING_ACTION, OUR_CELL, OUR_PLAN, OUR_PRICE } from '../../lib/cloud-price';

const faq: Faq[] = [
  {
    q: 'Is Chatwoot a Freshdesk alternative?',
    a: 'It can be, if your support is mostly chat and messaging. Chatwoot is an omnichannel inbox: live chat, WhatsApp, Instagram, Messenger, Telegram, email and more. Colliedesk is a ticket helpdesk for teams whose support is mostly email, priced per workspace instead of per agent.',
  },
  {
    q: 'Does Chatwoot import attachments from Freshdesk?',
    a: 'No. Chatwoot\'s Freshdesk importer brings contacts and tickets, with their replies and private notes, as resolved history. Its guide says file attachments are not transferred: each message gets a note with the number of attachments skipped. Freshdesk agents, groups, SLAs and automations are not recreated, and the Freshdesk API limit of 30,000 tickets applies. The Colliedesk importer (available now) downloads and checksums every attachment.',
  },
  {
    q: 'Can I import from Freshdesk on the Chatwoot free plan?',
    a: 'Yes. Since 19 November 2026 the Chatwoot importer runs on every plan, including the free Hacker plan. Hacker allows up to 2 agents, live chat only, 500 conversations a month and 30 days of data retention, so a larger team still needs a paid plan to work in the imported history. An account administrator starts the import in Settings, Data. One import runs per account at a time.',
  },
  {
    q: 'How much is Chatwoot Cloud for 5 agents?',
    a: `On the Chatwoot pricing page read on ${PRICES_READ}: Startups is $19 per agent per month and Business $39. Five agents: $95 or $195 per month. Extra AI credits are $20 per 1,000.`,
  },
];

const body = `## The short answer

- **Choose Chatwoot** if most of your conversations come through chat and messaging apps and you want them in one inbox today. It is mature and widely used.
- **Choose Colliedesk** if you run email support, you are leaving Freshdesk with years of tickets and attachments, and you want one flat price. Colliedesk is generally available; read the status table for what is not built yet.

## Price, side by side

Chatwoot Cloud prices are per agent per month, as shown on the Chatwoot pricing page on ${PRICES_READ}.

| Topic | Chatwoot | Colliedesk |
|---|---|---|
| Cloud plans | Hacker $0 (up to 2 agents, live chat only), Startups $19, Business $39, Enterprise $99 per agent per month | ${c.price} |
| AI | Captain AI credits included (300, 500 or 800 by plan; none on Hacker); more at $20 per 1,000 | ${c.ai} |
| Self-host | Community Edition free; Premium Support $19 and Enterprise $99 per agent per month | ${c.free} |
| Licence | MIT, except the \`enterprise/\` directory under its own licence | ${c.source} |

### What five agents pay

| Team | Chatwoot Business | Colliedesk Cloud |
|---|---|---|
| 5 agents | 5 × $39 = **$195 per month** | ${OUR_CELL} + ${AI_EXTRA} |
| 10 agents | 10 × $39 = **$390 per month** | ${OUR_CELL} + ${AI_EXTRA} |

Business is the lowest Chatwoot plan with automation rules and teams.

## Moving from Freshdesk

| Import | Chatwoot importer | Colliedesk importer (**Shipped**) |
|---|---|---|
| Availability | Every plan, including the free Hacker plan (since 19 November 2026) | Every install, free; done for you for founding customers |
| Conversations, replies, private notes | Yes, as resolved history in separate import inboxes | Yes |
| Attachments | Not transferred; a note on each message counts the skipped files | Downloaded and checksummed (SHA-256) |
| Agents | Not recreated | Matched by email to your Colliedesk agents |
| Ticket count | Stops at Freshdesk's API cap of 30,000 tickets | Archived tickets included; totals checked against what Freshdesk reports |
| Proof that nothing was lost | Counts of what was imported, plus error and skip logs as CSV | Reconcile report against the totals Freshdesk reports |

## What Colliedesk does today

${statusTable}

## Related pages

- [Colliedesk vs Zammad](/vs/zammad)
- [Colliedesk vs FreeScout](/vs/freescout)
- [Colliedesk open source: license and self-hosting](/open-source)
- [Every Colliedesk comparison](/compare)

## Sources

Read on ${PRICES_READ}. Prices change; check the vendor page before you decide.

- Chatwoot Cloud pricing: [chatwoot.com/pricing](https://www.chatwoot.com/pricing)
- Self-hosted plans: [chatwoot.com/pricing/self-hosted-plans](https://www.chatwoot.com/pricing/self-hosted-plans)
- Freshdesk migration guide: [chatwoot.com help center](https://www.chatwoot.com/hc/user-guide/articles/1696159781-how-to-migrate-from-freshdesk-to-chatwoot)
- Import on any plan, 19 November 2026: [chatwoot.com changelog](https://www.chatwoot.com/blog/import-from-freshdesk-and-intercom-on-any-plan)
- Licence: [github.com/chatwoot/chatwoot](https://github.com/chatwoot/chatwoot)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/chatwoot',
  updated: '2026-11-23',
  section: 'Compare',
  title: 'Colliedesk vs Chatwoot: email helpdesk vs omnichannel inbox',
  description:
    `Chatwoot costs $19–99 per agent; Colliedesk ${OUR_PLAN} is a flat ${OUR_PRICE} for up to 10 agents. What each Freshdesk importer brings over, with sources.`,
  summary: `Chatwoot $19–99 per agent, Freshdesk import on every plan but without attachments vs Colliedesk ${OUR_PLAN} at a flat ${OUR_PRICE}, importer with attachments and reconcile report (available now)`,
  eyebrow: 'Compare · Open source',
  h1: 'Colliedesk vs Chatwoot',
  lede: 'Chatwoot is an open-source inbox built around chat and messaging. Colliedesk is an open-source helpdesk built for teams leaving Freshdesk. Here is the difference, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
