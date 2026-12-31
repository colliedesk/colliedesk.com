// Colliedesk's own capability status, from ROADMAP.md. Shared by comparison pages.
import { FOUNDING_OPEN } from '../../lib/cloud-price';
import { GA_DOC } from '../../lib/site';

// While Founding is open it leads the plans on sale; Team 25 is on sale beside it.
const cloudPlans = FOUNDING_OPEN ? 'then Founding (10 places) or Team 25' : 'then a plan from Solo to Team 25, or Founding';
export const statusTable = `Colliedesk is generally available. Everything marked shipped runs on Colliedesk Cloud today; everything marked not built yet is not in the product. [What general availability means](${GA_DOC}).

| Capability | Status |
|---|---|
| Shared inbox: replies, Cc, private notes, status, priority, assignee, tags, search, bulk actions | **Shipped** |
| Email channel (inbound and outbound, threading), replies sent through your connected Gmail | **Shipped** |
| Freshdesk and Help Scout importers with reconcile report, Freshdesk import inside the app | **Shipped** |
| Keep Colliedesk in sync with Freshdesk until you switch, then I have switched with a final reconcile | **Shipped** |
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
| AI drafts that look up the customer in your other systems through their MCP servers, read-only, only the tools an admin allows | **Shipped** |
| Procedures: your team writes how it handles a kind of request, tries it on past conversations, and AI drafts follow it; a person sends every reply that follows one | **Shipped** |
| AI auto-answer, off until an admin turns it on, only where drafts proved right | **Shipped** |
| Response targets (SLA) by priority, counted in business hours, with due-soon and overdue alerts | **Shipped** |
| Results: your last 30 or 7 days in Freshdesk next to Colliedesk, every number linked to its conversations | **Shipped** |
| Customer ratings after resolve (CSAT) | **Shipped** |
| Rules on arrival (assign, tag, priority, status) | **Shipped** |
| Rules after a wait (act on a conversation that waited too long) | **Shipped** |
| Macros (a saved reply plus actions, applied in one step, with undo) | **Shipped** |
| Live chat widget into the same inbox | **Shipped** |
| Zendesk importer | **Not built yet** |`;

// Colliedesk's side of a comparison table. No price: our price is stated on /pricing only
// (scripts/price-comparison-gate.mjs).
export const collieFacts: Readonly<Record<'ai' | 'free' | 'source' | 'export', string>> = {
  ai: 'Reply drafts and triage from your own articles and solved tickets, with their sources shown, off until an admin turns them on. Auto-answer, off until an admin turns it on, sends replies by itself only from articles whose drafts a person sent as written 10 times, and with imported history only after a check on past conversations found none wrong.',
  free: 'Self-host free, every feature. Cloud: 14-day free trial, no card.',
  source: 'Open source, AGPL-3.0. Self-host or use Cloud.',
  export: 'Your data lives in PostgreSQL. Export the whole workspace as a ZIP at any time; self-hosted, you can also take a database dump.',
};
