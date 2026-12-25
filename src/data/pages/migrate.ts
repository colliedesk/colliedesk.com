// /migrate: the hub of the export and migration pages. Every cell of its table repeats a claim the
// export page it links to already makes, with the same source; add a helpdesk here only after its
// export page exists.
import { TRIAL_HREF } from '../../lib/site';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';

const faq: Faq[] = [
  {
    q: 'What does a helpdesk CSV export leave out?',
    a: 'The replies. Freshdesk says its ticket list export does not give you the entire conversation or archived tickets. Zendesk\'s CSV export has no ticket comments or descriptions. Help Scout\'s Reports export leaves out the conversation thread contents.',
  },
  {
    q: 'Can I export my helpdesk on a free plan?',
    a: 'Not the replies through the API. Freshdesk\'s rate-limit table gives the Free plan 0 API calls a minute, and Help Scout\'s Free plan does not include access to the API. Zendesk says customers on all its plans can use the REST API to export data.',
  },
  {
    q: 'Which helpdesks can Colliedesk import?',
    a: 'Freshdesk, in the app or with a command, and Help Scout, with a command whose documented steps run on your own Colliedesk server. Each import ends with a reconcile report. A Zendesk importer is on the [roadmap](/roadmap) under Later, so for now export your Zendesk data and keep it as a backup.',
  },
  {
    q: 'When should I cancel my old helpdesk?',
    a: 'After the counts in your export match the counts in the old helpdesk. Start early: Freshdesk says its account export can take up to 10 business days, and it deletes the account and its data 14 days after the subscription ends.',
  },
];

const body = `Each row below links to the export page that shows the steps and cites the vendor's docs. Colliedesk imports Freshdesk and Help Scout today; a Zendesk importer is not built yet.

| Helpdesk | What the CSV export leaves out | The free route that gets the rest | Plans that can run it | Colliedesk imports it |
|---|---|---|---|---|
| Freshdesk | Replies, notes and archived tickets | [107-line API script](/migrate/freshdesk/export#3-api-script-every-ticket-reply-and-file-with-counts): every ticket, reply, note and attachment, archived tickets where your plan allows the archive API, with counts to check | Growth, Pro and Enterprise, and the older Blossom, Garden, Estate and Forest. Free gets 0 API calls a minute | **Yes**, in the app or with a command, with a reconcile report |
| Zendesk | Comments, ticket descriptions and deleted tickets | [41-line OAuth script](/migrate/zendesk/export#3-export-tickets-with-comments-through-the-api): every comment, user and organization | Every plan, Team included, run by an admin | **Not yet**: on the roadmap under Later |
| Help Scout | The text of every thread, and still open conversations | [44-line script](/migrate/help-scout/export#2-inbox-api-every-thread-as-a-csv): every thread of one inbox as \`threads.csv\`, closed conversations included | Standard, Plus and Pro. Not Free | **Yes**, with a command on your own server, with a reconcile report |

None of the three scripts has been run against a live account. Each export page lists the counts to check before you cancel.

## Freshdesk

The ticket list export gives ticket fields as CSV or Excel. Freshdesk says it does not give you the entire conversation or archived tickets. The account export (XML) does, but only the Account Administrator can run it, and it can take up to 10 business days. The API script on the [Freshdesk export page](/migrate/freshdesk/export) reads every ticket, every page of its replies and notes, the attachments, and archived tickets by id where your plan allows the archive API. It does not export customers. API calls depend on the plan: 100 a minute on Growth, 400 on Pro, 700 on Enterprise and 0 on Free, in the per-minute limits Freshdesk is rolling out to accounts in batches. The older plans have their own limits: 100 a minute on Blossom, 200 on Garden, 400 on Estate and 700 on Forest.

Colliedesk imports Freshdesk in the app under **Settings > Data > Import from Freshdesk**, or with the \`collie import freshdesk\` command. It copies archived tickets where your Freshdesk plan allows the archive API. The [import guide](/docs/import-freshdesk) has the steps, and [Migrate from Freshdesk](/migrate/freshdesk) has the full exit plan.

## Zendesk

The CSV export has no ticket comments, no ticket descriptions and no deleted tickets. The JSON and XML exports keep the comments, except JSON leaves them out of a ticket over 1 MB and XML stops at about 200,000 tickets. Both are off until the account owner asks Zendesk Support to turn them on, and they are not on Team plans. Zendesk stopped new API tokens on 27 October 2026, so the script on the [Zendesk export page](/migrate/zendesk/export) gets an OAuth token and reads the Incremental Export API, at 10 requests a minute. Zendesk is closing the incremental APIs to third-party apps from 2 December 2026, and keeps them open for internal integrations, such as a script your own admin runs.

Colliedesk has no Zendesk importer yet. It is on the [roadmap](/roadmap) under Later. Export your Zendesk data now and keep it: a backup you did not take before you cancel cannot be taken after.

## Help Scout

The Reports export (CSV or XLSX) has conversation fields and reporting data, without the thread contents. Help Scout says exporting through the API is currently the only means of getting the rest of your data out. The script on the [Help Scout export page](/migrate/help-scout/export) writes the text of every thread of one inbox to \`threads.csv\`, and gives the steps and limits for opening it in Google Sheets, Excel or Looker Studio. It does not download attachments. The API allows 200 calls a minute on Standard, 400 on Plus and 800 on Pro.

Colliedesk imports one Help Scout inbox per run with the \`collie import helpscout\` command, which copies replies, notes, attachments, tags and customers. The steps in [Import from Help Scout](/docs/import-helpscout) run it on your own Colliedesk server. Its docs say the mappings have not yet been checked against a live Help Scout account.

## Moving to Colliedesk

[Start the free trial](${TRIAL_HREF}): 14 days, no card. On Colliedesk Cloud, the first Freshdesk import extends the trial to 30 days. Leaving Freshdesk and would rather not run the import yourself? Read how the [done-for-you Freshdesk migration](/migrate/freshdesk/done-for-you) works. Still choosing a helpdesk? See [what 12 helpdesks cost at 5 agents, next to Colliedesk](/compare).

## Sources

All read 2 December 2026.

- Freshdesk ticket list export: [support.freshdesk.com article 225158](https://support.freshdesk.com/support/solutions/articles/225158)
- Freshdesk account export, Account Administrator: [support.freshdesk.com article 225487](https://support.freshdesk.com/support/solutions/articles/225487-how-do-i-export-my-helpdesk-data-)
- Freshdesk account export as XML: [support.freshdesk.com article 226393](https://support.freshdesk.com/support/solutions/articles/226393-how-do-i-export-the-data-in-my-account-)
- Freshdesk export time and deletion after cancelling: [support.freshdesk.com article 225486](https://support.freshdesk.com/support/solutions/articles/225486-how-do-i-delete-or-cancel-my-account-)
- Freshdesk API calls per plan: [support.freshdesk.com article 225439](https://support.freshdesk.com/support/solutions/articles/225439-what-are-the-rate-limits-for-the-api-calls-to-freshdesk-), read 16 December 2026
- Freshdesk API calls on the older Blossom, Garden, Estate and Forest plans: [developers.freshdesk.com/api](https://developers.freshdesk.com/api/), Rate Limit, read 16 December 2026
- Zendesk data export, formats and plans: [support.zendesk.com article 4408886165402](https://support.zendesk.com/hc/en-us/articles/4408886165402-Exporting-ticket-user-or-organization-data-from-your-account)
- Zendesk API tokens: [support.zendesk.com article 10840968198042](https://support.zendesk.com/hc/en-us/articles/10840968198042-Announcing-the-removal-of-API-tokens-as-an-authentication-method-for-API-requests)
- Zendesk incremental exports, allowed for admins: [developer.zendesk.com incremental exports](https://developer.zendesk.com/api-reference/ticketing/ticket-management/incremental_exports/)
- Zendesk incremental export rate limit: [developer.zendesk.com rate limits](https://developer.zendesk.com/api-reference/introduction/rate-limits/)
- Zendesk incremental APIs and third-party apps: [support.zendesk.com article 11275429993498](https://support.zendesk.com/hc/en-us/articles/11275429993498-Announcing-end-of-availability-of-Incremental-APIs-for-third-party-developers)
- Help Scout Reports export: [docs.helpscout.com article 849](https://docs.helpscout.com/article/849-export-reporting-data)
- Help Scout export options: [docs.helpscout.com article 466](https://docs.helpscout.com/article/466-data-export-options)
- Help Scout API access per plan: [docs.helpscout.com article 1140](https://docs.helpscout.com/article/1140-mailbox-api)`;

const page: Page = {
  jsonLd: [],
  name: 'Helpdesk migration: what each export leaves out',
  path: '/migrate',
  updated: '2026-12-23',
  section: 'Migrate',
  title: 'Helpdesk migration: the replies 3 CSV exports leave out',
  description:
    'Freshdesk, Zendesk and Help Scout CSV exports drop the replies. The free script that gets them for each, the plans it runs on, and what Colliedesk imports.',
  summary: 'Helpdesk migration hub: what the Freshdesk, Zendesk and Help Scout CSV exports leave out, the free API script for each, the plans that can run it, and which ones Colliedesk imports today',
  eyebrow: 'Migrate',
  h1: 'Freshdesk, Zendesk and Help Scout CSV exports leave out the replies. Here is the free route out of each.',
  lede: 'None of the three CSV exports has the replies. A free API script gets them out of each, except on the Free plans of Freshdesk and Help Scout.',
  cta: true,
  ctaCall: { href: '/migrate/freshdesk/done-for-you', label: 'We move Freshdesk, with a reconcile report' },
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
