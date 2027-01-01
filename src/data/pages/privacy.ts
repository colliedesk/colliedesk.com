import { techArticle } from '../../lib/schema';
import type { Page } from '../../lib/page';
import { CONTACT_EMAIL } from '../../lib/site';

// /terms reads LEGAL_UPDATED; privacy has its own date.
export const LEGAL_UPDATED = '2026-11-06';
export const PRIVACY_UPDATED = '2026-12-25';
export { CONTACT_EMAIL };

const body = `## The short version

- Your tickets, replies, notes, contacts and attachments belong to you. We store them to run your helpdesk and for nothing else.
- We do not sell personal data, show ads, or train AI models on your content or on data from Google or Microsoft.
- Colliedesk Cloud runs on servers in Germany. Backups are encrypted and also stay in Germany.
- You can export your whole workspace as a ZIP file at any time, even after your trial ends.
- A locked workspace is deleted 12 months after it locks. We email the admins 30 days before.
- To stop repeated free trials, we keep a one-way, keyed fingerprint of your email address. We cannot turn it back into your address.
- If you start a Colliedesk Cloud trial after clicking one of our ads on Facebook or Instagram, we tell Meta that the click led to a trial, and later to a paid plan. Never your email, name or company (see "Sign-ups from our ads").
- This website sets analytics and advertising cookies (Google Analytics, PostHog and the Meta pixel) and loads Apollo. In the EU, the EEA, the UK, Switzerland and Quebec it does so only if you accept them in the cookie banner. Elsewhere it does so unless you opt out with **Your privacy choices** or your browser sends Global Privacy Control. Without them it counts visits without cookies.
- If you self-host Colliedesk, your tickets and contacts never reach us. A self-hosted server sends an anonymous daily usage report and screen and button counts unless you turn them off with \`DISABLE_TELEMETRY=true\` or \`DO_NOT_TRACK=1\` (see "What this policy covers").

The rest of this page says the same thing in more detail.

## Who we are

Colliedesk is made by **HC Labs Co., Ltd.** (CÔNG TY TNHH HC LABS), Hanoi, Vietnam, enterprise code 0111487156. In this policy, "we" means HC Labs.

- For your **account, billing and this website**, we decide how the data is used (we are the controller).
- For the **content of your workspace** (customer emails, replies, notes, contacts, attachments), your company decides. We process it only on your instructions, to run the service (we are the processor).

## What this policy covers

- Colliedesk Cloud at \`app.colliedesk.com\`.
- This website, \`colliedesk.com\`.

It does **not** cover a Colliedesk server that you run yourself. A self-hosted server sends us nothing except, if you leave it on, one anonymous usage report a day (a random install id, the version and counts: workspaces, active agents, replies sent) and which screens and buttons its agents use in the web app, with every piece of text masked. Never names, email addresses or message content. Turn both off with \`DISABLE_TELEMETRY=true\` or \`DO_NOT_TRACK=1\`.

## What we collect and why

| Data | Why | Where it comes from |
|---|---|---|
| Your email address and name | To sign you in and to tell you about your account | You, or Google if you sign in with Google |
| Workspace content: customer emails, replies, notes, contacts, tags, attachments | To run your helpdesk | You, your teammates and your customers |
| Permission to send email from a Gmail account an admin connects, and that account's address | To send your team's replies from your own address | Google, when an admin connects Gmail |
| New emails in the inbox of that Gmail account, from the time it is connected, if the admin allows Colliedesk to read email | To turn your customers' emails into conversations your team answers | Google, when an admin connects Gmail and allows reading |
| Permission to send email from a Microsoft 365 or Outlook.com mailbox an admin connects, and that account's address | To send your team's replies from your own address | Microsoft, when an admin connects Microsoft 365 |
| Billing details: name, email, country, plan, invoices | To charge for Colliedesk Cloud | Polar, our payment provider. We never see your card number |
| A keyed fingerprint of your verified email address and of your IP address at sign-up | To allow one free trial per person and stop mass sign-ups | Your sign-up |
| Technical data: IP address, browser, request times, errors | To keep the service secure and to fix problems | Your browser |
| Usage counts: active agents, replies sent | To understand how Colliedesk is used, without names or content | The Colliedesk server |
| Your email address, if you subscribe to release notes | To send one email per release | You |
| Your work email, help center address and team size, if you ask for a free help center audit | To send you the audit. Only if you tick the monthly re-check box: to email you once a month the problems that are new in your help center, until you unsubscribe. We keep the time you asked, the page and the exact words of the box you ticked, as proof you asked | You |
| The Meta ad click ID (\`fbclid\`) in the link you followed, if you came from one of our ads | To tell Meta which ad led to a trial or a paid plan | The link of the ad you clicked |
| The name of the website that linked you to the sign-in page (for example \`claude.ai\`, never the page address), the campaign names in that link (\`utm_*\`), and the address of the first page of this website you opened in that tab (only its path, for example \`/vs/zendesk\`, never a query or what you typed) | To know which sites, posts and pages bring new trials | Your browser, kept in that tab for at most a day |

**About the sign-up fingerprint.** We store an HMAC (a one-way hash made with a secret key) of your verified email address and of your IP address. With it we can answer one question: "did this email already have a trial?" Nobody can read your email address from it. We keep it for as long as Colliedesk Cloud runs, because deleting it would allow a new trial.

## What we do not do

- We do not sell or rent personal data.
- We do not show ads, and we do not give your workspace content, email address, name or company to ad networks. The only thing an ad network learns from us is described in "Sign-ups from our ads".
- We do not use your workspace content, or data we get from Google or Microsoft, to train AI models.
- We do not read your conversations. We look at workspace content only when you ask us for help, or when we must to keep the service secure or to follow the law.

## Sign-ups from our ads

We advertise Colliedesk on Facebook and Instagram. When you click one of these ads, Meta adds a click ID (\`fbclid\`) to the link. This website carries the click ID, and the campaign names in the link (\`utm_*\`), to the sign-up link; it keeps them in that browser tab for the rest of your visit, at most a day, and sets no cookie for it. If you then start a Colliedesk Cloud trial, we keep that click ID with your sign-up, and our server tells Meta:

- that the click led to a trial, and later, if your team subscribes, to a paid plan with its price,
- the click ID and the time of the click,
- the IP address and browser name of the sign-up,
- if you accepted cookies on this website, the random browser ID the Meta pixel stored in the \`_fbp\` cookie, which your browser sends with the sign-up,
- a random ID of the workspace, so that the same sign-up is never counted twice.

We never send your email, name, company, workspace name or anything from your workspace. Meta uses this to measure which ads work and to show them to people like those who signed up. Nothing is sent if you did not come from one of our ads. If the cookies on this website are on, it also loads the Meta pixel (see "Cookies"); if they are off, it loads nothing from Meta and the report above goes only from our server, after a sign-up.

A self-hosted Colliedesk server never sends anything to Meta, and has no setting to turn it on.

## Google user data

Colliedesk's use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

When an admin connects Gmail, Colliedesk asks Google for permission to send email (\`gmail.send\`) and to see the account's address. Where Colliedesk offers it, Google's page also asks to read email (\`gmail.readonly\`); the admin can untick it, and Gmail then only sends. With read access, Colliedesk reads only the new messages that arrive in the inbox after the connection, and keeps each one as a conversation in your workspace, as it does with email forwarded to it. It never reads Sent, Drafts or Spam, never changes, labels or deletes anything in the mailbox, and does not import older mail.

We use this access only to send the replies your team writes and to bring your customers' emails into your helpdesk. The Google data we store is the token Google gives us, encrypted on our servers in Germany, the connected address, and the emails read from the inbox, which are workspace content (see "How long we keep data").

Colliedesk does not use, retain or transfer data obtained through Google Workspace APIs to develop, improve, or train generalized AI and/or ML models. We do not build databases for model training. Colliedesk's AI features are off until an admin turns one on. If an admin turns on a feature such as reply drafts or triage, it receives the conversations it works on, including emails read from a connected Gmail inbox, and sends them to the AI provider the admin chose, only to write the draft or suggestion your team sees. On Colliedesk Cloud that provider is Anthropic, which does not train its models on this data. The access to send email is never given to an AI feature. This follows the [Google Workspace API user data and developer policy](https://developers.google.com/workspace/workspace-api-user-data-developer-policy).

We do not sell or transfer data received from Google, or use it for advertising. People at Colliedesk do not read it except to keep the service secure, to follow the law, or when you ask us to.

## Microsoft user data

When an admin connects Microsoft 365 or an Outlook.com mailbox, Colliedesk asks Microsoft only for permission to send email (\`Mail.Send\`) and to read the account's address (\`User.Read\`, with \`openid\` and \`offline_access\` to keep the connection working). It cannot read the mailbox. We use this access only to send the replies your team writes. The only Microsoft data we store is the token Microsoft gives us to send mail, encrypted on our servers in Germany, the connected address and the account's Microsoft id.

We do not sell or transfer data received from Microsoft, use it for advertising, or use it to train AI models. Colliedesk's AI features, such as reply drafts and triage, never receive data obtained from Microsoft. People at Colliedesk do not read it except to keep the service secure, to follow the law, or when you ask us to.

You can remove Colliedesk's access at any time: for a work or school account at [My Apps](https://myapps.microsoft.com), for a personal account at [Microsoft account permissions](https://account.live.com/consent/Manage). Disconnecting Microsoft 365 in Colliedesk deletes the access from our servers; Microsoft does not let us revoke it for you, so remove it there too.

## Where your data is stored

Colliedesk Cloud runs on Hetzner servers in Falkenstein, Germany. Database and attachment backups are encrypted before they leave the server and are kept on other Hetzner servers in Germany.

Some of the providers below are outside the European Union (for example in the United States). When personal data goes to them, we rely on their standard contractual clauses or an equivalent legal safeguard.

## Who helps us run Colliedesk

| Provider | What they do | Location |
|---|---|---|
| Hetzner | Servers and encrypted backups | Germany |
| Clerk | Sign-in with an email code or Google | United States |
| Google | Sign-in, only if you choose "Continue with Google" | United States |
| Google | Sends your replies through the Gmail API, and reads new emails in the inbox when an admin allows it, only for workspaces that connect Gmail | United States |
| Microsoft | Sends your replies through Microsoft Graph from your own mailbox, only for workspaces that connect Microsoft 365 | United States |
| Polar | Payments, invoices and tax, as merchant of record | United States |
| Anthropic | Cloud AI provider (Claude models): receives, only when an admin turns on AI features (reply drafts, triage), what the feature needs: the ticket messages, the customer's name, matching published knowledge base articles and short excerpts of similar solved tickets (other customers' names and emails removed), up to 200 recently solved conversations, with customers' names, emails and numbers masked, when procedures are suggested from your history (an admin asks for it, or once after an import on Colliedesk's own AI), and, when an admin also connects one of your own systems for lookups, what that system answered about the customer. Private notes are never sent. This includes emails read from a connected Gmail inbox; it never receives Microsoft data and does not train on what it receives | United States |
| Resend | Sends the replies your team writes, and our service emails | United States |
| Cloudflare | DNS and network protection | Global |
| PostHog | Website statistics (with a cookie only after you accept cookies) and anonymous usage counts. It does not store your IP address | United States |
| Google | Google Analytics website statistics, only while the cookies are on (see "Cookies") | United States |
| Meta Platforms Ireland | Receives the report described in "Sign-ups from our ads", only for sign-ups that came from one of our Facebook or Instagram ads, and runs the Meta pixel on this website while the cookies are on (see "Cookies") | Ireland and United States |
| Apollo | Tells us which company a website visit came from, from its network address, only while the cookies are on (see "Cookies") | United States |
| GitHub | Hosts this website and the Colliedesk source code | United States |

We will list a new provider on this page before it receives personal data.

## Cookies

Where you are decides what happens before you choose. In the EU, the European Economic Area, the UK, Switzerland and Quebec, none of the cookies below is set and nothing from Google, Apollo or Meta loads until you click **Accept** in the cookie banner. Elsewhere, for example in the United States, in Canada outside Quebec and in Australia, Google Analytics, Apollo and the Meta pixel load when you arrive, and you can turn them off at any time with **Your privacy choices** at the bottom of every page. Under California law, letting the Meta pixel measure our ads counts as "sharing" personal information for advertising: **Your privacy choices** is how you opt out of it, and we treat a Global Privacy Control signal from your browser as the same opt-out. We tell where you are from your browser's time zone, without looking up your network address; when we cannot tell, we ask first.

Until you accept, or if you decline, this website counts visits with PostHog without cookies: nothing is stored in your browser and PostHog never builds a profile of you.

If you click **Accept** in the cookie banner, PostHog sets a \`ph_\` cookie so a later visit is recognised as yours, and the website loads Google Analytics, which sets the \`_ga\` cookies to tell visits apart. The \`ph_\` cookie lasts up to 1 year; the \`_ga\` cookies last up to 14 months. In the places where we ask first, Google Analytics is not loaded and sets nothing until you accept. It also loads Apollo, which tells us which company a visit came from (from the network address, not who you are) and keeps a random ID in local storage as \`apolloAnonId\`. Google Analytics, PostHog and Apollo are not used for advertising.

Google Analytics and Apollo load as described above; so does the Meta pixel. It tells Meta which pages you visited on this website, and on the Freshdesk switch page also when you read most of it or click a trial or switch-call link, so we can measure our Facebook and Instagram ads and show them to people who visited. It sends the name of the step only, never what you type. It sets the \`_fbp\` cookie (up to 90 days) and, if you came from one of our ads, the \`_fbc\` cookie with the ad click ID (up to 90 days). Meta may link these visits to your Facebook or Instagram account under its own privacy policy. Where we ask first, the Meta pixel is not loaded and sets nothing until you accept. Your choice is kept in your browser's local storage as \`colliedesk-consent\`, and PostHog keeps a copy of it in local storage too. You can change it at any time with **Your privacy choices** at the bottom of every page; declining deletes the Google Analytics, PostHog and Meta cookies and the Apollo ID.

After you accept, PostHog also records how you move through this website (clicks, scrolling and page changes) so we can see where a page is unclear. Every form field is masked, so nothing you type is recorded, and recordings are deleted after 30 days. If a page shows a JavaScript error, PostHog receives the error message and the page address, with or without cookies.

If you accepted cookies and then start a Colliedesk Cloud trial, the app reads the random ID in that PostHog cookie and adds it to our record of the new trial, so we can see which page led you to us. It is never sent with your email address or workspace name.

The Colliedesk app uses only the cookies and storage that sign-in needs (set by us and by Clerk). There are no advertising or tracking cookies.

The Colliedesk app reports to PostHog which screens agents open and which buttons they click, so we can see what is used and what is confusing. On Colliedesk Cloud it names the agent by email address and display name, and the workspace by its name, so we know which customer we are helping. Every piece of text on screen is masked, so no conversation, message, contact or form content is sent; addresses are sent without search terms, and nothing is recorded or stored in the browser for it. The Cloud also counts, per workspace, when a support address is saved, a reply is sent and a teammate is invited, and once a day sends the workspace name with counts for each workspace (plan, active agents, replies, open conversations, connected channels), never any message text. Near the end of a trial an admin may see one question about what is still missing; the answer is sent to us only if the admin types it and presses Send. A self-hosted Colliedesk sends the same screen and button counts, with random ids instead of names and addresses, unless its operator sets \`DISABLE_TELEMETRY=true\`; the per-workspace counts are sent by Colliedesk Cloud only.

When you use **Report a problem** in Colliedesk Cloud, we receive what you write, any screenshots you attach, your name, email address and role, your workspace's name and plan, and the diagnostics listed under "What will be sent" before you press Send: app version, browser, the page you were on, recent error messages, recent failed requests with their request ids, and the names of your last actions. It becomes a support conversation in our own Colliedesk. Nothing from your conversations or contacts is included. On a self-hosted server the same button opens a prefilled GitHub issue instead, and nothing is sent to us unless you submit it.

## How long we keep data

- **Active workspace:** as long as your subscription or trial runs.
- **Ended trial or subscription:** the workspace is locked. You can still sign in and export everything.
- **Locked for 12 months:** we delete the workspace with all its content and attachments. We email the admins 30 days before.
- **Gmail access:** until an admin disconnects Gmail or the workspace is deleted. Disconnecting deletes it from our servers and asks Google to revoke it, and reading the inbox stops at once. Emails already read from the inbox stay in the workspace like any customer email, until your team deletes them or the workspace is deleted. You can also remove it at any time in your Google Account, under [Third-party connections](https://myaccount.google.com/connections).
- **Microsoft 365 access:** until an admin disconnects it or the workspace is deleted. Disconnecting deletes it from our servers. Remove Colliedesk in your Microsoft account too, as described under [Microsoft user data](#microsoft-user-data).
- **Backups:** an encrypted copy can stay in backups for up to 30 days after a deletion, then it expires.
- **Sign-up fingerprints:** as long as Colliedesk Cloud runs (see above).
- **Billing records:** as long as tax and accounting law requires.

You can ask us to delete your workspace or account earlier. Email ${CONTACT_EMAIL} from an admin's address.

## Your rights

Wherever you live, you can ask us to:

- show you the personal data we hold about you,
- correct it,
- delete it,
- give you a copy in a portable format,
- stop using it for a purpose you object to.

A workspace admin can export the whole workspace (conversations, contacts, attachments) as a ZIP file from **Settings**, at any time. Customers of a company that uses Colliedesk should contact that company first: it controls their data, and we will help it answer.

If you are in the EU or the UK, you can also complain to your data protection authority.

## Security

- All traffic uses HTTPS.
- Colliedesk has no passwords. You sign in with a one-time code sent to your email, or with Google.
- Each workspace is isolated in the database with PostgreSQL row-level security. A query for one workspace cannot read another.
- Backups are encrypted, and the key is kept apart from the servers.

No system is perfectly secure. If we learn of a breach that affects your data, we will tell you without undue delay.

## Children

Colliedesk is a tool for businesses. It is not meant for anyone under 16, and we do not knowingly collect their data.

## Changes to this policy

When we change this policy, we update the date at the top of this page and note it in the [changelog](/changelog). If a change reduces your rights, we email workspace admins before it takes effect.

## Contact

Questions or requests: **${CONTACT_EMAIL}**. HC Labs Co., Ltd., Hanoi, Vietnam.

See also our [terms of service](/terms).`;

const page: Page = {
  jsonLd: [],
  name: 'Privacy policy',
  path: '/privacy',
  section: 'Product',
  title: 'Privacy policy | Colliedesk',
  description:
    'How Colliedesk Cloud and colliedesk.com handle personal data: what we collect, who helps run it, where it is stored (Germany), how long, your rights.',
  summary: 'What Colliedesk collects, why, who helps run it, where it is stored, how long it is kept, your rights',
  eyebrow: 'Legal',
  h1: 'Privacy policy',
  lede: `Plain English, no surprises. Last updated ${PRIVACY_UPDATED}.`,
  updated: PRIVACY_UPDATED,
  body,
};
page.jsonLd = [techArticle(page)];
export default page;
