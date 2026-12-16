// /compare: the hub of every comparison page. The list is built from the /vs page modules, so a
// new comparison appears here once it is added below (pnpm check fails if one is missing).
import { techArticle } from '../../lib/schema';
import type { Page } from '../../lib/page';
import { valuesMarkdown } from '../../lib/values';
import freshdeskAlternative from './freshdesk-alternative';
import freshdeskPricingHistory from './freshdesk-pricing-history';
import vsChatwoot from './vs-chatwoot';
import vsFreescout from './vs-freescout';
import vsFreshdesk from './vs-freshdesk';
import vsFront from './vs-front';
import vsGorgias from './vs-gorgias';
import vsGroove from './vs-groove';
import vsHappyfox from './vs-happyfox';
import vsHelpScout from './vs-help-scout';
import vsHubspotServiceHub from './vs-hubspot-service-hub';
import vsZammad from './vs-zammad';
import vsZendesk from './vs-zendesk';
import vsZohoDesk from './vs-zoho-desk';
import { FOUNDING_ACTION } from '../../lib/cloud-price';

// Order: the tools most of our buyers leave first, then the open-source helpdesks, then the rest.
export const COMPARISONS: readonly Page[] = [
  vsFreshdesk, vsZendesk, vsHelpScout, vsZohoDesk, vsFront, vsGorgias, vsHappyfox, vsHubspotServiceHub, vsGroove,
  vsZammad, vsChatwoot, vsFreescout,
];

const competitorOf = (p: Page): string => p.h1.replace(/^Colliedesk vs /, '');

// Colliedesk does not compete on price (scripts/price-comparison-gate.mjs): the hub leads with what a
// team gets, and each comparison says what the other tool does better.
const body = `## What you get with Colliedesk

${valuesMarkdown()}

## Pick the tool you use today

Each page says what the other tool does better, what leaving it takes, and what Colliedesk cannot do yet.

| Compare | In short |
|---|---|
${COMPARISONS.map((p) => `| [Colliedesk vs ${competitorOf(p)}](${p.path}) | ${p.summary} |`).join('\n')}

## Leaving Freshdesk

- [Freshdesk alternatives](${freshdeskAlternative.path}): the options, including other tools, and who each one fits.
- [Freshdesk pricing history](${freshdeskPricingHistory.path}): how the per-agent price and the AI add-ons changed.
- [Migrate from Freshdesk](/migrate/freshdesk): every ticket, reply, note and attachment, with a reconcile report.
- [Export your tickets from Freshdesk](/migrate/freshdesk/export): the CSV export, the account export and the API, side by side.

## Leaving Zendesk or Help Scout

- [Zendesk pricing history](/zendesk-pricing-history): each Suite plan price change in archived copies of the Zendesk pricing page since 2021.
- [Export your tickets from Zendesk](/migrate/zendesk/export): the data export and the API, with the comments.
- [Export conversations from Help Scout](/migrate/help-scout/export): every thread with the message text, one CSV per inbox (not on the Free plan).`;

const page: Page = {
  jsonLd: [],
  path: '/compare',
  section: 'Compare',
  updated: '2026-12-03',
  name: 'Compare Colliedesk',
  title: 'Compare Colliedesk with Freshdesk, Zendesk and 10 more',
  description:
    'Every Colliedesk comparison in one place: Freshdesk, Zendesk, Help Scout, Zoho Desk, Front, Zammad and more. What each does better, and what leaving it takes.',
  summary: 'Hub of every comparison page: what Colliedesk gives a team, and one page per helpdesk on what it does better and what leaving it takes',
  eyebrow: 'Compare',
  h1: 'Colliedesk next to the helpdesk you use today',
  lede: 'Each comparison says where the other tool is the better choice, what its export leaves behind, and what Colliedesk does for a team that leaves it.',
  cta: true,
  ctaFounding: FOUNDING_ACTION,
  body,
};
page.jsonLd = [techArticle(page)];
export default page;
