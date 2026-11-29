import {
  AI_EXTRA, AI_RESOLUTION, agentsLabel, BUSINESS, BUSINESS_AGENTS, CLOUD_PLANS, CONTACT_EMAIL, dollars, FOUNDING_CHECKOUT, FOUNDING_HREF, GA_DOC, LADDER_LINE, PRICE, REPO,
  SMALL, SOLO, SWITCH_CALL_HREF, SWITCH_OFFER_BLOCK_MD, TEAM, TEAM_25, TEAM_25_AGENTS, TEAM_25_IMPORT, TEAM_25_WHO, TRIAL_HREF, STATUS_LINE,
} from '../../lib/site';
import { FOUNDING_SLOTS, foundingState } from '../../lib/founding';
import { faqPage, softwareApplication } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { EXPORT_FAQ, MCP_EVERY_PLAN_FAQ } from './direct-answers';

// Shared with the home FAQ.
export const PER_WORKSPACE_FAQ: Faq = {
  q: 'Why per workspace, not per agent?',
  a: 'Because a helpdesk should not cost more each time you hire. Per-agent pricing pushes teams to share logins or keep part-time helpers out of the inbox. With one price for the workspace, everyone who answers customers gets their own login. Our costs follow storage and AI usage, not the number of people who sign in, so that is what the plans limit: agents per plan, attachment storage, and a monthly AI allowance.',
};

const SWITCH_FAQ: Faq = {
  q: 'Do we have to leave Freshdesk in one day?',
  a: 'No. Keep answering customers in Freshdesk and import your Freshdesk history: the import only reads Freshdesk, and in the app the tickets of the last 90 days come first, so your team can start while older ones follow. Run the import again to catch up; it never copies an imported ticket twice. When your team is sure, for example before your Freshdesk renewal, forward your support mail to Colliedesk and run one last catch-up. Founding customers get the migration done for them and pay after their first real ticket. [How to switch gradually](/migrate/freshdesk#switch-gradually).',
};

// Business replaced the Unlimited plan; it is sold through a call, not a checkout.
const ABOVE_25_FAQ: Faq = {
  q: 'What happens above 25 agents?',
  a: `Team 25 covers up to 25 agents. Business covers ${BUSINESS_AGENTS} agents for ${dollars(BUSINESS.monthly)} a month or ${dollars(BUSINESS.yearly)} a year, with ${BUSINESS.storage} of attachments and the Freshdesk migration done for you. We sell it on a 30-minute call with the founder, not through a checkout: [talk to us](${SWITCH_CALL_HREF}). Above ${BUSINESS.agents} agents, ask us for a quote. Self-hosting has no agent limit.`,
};

const ladderFaq: Faq[] = [
  PER_WORKSPACE_FAQ,
  {
    q: 'Does Colliedesk charge per agent?',
    a: `No. You pay one flat price for the workspace: ${LADDER_LINE}. A year costs ten months. A workspace is one support team. Adding an agent does not change the price; you move up one plan only when you pass your plan's agent limit.`,
  },
  {
    q: 'Is there a free plan?',
    a: `No, not on Cloud: every Cloud workspace starts with a 14-day free trial, no card, the cheapest plan is Solo at ${dollars(SOLO.monthly)} a month, and self-hosting is free forever with every feature.`,
  },
  {
    q: 'How much storage is included?',
    a: `${CLOUD_PLANS.map((p) => `${p.name} ${p.storage}`).join(', ')} of attachments. Imported files count. We warn you at 80%. Customer email is always accepted, even over the cap, with its attachments; only your own uploads and new imports pause until you free space or move up. Need more storage? Email us at ${CONTACT_EMAIL}. We do not sell extra storage self-serve yet.`,
  },
  ABOVE_25_FAQ,
  {
    q: 'How is AI priced?',
    a: `Reply drafts and triage suggestions are included in every plan, with a monthly allowance. Auto-answer is off until an admin turns it on, and AI sends a reply by itself only from articles whose drafts a person sent as written 10 times, and with imported history only after a check on past conversations found none wrong. It is included until billing ships; then it costs ${AI_RESOLUTION} per resolution, charged only when the customer does not need a person afterwards. For comparison, Help Scout AI Answers costs $0.75 per resolution ([vs Help Scout](/vs/help-scout)). If you bring your own key, you pay your provider directly and Colliedesk adds no fee.`,
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. Every Cloud workspace starts with a 14-day free trial of the Team plan, every feature, no card. If you import from Freshdesk during the trial, it extends to 30 days so you can run both side by side. There is no automatic charge: when the trial ends without a plan, the workspace is locked, you can still sign in to export all your data, and choosing a plan unlocks it at once with nothing lost. Cancel anytime. Self-hosting stays free forever.',
  },
  SWITCH_FAQ,
  {
    q: 'Is self-hosting really free?',
    a: `Yes. Self-hosting is free, forever, with every feature. The code is AGPL-3.0 on [GitHub](${REPO}). Read the [install guide](/docs/self-host).`,
  },
  {
    q: 'What is the founding offer?',
    a: `A founding customer pays $99 every 3 months per workspace, and that price is locked for life. It is limited to 10 workspaces in total; when they are taken, the offer closes for good. We also migrate your Freshdesk data for you, free, and you pay your first $99 only when your team answers its first real ticket in Colliedesk. A place is yours once you pay. It includes up to 10 agents and 20 GiB of attachments, imported files included. Above 20 GiB nothing is deleted and customer email keeps arriving with its attachments; only your own uploads and new imports wait until you upgrade to Cloud Team, which includes ${TEAM.storage}. It is for teams who want to leave Freshdesk and help shape Colliedesk while it is young.`,
  },
  {
    q: 'Can I get my money back if Founding is not right for us?',
    a: 'Yes. Email support@colliedesk.com within 30 days of your first Founding payment and we refund the full amount, no questions asked, even if we already migrated your Freshdesk data. You can export everything before you go. Details are in the [terms](/terms#refunds).',
  },
  {
    q: 'When can I use Colliedesk Cloud?',
    a: `Now. Colliedesk is generally available on Colliedesk Cloud, and every workspace starts with a 14-day free trial, no card. [Start the free trial](${TRIAL_HREF}). See the [roadmap](/roadmap) for what comes next.`,
  },
  MCP_EVERY_PLAN_FAQ,
  EXPORT_FAQ,
];

// Business has no checkout: its row books the call.
const businessCta = `[Talk to us](${SWITCH_CALL_HREF}): a 30-minute call with the founder.`;
const cloudRow = (p: (typeof CLOUD_PLANS)[number]): string => {
  const price = `${dollars(p.monthly)} per workspace per month, or ${dollars(p.yearly)} per year`;
  const cta = p.salesOnly ? businessCta : `[Start free trial](${TRIAL_HREF}).`;
  return `| ${p.name} | ${price} | ${agentsLabel(p)}, ${p.storage} of attachments. ${p.who} ${cta} |`;
};

// The switch and invoice offers, after the plan table in both Founding states.
export const switchSection = `### Switching from Freshdesk with 11 to 100 agents?

${SWITCH_OFFER_BLOCK_MD}`;

const plansMd = `| Plan | Price | What you get |
|---|---|---|
${CLOUD_PLANS.map(cloudRow).join('\n')}
| Founding | $99 every 3 months per workspace, locked for life; 30-day money-back guarantee | Limited to 10 workspaces. Freshdesk migration done for you, with a reconcile report; you pay after your first real ticket. Up to 10 agents, no per-agent fees. 20 GiB of attachments, imported files included. |
| Self-host | $0, forever | Every feature, no agent limit. AGPL-3.0. AI with your own model key. |

Every plan has every feature, unlimited conversations and no per-agent fees. AI reply drafts and triage are included with a monthly allowance, or use your own key at no extra fee. 14-day free trial, no card. No automatic charge: when the trial ends, you pick a plan or export your data. Cancel anytime.

Need more storage? Email us at ${CONTACT_EMAIL}. Customer email is always accepted, even over the cap; only agent uploads and new imports pause. We warn you at 80%.

${switchSection}`;

// Shared by the founding and ladder pages.
const aiSection = `## AI in every plan

**Shipped**, off until an admin turns it on: reply drafts, triage suggestions and auto-answer; a person sends each draft unless an admin lets AI send the replies whose articles proved right. There is no AI seat licence.

- **Reply drafts and triage:** included in every plan, with a monthly allowance. We do not publish a number of drafts or a dollar amount here. The amount is set per plan and shown to you on Cloud under Settings → Built-in AI → Usage, with what is used and what is left. Self-hosted servers have no allowance: they use your own key. It resets on the first day of each month (UTC). When it is used up, drafts and triage on our AI pause until then; your own key keeps working.
- **Auto-answer:** included until billing ships, then ${AI_RESOLUTION} per resolution, charged only when the customer does not need a person afterwards.
- **Bring your own key:** you pay your provider directly; Colliedesk adds no fee. Self-hosted installs use your own key.`;

const body = `## What you pay for

Self-hosting is free. We sell two things: **Colliedesk Cloud** (we run it for you) and **migration** (we move your Freshdesk history and prove nothing was lost). That is the whole business. There is no "enterprise edition" with the good features held back.

**Every feature on every plan.** Solo, Small, Team, Team 25, Business and Founding differ only in the number of agents and the attachment storage, and in how much of the move we do for you. That includes the [MCP server](/helpdesk-mcp-server) for your AI agents. Self-hosting has every feature too.

## What works today, and what does not

Colliedesk is **generally available**: it runs on Colliedesk Cloud, and [what general availability means](${GA_DOC}) is written down in the open-source repository. Shipped today: the email channel, the Freshdesk and Help Scout importers with their reconcile reports, the knowledge base and public help center, starting a new conversation from the inbox, contact history, saved replies, Cc on replies, attachments, live updates, and AI reply drafts, triage suggestions and auto-answer where drafts proved right (each off until an admin turns it on). If you are planning your exit before your next Freshdesk renewal, [start the free trial](${TRIAL_HREF}) or take [the founding offer](${FOUNDING_HREF}).

${STATUS_LINE}

${aiSection}

## How this compares

Most helpdesks charge per agent, then charge again for AI. For five agents, Freshdesk Pro with Freddy AI Copilot lists at $5,040 a year billed annually, or $505 a month billed monthly. Colliedesk Cloud Team is ${PRICE.yearly} a year or ${PRICE.monthly} a month for the workspace, plus ${AI_EXTRA}. Seven helpdesks without per-agent prices: [flat pricing compared](/helpdesk-flat-pricing). Prices and sources: [vs Freshdesk](/vs/freshdesk), [vs Zendesk](/vs/zendesk), [vs Help Scout](/vs/help-scout).`;

// While Founding is open it leads, and Team 25 sits beside it for teams of 11 to 25 agents. The rest of
// the ladder is what new workspaces choose once the places are taken; the site rebuilds when that happens.
const open = foundingState().open;
const FOUNDING_FAQ = ladderFaq.find((f) => f.q === 'What is the founding offer?');
const REFUND_FAQ = ladderFaq.find((f) => f.q.startsWith('Can I get my money back'));
const SELF_HOST_FAQ = ladderFaq.find((f) => f.q === 'Is self-hosting really free?');
const AI_FAQ = ladderFaq.find((f) => f.q === 'How is AI priced?');
if (!FOUNDING_FAQ || !REFUND_FAQ || !SELF_HOST_FAQ || !AI_FAQ) throw new Error('pricing FAQ entry missing');

const TEAM_25_INSTEAD = `Teams of ${TEAM_25_AGENTS} agents can buy ${TEAM_25.name} instead, at ${PRICE.team25Monthly} a month.`;

const foundingFaq: Faq[] = [
  {
    q: 'Why only 10 Founding places?',
    a: `Because Colliedesk is young and we want ${FOUNDING_SLOTS} teams who use it every day and tell us what to fix. Founding is $99 every 3 months per workspace, $396 a year, about $7.60 a week, for up to 10 agents. No per-agent fees. ${TEAM_25_INSTEAD}`,
  },
  FOUNDING_FAQ,
  REFUND_FAQ,
  {
    q: 'What happens when the 10 places are taken?',
    a: 'Founding closes for good. New workspaces then pick a Cloud plan by team size. Founding customers keep $99 every 3 months for life, for as long as they stay.',
  },
  {
    q: 'Can I try it before I pay?',
    a: `Yes. Every Cloud workspace starts with a 14-day free trial, no card, and there is no automatic charge. With Founding we migrate you during the trial, and you pay your first $99 when your team answers its first real ticket. Not right within 30 days of that payment? We refund the full amount. [Start the free trial](${TRIAL_HREF}).`,
  },
  SWITCH_FAQ,
  ABOVE_25_FAQ,
  AI_FAQ,
  SELF_HOST_FAQ,
  {
    q: 'Does adding an agent raise the price?',
    a: "No: you pay per workspace, and adding an agent changes the price only when your team passes its plan's agent limit, 10 on Founding ([flat pricing compared](/helpdesk-flat-pricing)).",
  },
  MCP_EVERY_PLAN_FAQ,
  EXPORT_FAQ,
];

// Team 25 beside Founding: the plan for teams of 11 to 25 agents.
export const team25Row = `| ${TEAM_25.name} | ${dollars(TEAM_25.monthly)} a month, or ${dollars(TEAM_25.yearly)} a year per workspace | ${agentsLabel(TEAM_25)}, ${TEAM_25.storage} of attachments. ${TEAM_25_WHO} ${TEAM_25_IMPORT} [Start free trial](${TRIAL_HREF}). |`;
export const businessRow = `| ${BUSINESS.name} | ${dollars(BUSINESS.monthly)} a month, or ${dollars(BUSINESS.yearly)} a year per workspace | ${agentsLabel(BUSINESS)}, ${BUSINESS.storage} of attachments. ${BUSINESS.who} We migrate everything for you, help center with 301 redirects included. Priority support. [99.9% uptime with service credits](/terms#availability), like every paid plan. ${businessCta} |`;

const foundingPlansMd = `| Plan | Price | What you get |
|---|---|---|
| Founding | $99 every 3 months per workspace ($396 a year, about $7.60 a week), locked for life; 30-day money-back guarantee | Limited to ${FOUNDING_SLOTS} workspaces. Freshdesk migration done for you, with a reconcile report; you pay after your first real ticket. Up to 10 agents, no per-agent fees. 20 GiB of attachments, imported files included. A direct line to the founder, and a say in the roadmap. [Start free](${TRIAL_HREF}) and pay after your first real ticket, or [join now for $99 every 3 months](${FOUNDING_CHECKOUT}). |
${team25Row}
${businessRow}
| Self-host | $0, forever | Every feature, no agent limit. AGPL-3.0. AI with your own model key. |

Want to look first? Every Cloud workspace starts with a 14-day free trial, no card, no automatic charge.

${switchSection}`;

const foundingBody = `## Founding, while we are young

**Founding** is for ${FOUNDING_SLOTS} support teams who want to leave Freshdesk. You get every feature (the MCP server for your AI agents included), we move your Freshdesk history for you and prove nothing was lost, you pay your first $99 only when your team answers its first real ticket in Colliedesk, and you talk to the person who builds Colliedesk. When the ${FOUNDING_SLOTS} places are taken, Founding closes for good and your price stays at $99 every 3 months. ${TEAM_25_INSTEAD}

## What works today, and what does not

Colliedesk is **generally available**: it runs on Colliedesk Cloud, and [what general availability means](${GA_DOC}) is written down in the open-source repository. Shipped today: the email channel, the Freshdesk and Help Scout importers with their reconcile reports, the knowledge base and public help center, starting a new conversation from the inbox, contact history, saved replies, Cc on replies, attachments, live updates, and AI reply drafts, triage suggestions and auto-answer where drafts proved right (each off until an admin turns it on). If you are planning your exit before your next Freshdesk renewal, [start the free trial](${TRIAL_HREF}) and write to ${CONTACT_EMAIL}: we migrate your Freshdesk data, and you pay your first $99 when your team answers its first real ticket in Colliedesk. A place is yours once you pay. Not right within 30 days of that payment? Full refund.

${STATUS_LINE}

## Who Founding is for

A support team that matches all five:

- **3 to 10 agents** who mostly answer customer email.
- You **pay for Freshdesk** today.
- Your bill just went up, or is about to: a renewal increase, a discount ending, or AI locked behind a higher tier.
- You want it **hosted**: we run, update and back it up.
- You need a shared inbox and tickets, not a PSA, RMM, client billing or SSO.

**Not for you if** your team has 11 or more agents (Team 25 fits ${TEAM_25_AGENTS}, Business ${BUSINESS_AGENTS}) or a deeply customised setup, you need a PSA or RMM for an MSP, you use a helpdesk other than Freshdesk or Help Scout (we import both, but the free migration we do for you covers Freshdesk only), or you are looking for a free tool. For free, [self-host Colliedesk](/docs/self-host).

${aiSection}

## How this compares

For five agents, Freshdesk Pro with Freddy AI Copilot lists at $5,040 a year billed annually. Founding is $396 a year ($99 every 3 months) for the workspace, plus ${AI_EXTRA}. Seven helpdesks without per-agent prices: [flat pricing compared](/helpdesk-flat-pricing). Prices and sources: [vs Freshdesk](/vs/freshdesk), [vs Zendesk](/vs/zendesk), [vs Help Scout](/vs/help-scout).`;

const foundingPage = {
  title: 'Colliedesk pricing: $396 a year for your team, not per agent',
  description:
    'Founding: $99 every 3 months for up to 10 agents, locked for life. We move your Freshdesk history, count every record, and you pay after your first real ticket.',
  summary: `Founding while it is open: $99 every 3 months per workspace, locked for life, up to 10 agents, Freshdesk migration done for you, pay after the first real ticket, ${FOUNDING_SLOTS} places, 30-day money-back guarantee; ${TEAM_25.name} ${PRICE.team25Monthly} a month for up to ${TEAM_25.agents} agents; 14-day free trial; self-host free`,
  h1: '$396 a year for your whole team. Not per agent.',
  lede: `Founding is for ${FOUNDING_SLOTS} teams of 3 to 10 agents leaving Freshdesk: $99 every 3 months, locked for life. We move your Freshdesk history, prove nothing was lost, and you pay when your team answers its first real ticket. Not right within 30 days of paying? Full refund.`,
  preMd: foundingPlansMd,
  body: foundingBody,
  faq: foundingFaq,
};

const ladderPage = {
  title: `Colliedesk pricing: ${PRICE.range} a month, no per-agent fees`,
  description:
    `One flat price per workspace: Solo ${dollars(SOLO.monthly)} a month for 1 agent, Small ${dollars(SMALL.monthly)} for 3, Team ${PRICE.monthly} for 10, Team 25 ${PRICE.team25Monthly} for 25. 14-day free trial, no card.`,
  summary: `14-day free trial, no card; ${LADDER_LINE}; a year costs ten months; no per-agent fees; founding offer limited to 10 workspaces; AI: ${PRICE.ai}; self-host free`,
  h1: 'Clear, fixed prices. No per-agent fees.',
  lede: `Everyone on your team is included. Pick the plan by team size, from Solo at ${dollars(SOLO.monthly)} a month to Team 25 at ${PRICE.team25Monthly}, or talk to us about Business for ${BUSINESS_AGENTS} agents. Try it free for 14 days, no card. Self-host for $0.`,
  preMd: plansMd,
  body,
  faq: ladderFaq,
};

const shown = open ? foundingPage : ladderPage;

const page: Page = {
  name: 'Pricing',
  path: '/pricing',
  section: 'Product',
  title: shown.title,
  description: shown.description,
  summary: shown.summary,
  eyebrow: 'Pricing',
  h1: shown.h1,
  lede: shown.lede,
  pre: 'pricing-plans',
  preMd: shown.preMd,
  body: shown.body,
  faq: shown.faq,
  jsonLd: [softwareApplication(open ? { plans: [TEAM_25] } : {}), faqPage(shown.faq)],
};
export default page;
