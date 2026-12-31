import { BUSINESS_AGENTS, CONTACT_EMAIL, GA_DOC, MONEY_BACK, POSITIONING, REPO, STATUS_PAGE, SWITCH_CALL_HREF, TAGLINE, TEAM_25, TEAM_25_AGENTS, TRIAL_HREF } from '../../lib/site';
import { faqPage, organization, softwareApplication, website } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { faqMarkdown } from '../../lib/twin';
import { statusTable } from './collie-status';
import {
  AGENT_CALLS, AGENT_HEADING, AGENT_LEDE, AGENT_OUTCOME, AGENT_POINTS, DAILY, DONE_FOR_YOU, FACTS, FOUNDING_OPEN,
  CLAUDE_DIRECTORY_URL, GUARANTEES, HELP_CENTER_HEADING, HELP_CENTER_LEDE, HELP_CENTER_POINTS, issueHref, MCP_SENTENCE, MIGRATE_LEDE, NOT_MOVED,
  RELIABILITY_LEDE, REPORT_NOT_IMPORTED, REPORT_ROWS, STEPS, STILL_COMING,
} from './home-sections';

// Headline (owner 2026-12-07, Hormozi review): sell the good outcome, switching, and guarantee around the
// bad one, paying before it works. The lede names the category (a helpdesk), the proof (the reconcile
// report) and when the first payment is. The home page states no price; the note under the actions links
// /pricing with the risk reversal.
export const HOME_EYEBROW = 'Helpdesk for teams leaving Freshdesk · Generally available since 5 November 2026 · Open source';
export const HOME_H1_LINES = ['Switch from Freshdesk.', 'Pay only once it works.'] as const;
export const HOME_H1 = HOME_H1_LINES.join(' ');
export const HOME_LEDE =
  'Colliedesk is the helpdesk that brings your Freshdesk tickets, replies and attachments, and counts each one on both sides to prove nothing was lost. You pay when your team answers its first real ticket here. One price for the whole team, not per agent.';
export const HOME_RISK_LINE = `One count off and you keep Freshdesk · 14-day free trial, no card · ${MONEY_BACK}`;
/** The Founding offer on the home page, HTML and twin: what the team gets, no price (that is on /pricing). */
export const FOUNDING_HEADING = 'Founding: your price, locked for life.';
export const CLOSING_HEADING = 'Bring your tickets. We count every one.';
export const FOUNDING_TEXT = `For small teams of 3 to 10 agents planning to leave Freshdesk; 10 places. Your price never goes up, we migrate your Freshdesk data for free, you pay for the first time only when your team answers its first real ticket, and you can export the whole workspace at any time. Bigger team? ${TEAM_25_AGENTS} agents: ${TEAM_25.name}. ${BUSINESS_AGENTS} agents: Business, through a call.`;

export const HOME_FAQ: Faq[] = [
  { q: 'Will we lose any tickets or attachments?', a: 'Not without you knowing. The reconcile report counts the records in Freshdesk and in Colliedesk and checks each attachment with SHA-256. One mismatch means the migration failed, and you keep Freshdesk. Some Freshdesk plans do not let us read archived tickets: those stay in Freshdesk, and the report lists the ticket numbers to check before you close it.' },
  { q: 'Do our old help-center links keep working?', a: 'On your own help-center domain, yes: published articles redirect with a 301, drafts with a 302. On a freshdesk.com address, only Freshdesk Pro and Enterprise can redirect.' },
  { q: 'How long does the move take?', a: "Before you start, the import page gives a time range from your ticket count and your Freshdesk plan's API limit. Example: 10,000 tickets on Growth take about 5 to 9 hours. The newest tickets arrive within the first minute, and your team keeps working meanwhile." },
  { q: 'Can we keep Freshdesk while we test?', a: 'Yes. The import only reads Freshdesk. Run one queue in Colliedesk, catch up with a second import, and move your support address when your team is sure.' },
  { q: 'What happens if Colliedesk goes down?', a: `Live status is on [status.colliedesk.com](${STATUS_PAGE}). Every database change is copied, encrypted, to a second data centre within minutes, and we test a restore every week.` },
  { q: 'Do you train AI on our tickets?', a: 'No. We never use your workspace content to train AI models. AI drafts stay off until an admin turns them on.' },
  { q: 'How do we leave if Colliedesk is not right for us?', a: 'Export the whole workspace as a ZIP at any time. Founding, and Team 25 or Business bought through the switch offer, are refunded in full within 30 days of the first payment.' },
  { q: 'Who is behind Colliedesk?', a: `HC Labs, a small software company in Hanoi, Vietnam. We build Colliedesk in the open under AGPL-3.0 and run our own support on it. Write to ${CONTACT_EMAIL} and the people who build it answer.` },
];

const foundingMd = FOUNDING_OPEN
  ? `## ${FOUNDING_HEADING}

${FOUNDING_TEXT} Up to 10 agents, no per-agent fees; 20 GiB of attachments, imported files included; AI reply drafts and triage included, or your own key; ${MONEY_BACK}. [See pricing](/pricing).`
  : `## Cloud plans

Founding is closed: all 10 places are taken. One price per workspace, never per agent, by team size: [see pricing](/pricing).`;

const md = `${TAGLINE} ${POSITIONING}

${HOME_EYEBROW}.

${HOME_H1} ${HOME_LEDE} [Start the free trial](${TRIAL_HREF}), or with 11 to 100 agents [book a 30-minute call: we move your Freshdesk for you, free](${SWITCH_CALL_HREF}). [See pricing](/pricing). ${HOME_RISK_LINE}.

${FACTS.map(([fact, line, link, href]) => `- **${fact}** ${line} ([${link}](${href}))`).join('\n')}

## Switch at your pace. Prove nothing was lost.

${MIGRATE_LEDE} The Freshdesk importer is shipped; the reconcile report below is an example account.

| Record | Freshdesk | Colliedesk |
|---|---|---|
${REPORT_ROWS.map(([r, c]) => `| ${r} | ${c} | ${c} |`).join('\n')}

${REPORT_NOT_IMPORTED}

${STEPS.map(([t, v], i) => `${i + 1}. **${t}.** ${v}`).join('\n')}

${DONE_FOR_YOU} ${NOT_MOVED} [Migration guide](/migrate/freshdesk).

## ${HELP_CENTER_HEADING}

${HELP_CENTER_LEDE}

${HELP_CENTER_POINTS.map(([t, v, link, href]) => `- **${t}.** ${v} [${link}](${href}).`).join('\n')}

## ${AGENT_HEADING}

${AGENT_LEDE} Paste this into your agent: \`${MCP_SENTENCE}\`. It opens a Colliedesk sign-in and you choose the workspace; no token. For CI and scripts, use an agent token as a bearer token. In Claude, connect from the [Claude directory](${CLAUDE_DIRECTORY_URL}). [Connect an AI agent](/docs/mcp); [five helpdesk MCP servers compared](/helpdesk-mcp-server); who can do what: [Roles and permissions](/docs/roles-and-permissions). An example session with a token that may not send:

${AGENT_CALLS.map((c) => `- \`${c}\``).join('\n')}
- ${AGENT_OUTCOME}

${AGENT_POINTS.map(([t, v]) => `- **${t}.** ${v}`).join('\n')}

## What your team uses every day already works.

HC Labs answers its own customers in it. Freshdesk still does more in some areas, such as custom dashboards: read [Colliedesk vs Freshdesk](/vs/freshdesk) before you decide.

${DAILY.map(([t, v]) => `- **${t}.** ${v}`).join('\n')}

## Generally available. Here is what that means.

${RELIABILITY_LEDE} [What general availability guarantees](${GA_DOC}). Live status: [status.colliedesk.com](${STATUS_PAGE}); paid plans have [99.9% uptime a month with service credits](/terms#availability).

${GUARANTEES.map(([t, v]) => `- **${t}.** ${v}`).join('\n')}

Still coming: ${STILL_COMING.map((s) => `${s.title} (${s.state}, [#${s.issue}](${issueHref(s.issue)}))`).join('; ')}. [Full roadmap](/roadmap).

${statusTable}

${foundingMd}
${faqMarkdown(HOME_FAQ)}
## ${CLOSING_HEADING}

14-day free trial, no card. ${MONEY_BACK}.${FOUNDING_OPEN ? ' Founding price locked for life.' : ''} [Start the free trial](${TRIAL_HREF}), or with 11 to 100 agents [book a 30-minute call](${SWITCH_CALL_HREF}). Self-host free: ${REPO}.`;

// The HTML is the Home view (src/components/home/*); the twin is the Markdown above.
const page: Page = {
  name: 'Colliedesk overview',
  path: '/',
  section: 'Product',
  updated: '2026-12-23',
  title: 'Colliedesk: leave Freshdesk with your tickets, counted',
  description:
    'Open-source helpdesk for teams leaving Freshdesk: your tickets, replies and attachments move, counted on both sides. A help center your AI can answer from.',
  summary: 'What Colliedesk is, the Freshdesk migration and its reconcile report, a help center that is right so AI answers right, what AI agents can do through MCP, reliability and status, founding offer',
  h1: HOME_H1,
  lede: HOME_LEDE,
  view: 'home',
  md,
  faq: [],
  bodyClass: 'home',
  jsonLd: [organization(), website(), softwareApplication({ plans: [], founding: false }), faqPage(HOME_FAQ)],
};
export default page;
