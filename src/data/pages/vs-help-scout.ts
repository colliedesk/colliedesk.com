import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { collieFacts as c, statusTable } from './collie-status';
import { FOUNDING_ACTION } from '../../lib/cloud-price';
import { valuesMarkdown } from '../../lib/values';

const faq: Faq[] = [
  {
    q: 'What is a good open-source Help Scout alternative?',
    a: 'Colliedesk is an open-source (AGPL-3.0) helpdesk for small support teams. It imports your Help Scout inbox with a reconcile report, and your AI agent can work in it through MCP with the permissions you give it. The code is free to self-host, and Colliedesk Cloud has a 14-day free trial. [See pricing](/pricing).',
  },
  {
    q: 'Can I export my Help Scout conversations?',
    a: 'Help Scout has no full export in the app. Reports export without thread contents, and the account owner can request a CSV of customer names and emails. The Mailbox API is the only way to get conversations and threads out, and the Free plan has no API access.',
  },
  {
    q: 'Does Colliedesk import from Help Scout?',
    a: 'Yes. The Help Scout importer copies one inbox at a time through the Help Scout API: conversations, replies, notes, attachments, inline images, tags and customers, with a reconcile report that lists anything missing. See [Import from Help Scout](/docs/import-helpscout).',
  },
];

const body = `## The short answer

- **Choose Help Scout** if you want one of the most polished email-first helpdesks, with AI drafting already included. It is a good product.
- **Choose Colliedesk** if you want your data in a database you control, code you can read and fork, and an AI agent that works in your helpdesk within the permissions you give it. Colliedesk is generally available; read the status table for what is not built yet.

## What you get with Colliedesk

${valuesMarkdown()}

## Side by side

| Topic | Help Scout | Colliedesk |
|---|---|---|
| AI | AI Assist, Drafts and Summarize; AI Answers on paid plans | ${c.ai} |
| API | Not on the Free plan | Same API on every install (OpenAPI contract in the repo) |
| Source code | Proprietary | ${c.source} |

## Trust and pricing changes

In 2025 Help Scout moved to contact-based pricing and then reversed it after customer pushback ([Michael Tsai, 30 April 2025](https://mjtsai.com/blog/2025/04/30/whither-help-scout)). Colliedesk's code is AGPL-3.0: if we ever change course in a way you dislike, you can self-host the same software or fork it. [Start the free trial](https://app.colliedesk.com/sign-in?intent=trial) or read the [pricing](/pricing).

## Leaving: what Help Scout gives you

- **No bulk export button.** Reports export without conversation threads.
- The account owner can request a **CSV of customer names and emails**, without history.
- The **Mailbox API** returns conversations with threads (pass \`status=all\`; the default is active only). The Free plan has **no API**.

${c.export} The [Help Scout importer](/docs/import-helpscout) copies one inbox at a time through that API, with a reconcile report. To keep a copy in a spreadsheet or a report, [export Help Scout conversations to Google Sheets or Looker Studio](/migrate/help-scout/export#export-help-scout-conversations-to-google-sheets) with the script on our export page. How Help Scout's export compares with Freshdesk's and Zendesk's: [helpdesk migration](/migrate).

## What Colliedesk does today

${statusTable}

## Sources

- Data export: [docs.helpscout.com article 466](https://docs.helpscout.com/article/466-data-export)
- Mailbox API and plan access: [docs.helpscout.com article 1140](https://docs.helpscout.com/article/1140-mailbox-api)
- 2025 pricing change: [mjtsai.com](https://mjtsai.com/blog/2025/04/30/whither-help-scout) (third-party account)`;

const page: Page = {
  jsonLd: [],
  path: '/vs/help-scout',
  section: 'Compare',
  updated: '2026-12-03',
  title: 'Colliedesk vs Help Scout: open-source alternative',
  description:
    'Colliedesk vs Help Scout: what Help Scout lets you export, how the Help Scout importer counts every record, and what your AI agent can do in Colliedesk.',
  summary: 'Help Scout has no bulk export and no API on Free; Colliedesk imports a Help Scout inbox with a reconcile report, is open source (AGPL-3.0) and gives your AI agent MCP tools with permissions per token',
  eyebrow: 'Compare · Help Scout alternative',
  h1: 'Colliedesk vs Help Scout',
  lede: 'Help Scout has some of the best email UX in the category. Colliedesk is younger and open source. Here is where each one fits, with sources.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
