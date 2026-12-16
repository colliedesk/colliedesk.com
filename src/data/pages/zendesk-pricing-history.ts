// Every Zendesk price below was read on zendesk.com, on a Wayback Machine copy of its pricing page, or in
// Zendesk's own 2023 announcement, on READ. Each archive link was opened as text and shows the price it backs.
// Monthly prices are the "Monthly subscription" row of the plan table on the same page.
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { FOUNDING_ACTION } from '../../lib/cloud-price';

const READ = '16 December 2026';

const SRC = {
  pricing: 'https://www.zendesk.com/pricing/',
  allowance:
    'https://support.zendesk.com/hc/en-us/articles/10479587390106-Managing-resolution-allowances',
  update2023:
    'https://support.zendesk.com/hc/en-us/articles/5555300573850-Zendesk-s-2023-Pricing-Update-What-You-Need-To-Know',
  export:
    'https://support.zendesk.com/hc/en-us/articles/4408886165402-Exporting-ticket-user-or-organization-data-from-your-account',
  feb2021: 'https://web.archive.org/web/20210201082702/https://www.zendesk.com/pricing/',
  jun2023: 'https://web.archive.org/web/20230627200719/https://www.zendesk.com/pricing/',
  jul2023: 'https://web.archive.org/web/20230714073355/https://www.zendesk.com/pricing/',
  nov2024: 'https://web.archive.org/web/20241113183010/https://www.zendesk.com/pricing/',
  mar2025: 'https://web.archive.org/web/20250302083436/https://www.zendesk.com/pricing/',
  apr2025: 'https://web.archive.org/web/20250401075146/https://www.zendesk.com/pricing/',
  aug2025: 'https://web.archive.org/web/20250803213816/https://www.zendesk.com/pricing/',
  may2026: 'https://web.archive.org/web/20260509000033/https://www.zendesk.com/pricing/',
  jun2026: 'https://web.archive.org/web/20260602210922/https://www.zendesk.com/pricing/',
  jul2026: 'https://web.archive.org/web/20260701052122/https://www.zendesk.com/pricing/',
} as const;

const faq: Faq[] = [
  {
    q: 'How much is Zendesk per agent?',
    a: `On ${READ} the [pricing page](${SRC.pricing}) lists Support Team at $19, Suite Team at $55 and Suite Professional at $115 per agent a month, paid yearly. Paid monthly they are $25, $69 and $149. Suite Enterprise + Copilot shows no price; you contact Zendesk for it.`,
  },
  {
    q: 'Did Zendesk raise prices in 2026?',
    a: `Not the plan prices, in the copies we read. Suite Team $55 and Suite Professional $115 per agent a month billed annually are the same in [August 2025](${SRC.aug2025}), in [May 2026](${SRC.may2026}) and on the [live page](${SRC.pricing}) on ${READ}, and Support plans start at $19 in all three. The copies from September 2025 to April 2026 show no plan price as text, so we cannot rule out a change and a reversal in those months. What changed in 2026: Suite Enterprise showed $169 in May, and by [June 2026](${SRC.jun2026}) it became Suite Enterprise + Copilot with no public price. The Contact Center add-on went from $50 to $83 per agent a month paid yearly between [2 June](${SRC.jun2026}) and [1 July 2026](${SRC.jul2026}). The last public list price rise for the plans, in the copies we read, was on 12 July 2023 ([Zendesk announcement](${SRC.update2023})).`,
  },
  {
    q: 'Is there a free Zendesk plan?',
    a: `The [pricing page](${SRC.pricing}) read on ${READ} lists no free plan. It offers a 14-day free trial of Suite Professional, with Copilot included in the trial. Early-stage startups can apply for a 6-month trial of the Zendesk Suite for up to 50 agents.`,
  },
  {
    q: 'What do Zendesk Automated Resolutions cost?',
    a: `Zendesk bills its AI agents per automated resolution: a customer request the AI agent solved with no handoff to a person. Each plan includes some: 5 a month per agent on Support Team and Suite Team, 10 on Suite Professional, up to 10,000 a year. Past that, a resolution costs $1.50 if you commit to a volume, or $2.00 pay-as-you-go ([pricing page](${SRC.pricing}), read ${READ}). Some accounts get a dollar allowance instead of a count: $2 per agent seat a month on Suite Team and Support plans, $5 on Suite Professional, $10 on Suite Enterprise, up to $5,000 a year ([Zendesk help center](${SRC.allowance})).`,
  },
  {
    q: 'When did Zendesk last raise its plan prices?',
    a: `On 12 July 2023, the last public list price rise for the plans in the copies we read. New buyers paid the new prices from that day. Existing customers moved to them at their next renewal on or after that date ([Zendesk announcement](${SRC.update2023})). The announcement adds that adjustments at renewal will continue over time. Suite Team went from $49 to $55 per agent a month billed annually, and Suite Professional from $99 to $115 ([before](${SRC.jun2023}), [after](${SRC.jul2023})).`,
  },
];

const body = `## Every Suite plan price change in archived copies since 2021

Price per agent per month, billed annually, except the 2023 Advanced AI price, which those copies give with no billing term. Each row is read from an archived copy of the Zendesk pricing page on the Wayback Machine, from Zendesk's own announcement, or from the live page on ${READ}.

| Snapshot | Support plans | Suite Team | Suite Growth | Suite Professional | Suite Enterprise | AI add-on | Source |
|---|---|---|---|---|---|---|---|
| 1 February 2021 | From $19 | $49 | $79 | $99 | $150 | | [archive](${SRC.feb2021}) |
| 27 June 2023 | From $19 | $49 | $79 | $99 | $150 | Advanced AI $50, Suite Professional and up | [archive](${SRC.jun2023}) |
| 12 July 2023 | Support Team $19 | **$55** | **$89** | **$115** | **$169** | | [Zendesk announcement](${SRC.update2023}) |
| 14 July 2023 | From $19 | $55 | $89 | $115 | $169 | Advanced AI $50 | [archive](${SRC.jul2023}) |
| 13 November 2024 | From $19 | $55 | $89 | $115 | $169 | Advanced AI $50; extra AI resolutions $1.50 or $2 each | [archive](${SRC.nov2024}) |
| 2 March 2025 | From $19 | $55 | $89 | $115 | $169 | Advanced AI $50 | [archive](${SRC.mar2025}) |
| 1 April 2025 | From $19 | $55 | $89 | $115 | $169 | Renamed Copilot, $50 | [archive](${SRC.apr2025}) |
| 3 August 2025 | From $19 | $55 | $89 | $115 | $169 | Copilot $50 | [archive](${SRC.aug2025}) |
| 9 May 2026 | Support Team $19 | $55 | Not on the plan cards | $115 | $169 | Copilot $50; Suite + Copilot bundles $155 and $209 | [archive](${SRC.may2026}) |
| 2 June 2026 | Support Team $19 | $55 | Not on the plan cards | $115 | Now Suite Enterprise + Copilot, no price shown | Copilot $50 | [archive](${SRC.jun2026}) |
| ${READ} (live) | Support Team $19 | $55 | Not on the plan cards | $115 | Suite Enterprise + Copilot, contact Zendesk | Copilot $50, Suite Professional and up | [zendesk.com](${SRC.pricing}) |

An empty AI cell means we did not see an AI add-on price in that copy. Up to the August 2025 copy, the page gave Support plans only as "Starting at $19/month".

## How long each price held

Price per agent per month, billed annually, except Advanced AI in 2023, which those copies give with no billing term. "First seen" and "last seen" are the copies we read; the price may have started earlier or lasted longer between copies.

| Plan and price | First seen | Last seen | Sources |
|---|---|---|---|
| Support plans from $19 | 1 February 2021 | ${READ} (live) | [first](${SRC.feb2021}), [live](${SRC.pricing}) |
| Suite Team $49 | 1 February 2021 | 27 June 2023 | [first](${SRC.feb2021}), [last](${SRC.jun2023}) |
| Suite Team $55 | 12 July 2023 | ${READ} (live) | [announcement](${SRC.update2023}), [live](${SRC.pricing}) |
| Suite Growth $79 | 1 February 2021 | 27 June 2023 | [first](${SRC.feb2021}), [last](${SRC.jun2023}) |
| Suite Growth $89 | 12 July 2023 | 3 August 2025 | [announcement](${SRC.update2023}), [last](${SRC.aug2025}) |
| Suite Professional $99 | 1 February 2021 | 27 June 2023 | [first](${SRC.feb2021}), [last](${SRC.jun2023}) |
| Suite Professional $115 | 12 July 2023 | ${READ} (live) | [announcement](${SRC.update2023}), [live](${SRC.pricing}) |
| Suite Enterprise $150 | 1 February 2021 | 27 June 2023 | [first](${SRC.feb2021}), [last](${SRC.jun2023}) |
| Suite Enterprise $169 | 12 July 2023 | 9 May 2026 | [announcement](${SRC.update2023}), [last](${SRC.may2026}) |
| Advanced AI, then Copilot, $50 | 27 June 2023 | ${READ} (live) | [first](${SRC.jun2023}), [live](${SRC.pricing}) |

The 12 July 2023 boundary is the date in Zendesk's announcement. Since 2 June 2026 Suite Enterprise + Copilot has no price on the page ([archive](${SRC.jun2026})).

## What changed

- **One public list price rise for the plans in the copies we read, on 12 July 2023.** Zendesk raised Suite Team from $49 to $55, Suite Growth from $79 to $89, Suite Professional from $99 to $115 and Suite Enterprise from $150 to $169 per agent a month billed annually ([Zendesk announcement](${SRC.update2023}), [before](${SRC.jun2023}), [after](${SRC.jul2023})). By our arithmetic that is 12% on Suite Team and 16% on Suite Professional.
- **The 2023 update also covered other plans and add-ons.** Zendesk's [2023 pricing update](${SRC.update2023}) lists Suite Enterprise Plus at $249 per agent a month billed annually, with no monthly price. It lists Support Essential at $6 annually or $11 monthly, Support Team at $19 or $25, Support Professional at $55 or $69, and Support Enterprise at $115 or $149, per agent a month. It also raised the annual USD price of Chat, Talk, Explore, Guide, Gather, Sunshine, Sell and other add-ons (Sandbox, Data Locality, High Volume API and Collaboration among them) by 20%.
- **Monthly billing went up too.** Billed monthly, the four Suite plans were $59, $99, $125 and $199 per agent in [June 2023](${SRC.jun2023}). From [July 2023](${SRC.jul2023}) they were $69, $115, $149 and $219.
- **Existing customers paid it at renewal.** The new prices applied to new purchases from 12 July 2023, and to existing accounts at their next renewal on or after that date ([Zendesk announcement](${SRC.update2023})). An annual customer who renewed on 20 May 2023 kept the old price until 20 May 2024, in Zendesk's own example.
- **AI became a per-agent add-on.** Advanced AI was $50 per agent a month, on Suite Professional and up, by [27 June 2023](${SRC.jun2023}); that copy states no billing term for it, and the 2024 copies say billed annually. Between [2 March 2025](${SRC.mar2025}) and [1 April 2025](${SRC.apr2025}) it was renamed Copilot, still $50 per agent a month billed annually. In [May 2026](${SRC.may2026}) the page also sold Suite + Copilot bundles: Professional at $155 and Enterprise at $209 per agent a month billed annually.
- **Extra AI resolutions got a price.** The [13 November 2024](${SRC.nov2024}) copy is the first we read with a price for extra automated resolutions: $1.50 each committed, $2 pay-as-you-go.
- **Suite Growth left the plan cards.** The [3 August 2025](${SRC.aug2025}) copy is the last we read that lists Suite Growth, at $89 billed annually. By [9 May 2026](${SRC.may2026}) the cards were Support Team, Suite Team, Suite Professional and Suite Enterprise.
- **The top plan lost its public price.** Suite Enterprise showed $169 per agent a month billed annually on [9 May 2026](${SRC.may2026}). By [2 June 2026](${SRC.jun2026}) it was Suite Enterprise + Copilot, with no price on the page ([archive](${SRC.jun2026})). On ${READ} the card says "Contact us" ([pricing page](${SRC.pricing})).
- **One add-on rose in 2026, in the copies we read.** The Contact Center add-on was $50 per agent a month paid yearly on [2 June 2026](${SRC.jun2026}), and $83 on [1 July 2026](${SRC.jul2026}).

## Plans today

Read on the [Zendesk pricing page](${SRC.pricing}) on ${READ}. Prices are per agent per month. The page labels yearly billing "20% off annual".

| Plan | Paid yearly | Paid monthly | AI resolutions included | What the plan adds |
|---|---|---|---|---|
| Support Team | $19 | $25 | 5 a month per agent | Email and ticketing, ticket routing, prebuilt dashboards, pre-written responses, automations and triggers |
| Suite Team | $55 | $69 | 5 a month per agent | Support Team, plus AI agents, a knowledge base, Action Builder, omnichannel routing, messaging and live chat, and telephony |
| Suite Professional | $115 | $149 | 10 a month per agent | Suite Team, plus Admin Copilot, App Builder, AI writing tools, quick reports, skills-based routing and an IVR phone tree |
| Suite Enterprise + Copilot | No price shown | No price shown | Not listed | Suite Professional, plus intelligent triage, auto assist, approval workflows, a sandbox and custom agent roles |

Included resolutions are capped at 10,000 a year. On Support Team, AI agents for messaging need messaging on the account.

## AI add-ons and what they cost

Read on the [Zendesk pricing page](${SRC.pricing}) on ${READ}.

| Add-on | Price | Plans |
|---|---|---|
| Copilot | $50 per agent a month, paid yearly | Suite Professional and up |
| Automated resolutions, committed volume | $1.50 each, past the included ones | Support Team, Suite Team, Suite Professional |
| Automated resolutions, pay-as-you-go | $2.00 each, past the included ones | Support Team, Suite Team, Suite Professional |
| Workforce Engagement Bundle | $50 per agent a month, paid yearly | Featured add-on |
| Contact Center | $83 per agent a month, paid yearly | Featured add-on |

The page shows no monthly price for Copilot, so the totals below use yearly billing for it. An automated resolution is a customer request the AI agent solved with no handoff to a person. Zendesk also states that App Builder, Action Builder and Voice are billed by use past each plan's allowance.

**Your account may count AI another way.** Zendesk's help center describes a second model: a dollar allowance per agent seat each month, used to pay for resolutions ([resolution allowances](${SRC.allowance}), read ${READ}). It is $2 on Suite Team and on every Support plan, $5 on Suite Growth and Suite Professional, and $10 on Suite Enterprise, up to $5,000 a year. Overage is allowed by default and billed monthly. Ask Zendesk which model your account uses before you budget.

## What 3, 5 and 10 agents pay, billed annually

| Plan | 3 agents | 5 agents | 10 agents |
|---|---|---|---|
| Support Team ($19) | $57 a month ($684 a year) | $95 a month ($1,140 a year) | $190 a month ($2,280 a year) |
| Suite Team ($55) | $165 a month ($1,980 a year) | $275 a month ($3,300 a year) | $550 a month ($6,600 a year) |
| Suite Professional ($115) | $345 a month ($4,140 a year) | $575 a month ($6,900 a year) | $1,150 a month ($13,800 a year) |
| Suite Professional + Copilot ($115 + $50) | $495 a month ($5,940 a year) | $825 a month ($9,900 a year) | $1,650 a month ($19,800 a year) |

How we computed it: each cell is the per-agent price times the number of agents. The yearly figure is 12 times the monthly one. Prices come from the [Zendesk pricing page](${SRC.pricing}) read on ${READ}. Tax, usage billing and resolutions past the included ones are left out.

**Billed monthly, 5 agents pay more.** At $25, $69 and $149 per agent, 5 agents pay $125, $345 and $745 a month on Support Team, Suite Team and Suite Professional.

**AI resolutions past the allowance.** By the pricing page's count, 5 agents on Suite Team get 5 × 5 = 25 resolutions a month. If the AI agent resolves 125 requests in a month, the other 100 cost 100 × $1.50 = $150 committed, or 100 × $2.00 = $200 pay-as-you-go.

**The same team in June 2023.** 5 agents on Suite Professional paid 5 × $99 = $495 a month billed annually ([archive](${SRC.jun2023})). Today it is 5 × $115 = $575 ([pricing page](${SRC.pricing})).

## Hidden costs

Each line is stated on the [pricing page](${SRC.pricing}) read on ${READ}, unless it says "our reading".

- **AI costs twice.** Copilot is a per-agent add-on, and AI agents bill per resolution past the included ones.
- **Copilot needs Suite Professional.** Our reading: a Suite Team account moves up to Suite Professional before it can add Copilot.
- **The top plan has no public price.** Suite Enterprise + Copilot goes through Zendesk sales.
- **Usage billing.** App Builder, Action Builder and Voice are billed by use past each plan's allowance.
- **Plan changes may wait for renewal.** Zendesk states a plan change may apply at once or at renewal, depending on your subscription terms.
- **Payment.** Zendesk takes direct debit, credit or debit cards and PayPal, in USD, EUR, GBP or BRL.

## If the price is why you are leaving

Leaving is the hard part, so take your data out before you cancel. Zendesk's data export is off until the account owner asks Zendesk Support to turn it on, and it is not on Team plans. The CSV export has no ticket comments ([Zendesk export guide](${SRC.export})). [Export every Zendesk comment with the 41-line script](/migrate/zendesk/export), which uses the API on any plan.

Then compare where to go. [Zendesk alternatives for small teams](/zendesk-alternative) lists 9 options and what each Zendesk import brings over. [Colliedesk vs Zendesk](/vs/zendesk) compares the two products feature by feature. Colliedesk has no Zendesk importer yet, so with it you start fresh after the export. You can export a Colliedesk workspace as a ZIP at any time.

Pricing history for another helpdesk: [Freshdesk pricing history](/freshdesk-pricing-history).

## Method

We read the Wayback Machine copies of zendesk.com/pricing from February 2021 to December 2026, one a month, and more often around June and July 2023. Each table row links the copy it comes from. The live page was read on ${READ}. Prices are list prices in USD before tax.

## Sources

- Zendesk: [pricing](${SRC.pricing}), [2023 pricing update](${SRC.update2023}), [data export](${SRC.export}).
- Wayback Machine copies of the Zendesk pricing page: [February 2021](${SRC.feb2021}), [June 2023](${SRC.jun2023}), [July 2023](${SRC.jul2023}), [November 2024](${SRC.nov2024}), [March 2025](${SRC.mar2025}), [April 2025](${SRC.apr2025}), [August 2025](${SRC.aug2025}), [May 2026](${SRC.may2026}), [June 2026](${SRC.jun2026}), [July 2026](${SRC.jul2026}).`;

const page: Page = {
  jsonLd: [],
  name: 'Zendesk pricing',
  path: '/zendesk-pricing-history',
  updated: '2026-12-16',
  section: 'Compare',
  title: 'Zendesk pricing history: $19–$115/agent/mo, billed yearly',
  description:
    'Zendesk costs $19 to $115 per agent a month paid yearly in December 2026. Each Suite plan price change in archived copies since 2021, with a link to each copy.',
  summary:
    'Zendesk pricing on 16 December 2026: $19 to $115 per agent paid yearly ($25 to $149 monthly), Copilot and AI resolution prices, the bill for 3, 5 and 10 agents, and each Suite plan price change in archived copies since 2021',
  eyebrow: 'Compare · Zendesk pricing',
  h1: 'Zendesk pricing: $19 to $115 per agent a month billed yearly, and Suite price changes in archived copies',
  lede: `On ${READ} the [Zendesk pricing page](${SRC.pricing}) lists Support Team at $19, Suite Team at $55 and Suite Professional at $115 per agent a month, paid yearly. In the copies we read, the last plan price rise came on [12 July 2023](${SRC.update2023}), when Suite Team went from $49 to $55 and Suite Professional from $99 to $115.`,
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  ctaCall: { href: '/migrate/zendesk/export', label: 'Export Zendesk first: 41-line script' },
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];
export default page;
