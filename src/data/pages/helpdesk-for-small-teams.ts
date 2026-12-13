import { FOUNDING_HREF, TRIAL_HREF } from '../../lib/site';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { AGENT_REPLY_FAQ, AI_INCLUDED_FAQ } from './direct-answers';
import { statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'What does a helpdesk for 3 to 10 agents need?',
    a: 'One shared inbox with an owner per conversation, email on your own support address, saved replies, private notes and a help center. Before you move, it also needs your history: every ticket, reply and attachment, counted so you know nothing was lost. Colliedesk does all of these today; read the status table for what is not built yet.',
  },
  {
    q: 'How is Colliedesk priced?',
    a: 'One price per workspace, never per agent, with AI reply drafts and triage included. The plans and prices are on [pricing](/pricing). Self-hosting is free.',
  },
  {
    q: 'What if my team grows past 10 agents?',
    a: 'Team 25 covers up to 25 agents. Business covers 26 to 100 agents and is sold on a call with the founder. Self-hosting has no agent limit. See [pricing](/pricing).',
  },
  {
    q: 'Does Colliedesk import from Freshdesk and Help Scout?',
    a: 'Yes: the Freshdesk importer (any Freshdesk plan except Free) and the Help Scout importer (one inbox at a time, with the `collie import helpscout` command) each end with a reconcile report that lists anything missing ([Help Scout import](/docs/import-helpscout)). On a paid Help Scout plan, keep your own copy of every thread first: see [Export conversations from Help Scout](/migrate/help-scout/export).',
  },
  AI_INCLUDED_FAQ,
  AGENT_REPLY_FAQ,
];

const body = `## What a small support team needs

- **One shared inbox** where everyone sees who owns a ticket: assignee, status, priority, tags, private notes.
- **Email in and out** on your own support address.
- **A help center that is right**, because AI drafts answer from it.
- **Your history**, moved in from the old tool without losing replies or attachments.
- **AI drafts** from your own articles and solved tickets, with their sources shown.

Freshdesk charges per agent, and Freddy AI Copilot per agent on top, so the bill grows with every hire. Freshdesk has also raised its prices more than once: see the [Freshdesk pricing history](/freshdesk-pricing-history).

## Why small teams pick Colliedesk

${valuesMarkdown()}

Colliedesk is one price per workspace for your whole team. The plans are on [pricing](/pricing).

## What Colliedesk does today

Colliedesk is generally available: the shared inbox, email channel and Freshdesk importer run on Colliedesk Cloud today. Read the table for what is not built yet before you plan a move.

${statusTable}

## How small teams start

1. **Try it:** [start the 14-day Cloud trial](${TRIAL_HREF}), or self-host free.
2. **Plan the move before your renewal:** the [founding offer](${FOUNDING_HREF}) locks your price for life, and we [migrate your Freshdesk data for you](/migrate/freshdesk/done-for-you).
3. **Switch only when the reconcile report matches.**`;

const page: Page = {
  jsonLd: [],
  name: 'Helpdesk for small teams',
  path: '/helpdesk-for-small-teams',
  section: 'Product',
  byline: true,
  updated: '2026-12-03',
  title: 'Helpdesk for small teams of 3 to 10 agents',
  description:
    'A helpdesk for 3 to 10 agents: one shared inbox, a help center your AI can trust, and a Freshdesk move that counts every ticket on both sides.',
  summary: 'Small-team helpdesk: what a team of 3 to 10 agents needs, why small teams pick Colliedesk, honest status',
  eyebrow: 'For small teams',
  h1: 'A helpdesk for teams of 3 to 10 agents.',
  lede: 'One shared inbox, a help center your AI answers from, and a move from Freshdesk that counts every ticket on both sides.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
