import { FOUNDING_SLOTS, foundingState } from '../../lib/founding';
import { BUSINESS, FOUNDING_CHECKOUT, SWITCH_HREF } from '../../lib/site';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';

const foundingOpen = foundingState().open;

const faq: Faq[] = [
  {
    q: 'Who runs the migration?',
    a: 'We do. You invite us to your Colliedesk workspace as an admin and, at a time we agree, paste your Freshdesk API key there. We start the import, watch it, check the reconcile report, and send it to you before you switch.',
  },
  {
    q: 'Do we have to send you our Freshdesk API key?',
    a: 'No. Never send it to us. You paste it in your own Colliedesk workspace. It is encrypted on our server and no screen shows it again. It is erased when the import ends. If you keep Colliedesk in sync with Freshdesk, it is erased when the switch finishes or you stop the sync.',
  },
  {
    q: 'What does a done-for-you Freshdesk migration cost?',
    a: `Nothing extra, and it is not sold on its own. It is part of the founding plan ($99 every 3 months per workspace) for teams of 3 to 10 agents, and of the [switch offer](${SWITCH_HREF}) on Team 25 and Business for teams of 11 to ${BUSINESS.agents} agents. In both, you pay only when your team answers its first real ticket in Colliedesk. The importer stays free to run yourself.`,
  },
  {
    q: 'When can you start?',
    a: 'The Freshdesk importer is available now, and Colliedesk Cloud is generally available. Founding migrations start during your free trial, and you pay after your first real ticket. Tell us your renewal date so we plan before it.',
  },
  {
    q: 'Has the importer run on a real Freshdesk account?',
    a: 'Yes, on our own. On 29 October 2026 it copied 388 of 388 tickets, 451 of 451 messages and 74 of 74 attachments, three times with the same counts. The status was UNVERIFIED, because Freshdesk refused to let the API key read archived tickets, so 13 ticket numbers were left to check by hand. [See the counts and the report](#one-real-import-with-its-report).',
  },
  {
    q: 'What if something does not arrive?',
    a: 'Then the migration has failed and you keep using Freshdesk. The reconcile report compares counts for every kind of record and a checksum for every attachment; one mismatch is a failure, not a footnote.',
  },
];

const body = `> **Status:** the Freshdesk importer is available now. Done-for-you migrations start now. Book to plan around your renewal date.

## What we move

Tickets (archived ones too, where your Freshdesk plan allows the archive API), replies, private notes, attachments, tags, contacts, companies and time entries, into one Colliedesk workspace. The data model and the command are public: [import guide](/docs/import-freshdesk).

## How it works

1. You start a Colliedesk Cloud workspace. In **Settings > Members > Invites** you create an invite with the **Admin** role for the address we give you, and send us its one-time link.
2. At a time we agree, you open **Settings > Data > Import from Freshdesk**, enter your Freshdesk address, paste the API key of a Freshdesk admin and select **Read account**. Leave **Keep Colliedesk in sync with Freshdesk until you switch** ticked.
3. We select **Start import** within the hour and watch it until it ends. After an hour without a start, Colliedesk erases the key and you paste it again.
4. You get the **reconcile report**: Freshdesk count vs Colliedesk count for each kind of record, and a SHA-256 checksum for every attachment.
5. You check your own tickets in Colliedesk while Freshdesk keeps running. New tickets, replies and notes come over from Freshdesk every 5 minutes. Replies to these tickets stay in Freshdesk until you switch.
6. On switch day you point your support address at Colliedesk, and we run the last catch-up and the final report.
7. You close Freshdesk only when the final report matches. The key is erased when the switch finishes. If the last check is not OK, the key stays until a new check is OK or you select **Switch anyway**. Then deactivate our account in your workspace, and [reset the API key in Freshdesk](https://support.freshdesk.com/support/solutions/articles/215517-how-to-find-your-api-key). A reset disconnects every other app that uses the same key.

## One real import, with its report

On 29 October 2026 we imported our own Freshdesk account into a Colliedesk Cloud workspace. HC Labs, the company behind Colliedesk, had used it for customer support. We ran the import three times and undid the first two. All three gave the same counts:

| Record | In Freshdesk | In Colliedesk | Failed |
|---|---:|---:|---:|
| Tickets | 388 | 388 | 0 |
| Messages (each ticket's first message, replies, notes, forwards) | 451 | 451 | 0 |
| Contacts | 37 | 37 | 0 |
| Companies, kept as the contact's organization | 6 | 6 | 0 |
| Attachments | 74 | 74 | 0 |
| Images inside messages | 11 | 11 | 0 |

- **Files:** all 74 attachments, 11,385,147 bytes, were read back from storage and their SHA-256 checked. So were the 11 images.
- **Time:** the three runs took 34, 35 and 27 minutes. Freshdesk's API limit made each one wait.
- **Undo:** the first undo removed all 388 conversations and 37 contacts.
- **Status: UNVERIFIED, not OK.** Freshdesk refused to let our API key read archived tickets (HTTP 403). Some Freshdesk plans do not allow it. The importer could not prove that none existed, so it did not say OK. It listed the 13 ticket numbers Freshdesk did not return: each is a deleted or an archived ticket. If your plan refuses too, your report also says UNVERIFIED, and you look up the listed numbers before you close Freshdesk.

This was a small account with no help center articles, time entries or canned responses, so the run says nothing about those. Read [the full report of the third run](/receipts/freshdesk-import-2026-10-29.txt), unedited except for our workspace name, or [the counts as CSV](/receipts/freshdesk-import-2026-10-29.csv). The report's times cover only the last pass of the import, so they show 5 minutes, not 27.

## What it costs

| You are | Migration price |
|---|---|
| A founding customer ($99 every 3 months per workspace, locked for life) | **Included.** Done-for-you migration is a founding benefit and is not sold separately. You pay when your team answers its first real ticket in Colliedesk. |
| A team of 11 to ${BUSINESS.agents} agents on Team 25 or Business | **Included** in the [switch offer](${SWITCH_HREF}): we migrate you, and you pay when your team answers its first real ticket in Colliedesk. |
| Self-hosting | Free: run the same importer yourself with the [import guide](/docs/import-freshdesk) |

When founding places close, the founding offer closes with them. The switch offer for Team 25 and Business stays.

${foundingOpen ? `[Become a founding customer, $99 every 3 months](${FOUNDING_CHECKOUT}). 30-day money-back guarantee: if it is not right for you, we refund the full $99, even after the migration ([terms](/terms#refunds)).` : `**Founding is closed: all ${FOUNDING_SLOTS} places are taken.** New teams can run the importer themselves with the [import guide](/docs/import-freshdesk).`}

## What we need from you

- An admin invite to your Colliedesk workspace, so we can start the import and read its report. Our account takes one agent seat until you deactivate it. If your team fills every seat of the plan, tell us first.
- Someone who can copy the API key of a Freshdesk admin and paste it in your workspace.
- Your renewal date, so the switch lands before it.
- One person on your team who checks a sample of tickets after the first import.

If you prefer to do it yourself, the step-by-step guide is [migrate from Freshdesk](/migrate/freshdesk). To keep your own backup first, [export your Freshdesk tickets](/migrate/freshdesk/export) with every reply. Leaving Zendesk or Help Scout instead? [Helpdesk migration](/migrate) shows what each export leaves out.`;

const page: Page = {
  jsonLd: [],
  name: 'Freshdesk migration, done for you',
  path: '/migrate/freshdesk/done-for-you',
  section: 'Migrate',
  title: 'Freshdesk migration done for you, with a reconcile report',
  description:
    `We move your Freshdesk tickets, replies, notes and attachments and count every record on both sides in a reconcile report. Included with ${foundingOpen ? 'Founding' : 'Team 25 and Business'}.`,
  summary: 'Done-for-you Freshdesk migration: included with the founding plan, and with Team 25 and Business through the switch offer; not sold separately; reconcile report before you switch, with the report of one real import; available now',
  eyebrow: 'Migrate · Done for you',
  h1: 'Paste your Freshdesk API key in your own Colliedesk workspace. Switch only when every count matches.',
  lede: 'You never send us the key. We run the import and count each record on both sides in a reconcile report. Your team keeps working in Freshdesk meanwhile.',
  cta: true,
  updated: '2026-12-23',
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
