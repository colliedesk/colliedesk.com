// Colliedesk's own capability status, from ROADMAP.md. Shared by comparison pages.
import { FOUNDING_OPEN } from '../../lib/cloud-price';
import { AI_RESOLUTION, GA_DOC, LADDER_LINE } from '../../lib/site';

// While Founding is open it leads the plans on sale; Team 25 is on sale beside it.
const cloudPlans = FOUNDING_OPEN ? 'then Founding, $99 every 3 months, 10 places' : 'then a plan from Solo to Team 25, or Founding';
export const statusTable = `Colliedesk is generally available. Everything marked shipped runs on Colliedesk Cloud today; everything marked not built yet is not in the product. [What general availability means](${GA_DOC}).

| Capability | Status |
|---|---|
| Shared inbox: replies, Cc, private notes, status, priority, assignee, tags, search, bulk actions | **Shipped** |
| Email channel (inbound and outbound, threading), replies sent through your connected Gmail | **Shipped** |
| Freshdesk and Help Scout importers with reconcile report, Freshdesk import inside the app | **Shipped** |
| Knowledge base and public help center | **Shipped** |
| New conversation from the inbox, contact history | **Shipped** |
| Saved replies, attachments, live updates, browser notifications, see who else has a conversation open | **Shipped** |
| Passwordless sign-in, revocable sessions, isolated workspaces, full export | **Shipped** |
| MCP server for your AI agent: tokens that follow a role or a fixed list of permissions, never more than their person holds | **Shipped** |
| One-command install and published container image | **Shipped** |
| Upgrade guide, upgrades tested on real data | **Shipped** |
| Colliedesk Cloud with a 14-day free trial, ${cloudPlans} | **Shipped** |
| Replies sent from your Microsoft 365 or Outlook.com mailbox (incoming mail still arrives by forwarding) | **Shipped** |
| AI reply drafts and triage suggestions, off until an admin turns them on | **Shipped** |
| AI auto-answer, off until an admin turns it on, only where drafts proved right | **Shipped** |
| Response targets (SLA) by priority, counted in business hours, with due-soon and overdue alerts | **Shipped** |
| Results: your last 30 or 7 days in Freshdesk next to Colliedesk, every number linked to its conversations | **Shipped** |
| Customer ratings after resolve (CSAT) | **Shipped** |
| Rules on arrival (assign, tag, priority, status) | **Shipped** |
| Time-based automations and macros | **Not built yet** |
| Live chat widget into the same inbox | **Shipped** |
| Zendesk importer | **Not built yet** |`;

export const collieFacts: Readonly<Record<'price' | 'ai' | 'free' | 'source' | 'export', string>> = {
  price: FOUNDING_OPEN
    ? `Founding today: $99 every 3 months per workspace for up to 10 agents, locked for life, 10 workspaces only. After the 10 places are taken, one flat price per workspace, no per-agent fees: ${LADDER_LINE}. A year costs ten months.`
    : `One flat price per workspace, no per-agent fees: ${LADDER_LINE}. A year costs ten months. Founding customers keep $99 every 3 months, locked for life.`,
  ai: `Reply drafts and triage, off until an admin turns them on: included in every plan with a monthly allowance; your own key adds no fee. Auto-answer, off until an admin turns it on, sends replies by itself only from articles whose drafts a person sent as written 10 times, and with imported history only after a check on past conversations found none wrong; included until billing ships, then ${AI_RESOLUTION} per resolution, charged only when the customer needs no person afterwards.`,
  free: 'Self-host free, every feature. Cloud: 14-day free trial, no card.',
  source: 'Open source, AGPL-3.0. Self-host or use Cloud.',
  export: 'Your data lives in PostgreSQL. Self-hosted, you can take a database dump at any time.',
};
