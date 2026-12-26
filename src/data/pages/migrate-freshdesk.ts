import { FOUNDING_HREF, GA_DOC, PRICES_READ } from '../../lib/site';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';

const faq: Faq[] = [
  {
    q: 'How do I migrate from Freshdesk without losing tickets?',
    a: 'Export through the Freshdesk API, not the CSV export: the CSV has ticket fields only. Walk the ticket list in date windows with `updated_since` to stay under the 30,000-ticket cap per filter, fetch archived tickets separately, fetch every conversation and attachment, then compare counts and checksums before you close the account. The Colliedesk importer (available now) does these steps, with archived tickets where your Freshdesk plan allows the archive API, and writes a reconcile report.',
  },
  {
    q: 'Can I migrate from Freshdesk without losing help center articles?',
    a: 'Yes. The Colliedesk importer copies your Freshdesk solutions: categories and folders become collections, and articles keep their original created and updated dates, the images Freshdesk hosts, attached files and translations. An article is published only when it is published in Freshdesk and its category is in a Freshdesk portal; the others arrive as drafts, listed in the report by reason. The import refuses, before it writes anything, a knowledge base that would take the workspace over 2,000 articles, 1,000 collections or 10,000 images, videos and files in the media library, counting the trash and what the import brings in.',
  },
  {
    q: 'Do old Freshdesk help center links keep working after the migration?',
    a: 'Yes, while your Colliedesk help center is on and the article is published. An old `/support/solutions/articles/12345` address redirects (301) to the imported article, on the help center address and on your custom domain once it points at Colliedesk. An address of a draft article goes to the help center search for its words (302) until you publish it. On a plain `*.freshdesk.com` address, Freshdesk cannot answer 301: you paste a JavaScript redirect snippet into the Freshdesk portal head, where your Freshdesk plan lets you add code there, and keep the account for at least 4 weeks. Without that, those links cannot be redirected.',
  },
  {
    q: 'Can I migrate from Freshdesk without losing custom fields, SLA policies and automations?',
    a: 'Custom ticket fields, yes: they come over with their values, and a value that does not fit is kept on the conversation and listed in the report. The importer does not carry custom contact fields, satisfaction ratings, SLA policies or automations, and the reconcile report lists them as not imported (simple rules on arrival and time-based rules can be recreated in Settings → Rules). Write them down in Freshdesk before you close the account.',
  },
  {
    q: 'What does it cost to migrate from Freshdesk?',
    a: 'Moving the records can cost nothing when the new helpdesk has its own Freshdesk importer. Tools you run yourself publish prices of about $100 to $514 for 10,000 tickets or records, and services that run the move for you start at $500 to $3,500 (read 22 December 2026). Ask when the new helpdesk starts to charge you, and add your own hours for rules and SLA policies.',
  },
  {
    q: 'Can a small team migrate from Freshdesk with minimal downtime?',
    a: 'Yes. Keep answering in Freshdesk while the history is imported and synced every 5 minutes, then forward your support address and select **I have switched**. Your team can reply in Colliedesk from that moment, while a last catch-up and check run.',
  },
  {
    q: 'Does the Freshdesk CSV export include the conversation?',
    a: 'No. The ticket export in the Freshdesk UI exports the ticket fields you choose, as CSV or Excel. It does not include replies or notes, and archived tickets are excluded.',
  },
  {
    q: 'Is the Colliedesk Freshdesk importer available now?',
    a: `Yes, it is shipped, and Colliedesk is generally available. Run it in the app or from the command line; the [import guide](/docs/import-freshdesk) has both. Founding customers get their migration done for them, free. See [the founding offer](${FOUNDING_HREF}).`,
  },
  {
    q: 'Can we keep Freshdesk running while we try Colliedesk?',
    a: 'Yes, and we recommend it. The import only reads your Freshdesk account, so your team keeps answering in Freshdesk while you import the history, try Colliedesk on real tickets while it keeps itself in sync with Freshdesk. Forward your support mail to Colliedesk last, then select **I have switched**. See [switch gradually](#switch-gradually).',
  },
  {
    q: 'When should I close my Freshdesk account?',
    a: 'Only after the reconcile report shows the same counts on both sides. If your Freshdesk plan does not let the importer read archived tickets, first look up the ticket numbers the report lists. A third-party guide reports that inline images hosted on Freshdesk stop loading after the account closes, so the importer must copy them first.',
  },
];

const body = `> **Status:** Colliedesk is generally available, and the Freshdesk importer is shipped. [What general availability means](${GA_DOC}) is written down in the open-source repository. This page explains the full process so you can plan, or do it yourself with the Freshdesk API. Founding customers get the migration done for them, free.

## What moves, and what does not

The Colliedesk importer reads your Freshdesk account through its API and does not change it. From the [import guide](/docs/import-freshdesk):

| Freshdesk | Moves to Colliedesk? |
|---|---|
| Tickets, with subject, status, priority, assignee, tags and timestamps | Yes. Archived tickets too, where your Freshdesk plan lets the API read the archive; the report lists the ticket numbers to check when it does not |
| Replies, incoming replies, private and public notes, forwards | Yes, with the original author and time |
| Attachments and images Freshdesk hosts inside messages | Yes, each stored with a SHA-256 checksum. Message images only as PNG, JPEG, GIF or WebP up to 5 MB, and only from Freshdesk's own hosts |
| Contacts and companies | Yes, with name and email; phone numbers, other emails, addresses and job titles do not move. A company becomes the contact's organization, by name only |
| Canned responses | Yes, as shared saved replies, text only (files and images on them stay in Freshdesk), up to 500 per workspace. Personal folders only when you ask for them |
| Time entries | Yes, except on archived tickets (Freshdesk documents no API for those) |
| Help center: categories, folders and articles | Yes. Categories and folders become collections; articles keep their dates, the images Freshdesk hosts, attached files and translations |
| Custom ticket fields | Yes, with their values, as [conversation fields](/docs/conversation-fields). Each level of a dependent field becomes a dropdown of its own, and a checkbox becomes Yes or No. What does not fit a field is kept on the conversation and listed in the report |
| Groups | Yes, with their members and the group of every ticket, as [groups](/docs/groups). Someone without a Colliedesk account yet joins their groups when they accept your invite. Group settings (automatic assignment, business hours, escalation) do not move |
| Custom contact fields | No |
| Satisfaction ratings, SLA policies, automations | No |
| Tickets in Freshdesk Trash or Spam | No (listed by id in the report) |

### Your help center articles

- **Published or draft.** An article is published only when it is published in Freshdesk and its category is in a Freshdesk portal. Everything else arrives as a draft, and the report lists the drafts by reason.
- **Who sees it.** Each folder's visibility carries over, so an internal article never becomes public by mistake. A folder for logged-in users arrives as articles for signed-in customers, who read them after signing in to My requests; a folder limited to companies or segments stays visible to agents only.
- **Several portals.** Each Freshdesk portal becomes a help center of its own, up to 20 per workspace. A new one starts off until you turn it on. Links to a portal's articles and collections lead to the help center that shows them; turn that help center on and run the import again to move them there.
- **The old portal's header and footer.** The import reads the old portal's home page once and copies, into the main help center's brand, what it can use: the words of the Home and Solutions tabs, the contact link (an email address or a contact page), the header and footer links and the social accounts (X, LinkedIn, Facebook, YouTube, GitHub, Instagram). It also turns on the article count beside each topic and the author's name on articles when the old portal showed them; an article keeps its author when that Freshdesk agent has a Colliedesk account. When the old portal had a ticket form, it turns on Customer requests (a Submit a request page and My requests, where a customer follows their requests) on a server that can send email, and moves links to the old ticket pages to them. Something you already set is never replaced, and the report lists each tab and link it did not copy, with the reason. Details: [header and footer of the old help center](/docs/import-freshdesk#header-and-footer-of-the-old-help-center).
- **What Markdown cannot hold.** YouTube and Vimeo videos stay. Other embedded video, iframes, forms and scripts are left out of the article and listed; the original HTML stays with the article.
- **Size limits.** The import refuses, before it writes anything, a knowledge base that would take the workspace over 2,000 articles, 1,000 collections or 10,000 images, videos and files in the media library, counting the trash and what the import brings in, or an article over 100,000 characters. A text is never cut. An attached file over 25 MB, of a type Colliedesk does not accept, or past 100 MB per article does not come over; the report names it and the reason.

### Old help center links

Old addresses such as \`/support/solutions/articles/12345-reset-your-password\` redirect (301) to the imported article while your Colliedesk help center is on and the article is published. That works on the help center's own address and on your custom domain once it points at Colliedesk. The address of a draft article goes to the help center search for its words (302), so publishing it later takes over.

A help center that lived only on \`yourcompany.freshdesk.com\` is harder: Freshdesk cannot answer 301 from that address. Colliedesk gives you a JavaScript redirect snippet to paste into the Freshdesk portal head, where your Freshdesk plan lets you add code there. It works only while the Freshdesk account exists, so keep the account for at least 4 weeks after the switch. Without the snippet, those links cannot be redirected. Details: [old help center links](/docs/import-freshdesk#old-help-center-links).

## Freshdesk migration checklist

Each step is in the [import guide](/docs/import-freshdesk) or below on this page.

**Before**

1. Count tickets, agents, help center articles and attachment storage, and note your renewal date ([step 1](#1-know-what-you-are-moving)).
2. Check the help center fits: at most 2,000 articles, 1,000 collections and 10,000 images, videos and files in the media library, counting what is already there and the trash.
3. On a paid Colliedesk Cloud plan, check the attachments and message images fit the plan's storage ([pricing](/pricing)). If they do not, the import is refused before it writes anything.
4. Get an API key from a Freshdesk **admin** profile. The Freshdesk Free plan has no API calls: start a trial of a higher Freshdesk plan first.
5. Take a Freshdesk account export as a backup ([how to export from Freshdesk](/migrate/freshdesk/export)).
6. Invite your team to Colliedesk with the same emails as in Freshdesk, so their imported replies link to them. Paste the whole list once; Colliedesk emails each person [their own link](/docs/invites).

**During**

1. In the app, select **Read account**. It shows what it found and whether the key can read archived tickets, canned responses and the knowledge base. Nothing is written yet. On the command line, run with \`--dry-run\` first.
2. Start the import. In the app, tickets updated in the last 90 days come first; older tickets and the knowledge base follow.
3. Keep answering customers in Freshdesk ([switch gradually](#switch-gradually)).
4. Read the reconcile report: Freshdesk count next to Colliedesk count for tickets, messages, attachments, inline images, saved replies, knowledge base collections, articles, translations, images and files ([step 5](#5-check-the-reconcile-report)).
5. Publish the draft articles that should be public, and turn on each new help center.

**Cutover**

1. Turn on the help center and point your help center domain at Colliedesk, so old article links redirect.
2. Forward your support address to Colliedesk last ([Connect email](/docs/email-channel)).
3. Select **I have switched** in Settings → Data: a last catch-up and a full reconcile run, then, when the check is OK, the sync stops and the Freshdesk key is deleted ([I have switched](/docs/import-freshdesk#i-have-switched)). On the command line, run a final catch-up import instead; \`--since\` shortens the ticket part, and the whole knowledge base is read on every run.

**After**

1. Close Freshdesk only after the final report says \`OK\` and every count matches. If your Freshdesk plan refuses the archive, the report says \`UNVERIFIED\`: look up the ticket numbers it lists first. A third-party guide reports that inline images hosted on Freshdesk stop loading after the account closes; the importer copies the PNG, JPEG, GIF and WebP images Freshdesk hosts, up to 5 MB each, before that.
2. If you pasted the redirect snippet, keep the Freshdesk account for at least 4 weeks after the switch.
3. Rebuild what did not move: response targets, and automations as rules on arrival and after a wait (Settings → Rules). Custom contact fields do not come over: write down the values you need before you close Freshdesk.
4. Open Knowledge → Gaps. A few minutes after the import it offers drafts for the most frequent questions in your last 90 days of solved tickets that no article answers. You pick the topics and see the AI cost before anything runs, and nothing is published until a person publishes it ([drafts after an import](/docs/knowledge-base#drafts-after-an-import)).

Founding customers get the migration done for them, with the same reconcile report: [free migration with Founding](/migrate/freshdesk/done-for-you).

## What a Freshdesk migration costs

Moving the records can cost nothing when your new helpdesk has its own Freshdesk importer. A tool you run yourself has published prices of about $100 to $514 for 10,000 tickets or records. A service that runs the move for you starts at $500 to $3,500. We read these prices on 22 December 2026:

| Route | Published price | What the price covers |
|---|---|---|
| [ClonePartner Express](https://clonepartner.com/pricing), run it yourself | $0.01 a ticket up to 100,000 tickets, first 100 free, $100 minimum purchase | Tickets you move to one of the 11 help desks [it lists](https://clonepartner.com/express), such as Zendesk, Intercom, Front or Gorgias. You buy credits before the full run |
| [Help Desk Migration](https://help-desk-migration.com/pricing/), run it yourself | $100 for 1,000 records, $514 for 10,000 | A basic move on its Essential plan with no custom options. Tickets, contacts, companies, agents, articles, article categories and folders each count as a record; attachments, comments and notes do not |
| [ClonePartner](https://clonepartner.com/pricing), engineers run it | From $500, fixed price per project; most cost $3,000 to $20,000 | The final price depends on volume, complexity and the two tools |
| [Smart Instinct](https://smartinstinct.com/migrations), consultants run it | From $3,500 for one source of up to about 10,000 tickets; full ticket history usually $6,600 to $11,000 | Moves from Freshdesk to Zendesk or Gorgias, with the setup rebuilt and a planned cutover. The migration tool's licence is passed on at cost |

If you move to Colliedesk, its Freshdesk importer is free to run, in the app or on your own server. You set up rules and response targets yourself.

Two things are on no price list. The first is the time when both helpdesks run: ask when the new one starts to charge you, and plan around your Freshdesk renewal date. A Colliedesk Cloud trial needs no card, and your first Freshdesk import extends it to 30 days. The second is your team's hours for what does not come over, such as automations and SLA policies. Count your rules before you ask for a quote.

## Migrate with minimal downtime: who answers customers at each step

Your team does not have to stop answering. Freshdesk stays your live inbox until you forward your support address, near the end of the move:

| Step | Your customers write to | Your team replies in |
|---|---|---|
| 1. The history is imported | Freshdesk | Freshdesk. The import only reads it |
| 2. Both run side by side, synced every 5 minutes | Freshdesk | Freshdesk. Notes and AI drafts already work in Colliedesk |
| 3. You forward your support address | Colliedesk | Colliedesk for new email. Replies to synced tickets still go out from Freshdesk |
| 4. You select **I have switched** | Colliedesk | Colliedesk, for every ticket, from that moment. A last catch-up and check run behind it |

Do steps 3 and 4 one after the other, in a quiet hour, with one test email in between. If the check finds a missing item, the page lists the Freshdesk tickets and you can run it again.

## Switch gradually

We recommend you do not switch in one day. Keep Freshdesk as your live inbox and bring Colliedesk up beside it until your team is sure:

1. **Keep answering customers in Freshdesk.** The import reads your Freshdesk account through its API and does not change it.
2. **Import your history.** In the app, the tickets updated in the last 90 days come first, so your team can look around while older tickets follow. On Colliedesk Cloud, the first import during the trial extends the trial to 30 days.
3. **Try Colliedesk on your real tickets:** search, tags, saved replies, teammates and the knowledge base.
4. **Stay in sync.** With **Keep Colliedesk in sync** (on by default in the app), Colliedesk brings over new tickets, replies and notes from Freshdesk every 5 minutes, or at once with **Sync now**, and it never copies a ticket twice. Replies to these customers stay in Freshdesk until you switch; notes and AI drafts work in Colliedesk ([Keep in sync until you switch](/docs/import-freshdesk#keep-in-sync-until-you-switch)).
5. **Switch when your team is sure**, for example before your Freshdesk renewal: forward your support address to Colliedesk ([Connect email](/docs/email-channel)), then select **I have switched**: a last catch-up and reconcile run. When the check is OK, the sync stops and the Freshdesk key is deleted. Close Freshdesk only after the last reconcile report matches.

Forward the mail before you select **I have switched**, so no email reaches Freshdesk after the last catch-up. If Freshdesk and Colliedesk both receive the same email, it can show twice, because the importer matches tickets by their Freshdesk id.

## What to look for in a Freshdesk migration service

Ask any service or tool these questions before you hand over your account. The last column is the answer for Colliedesk's own importer:

| Ask | Why it matters | Colliedesk's importer |
|---|---|---|
| Do replies and private notes come over, or only ticket fields? | Freshdesk's own CSV export has the fields only | Both come over, with author and time |
| Are archived tickets included? | Freshdesk archives a closed ticket after 120 days without activity | Yes, where your Freshdesk plan lets the API read them. If not, the report lists the ticket numbers |
| How do you prove nothing is missing? | A finished run is not a complete run | A report with the count on both sides, and a SHA-256 checksum for each attachment |
| Can we test before we commit? | You want to see your own tickets first | **Read account** shows the counts and writes nothing, and a trial import shows your tickets. **Undo import** removes what an import brought in, but keeps conversations your team wrote in and saved replies or articles it edited |
| What happens to tickets that change during the move? | Your team keeps working | A sync every 5 minutes until you switch |
| Who holds our Freshdesk API key, and for how long? | An admin's key can read every customer conversation | In the app, you paste it into your own workspace. It is encrypted, and erased when the import ends. Kept in sync, it is erased when the switch finishes or you stop the sync |
| What does not move? | Every move leaves something behind | Custom contact fields, merge and parent/child links, contact phone numbers and job titles, satisfaction ratings, SLA policies, automations, and tickets in Trash or Spam ([what moves, and what does not](#what-moves-and-what-does-not); the import report lists the rest) |
| Do old help center links keep working? | Search engines and old emails point at them | Yes, with a 301 on your own domain ([old help center links](#old-help-center-links)) |

Also ask for a customer of your size who made the same move, and talk to them.

## 1. Know what you are moving

Write down, from your Freshdesk admin:

1. The number of tickets, including closed ones.
2. The number of agents, groups, tags and custom ticket fields.
3. The number of help center articles.
4. Roughly how much attachment storage you use.
5. Your renewal date. Plan to finish before it, with a margin.

## 2. Do not rely on the CSV export

Freshdesk's ticket export in the UI gives you **ticket fields only**, as CSV or Excel. It is useful for a spreadsheet. It is not a migration. Before you cancel, also take a full account export as a backup: [how to export tickets from Freshdesk](/migrate/freshdesk/export). To see what the Zendesk and Help Scout exports leave out too, read [helpdesk migration: what each export leaves out](/migrate).

| Data | Freshdesk UI export (CSV/Excel) | Freshdesk API | Colliedesk importer (**Shipped**) |
|---|---|---|---|
| Ticket fields (subject, status, priority, dates) | Yes | Yes | Yes |
| Full conversation: replies and private notes | No | Yes, extra calls per ticket | Yes |
| Attachments | Not included | Download URLs | Downloaded and checksummed (SHA-256) |
| Archived tickets (closed, inactive 120 days) | Excluded | Separate endpoint | Yes, where your plan allows the archive API |
| Tags and contacts | Tags as a field | Yes | Yes |
| Help center categories, folders and articles | No (the account export, in XML, holds solutions) | Solutions endpoints | Yes |
| Proof that nothing was lost | No | No | Reconcile report |
| Time entries | No | Yes | Yes, except on archived tickets; you [log new time](/docs/inbox#log-time) and export it per company |

## 3. Know the API traps

From Freshdesk's API documentation, read on ${PRICES_READ}:

- **30-day default.** Listing tickets returns only the last 30 days unless you pass \`updated_since\`.
- **30,000-ticket cap.** Up to 100 tickets per page and 300 pages per filter. Larger accounts must walk the list in date windows.
- **Archived tickets.** Closed tickets inactive for 120 days are archived and fetched one by one from a separate endpoint.
- **Conversations.** \`include=conversations\` embeds at most 10; fetch the rest from \`/api/v2/tickets/{id}/conversations\`.
- **Rate limits.** 100, 400 or 700 calls per minute on Growth, Pro and Enterprise, shared across your account; 50 per minute during a trial. Freshdesk is still moving accounts from per-hour to per-minute limits.

## 4. Run the import

The importer reads your Freshdesk account through its API with an API key from your Freshdesk profile. It moves tickets (archived ones too, where your Freshdesk plan allows the archive API), replies, private notes, attachments, tags, contacts, companies, time entries, canned responses and the help center into one Colliedesk workspace. The command and flags are in the [import guide](/docs/import-freshdesk).

## 5. Check the reconcile report

Every import ends with a reconcile report: counts for each kind of record in Freshdesk and in Colliedesk, and a checksum for every attachment. **A partial import is a failed import.** If one number does not match, the import has failed and you keep using Freshdesk.

## 6. Switch over

During the trial, **Reports → In your history** uses your imported tickets to estimate how many hours a month Colliedesk takes off your team. It writes out the sum, and [every count opens the tickets behind it](/docs/results#in-your-history). Once you choose a plan, the same page lists what is left to do before you cancel Freshdesk.

Follow the cutover and after steps in the [Freshdesk migration checklist](#freshdesk-migration-checklist).

Does an AI agent work your queue through a Freshdesk MCP server? See [which Colliedesk tool does each action](/docs/freshdesk-mcp-map).

## Sources

- Ticket export: [support.freshdesk.com article 225158](https://support.freshdesk.com/support/solutions/articles/225158)
- API: [developers.freshdesk.com/api](https://developers.freshdesk.com/api/)
- Rate limits: [support.freshdesk.com article 225439](https://support.freshdesk.com/support/solutions/articles/225439-what-are-the-rate-limits-for-the-api-calls-to-freshdesk-)
- Inline images after account closure (third-party report): [meticulosity.com](https://www.meticulosity.com/freshdesk-to-hubspot-migration)
- Account export holds tickets, solutions, forums and customers in XML: [support.freshdesk.com article 226393](https://support.freshdesk.com/support/solutions/articles/226393-how-do-i-export-the-data-in-my-account-)
- Migration prices, all read 22 December 2026: [clonepartner.com/pricing](https://clonepartner.com/pricing), [help-desk-migration.com/pricing](https://help-desk-migration.com/pricing/), [smartinstinct.com/migrations](https://smartinstinct.com/migrations)
- What the Colliedesk importer moves, its limits and old links: [import guide](/docs/import-freshdesk)`;

const page: Page = {
  jsonLd: [],
  name: 'Migrate from Freshdesk',
  path: '/migrate/freshdesk',
  section: 'Migrate',
  title: 'Migrate from Freshdesk: tickets and articles, counted',
  description:
    'Leave Freshdesk with your tickets, replies, attachments and help center articles: what moves, what does not, a checklist and the reconcile count.',
  summary: 'Freshdesk exit: what moves (tickets, help center articles) and what does not, what it costs, minimal downtime, what to ask a migration service, a before/during/cutover/after checklist, CSV vs API vs Colliedesk importer, reconcile report',
  eyebrow: 'Migrate · Freshdesk',
  h1: 'Bring your Freshdesk tickets and help center articles. Then count both sides.',
  lede: 'The Colliedesk importer copies your tickets with their replies, notes and attachments, and your help center categories, folders and articles. Close Freshdesk only when the reconcile report shows the same count on both sides.',
  cta: true,
  ctaFounding: { href: '/migrate/freshdesk/done-for-you', label: 'Free migration with Founding' },
  updated: '2026-12-26',
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
