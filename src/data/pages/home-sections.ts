// Home page copy shared by the HTML sections (src/components/home/*) and the Markdown twin (home.ts).
// The layout and words follow the Paper design "L1-b Landing" (page 50 Landing); facts come from
// src/lib/site.ts and the product docs, and win where the design disagrees.
import { foundingState } from '../../lib/founding';
import { GA_BACKUPS, REPO, STATUS_PAGE, SWITCH_HREF } from '../../lib/site';
import { mcpToolCount } from './repo-docs';

// While Founding is open the home page names it; once the places are taken the site rebuilds. The home
// page states no price: our price is on /pricing only (scripts/price-comparison-gate.mjs).
export const FOUNDING_OPEN = foundingState().open;

export const MIGRATE_REPORT_HREF = '/migrate/freshdesk#5-check-the-reconcile-report';

/** Three facts under the hero: data safety, help-center quality, reliability; each links to its proof. */
export const FACTS: readonly (readonly [fact: string, line: string, link: string, href: string])[] = [
  ['0 missing', 'records, counted on both sides', 'what it checks', MIGRATE_REPORT_HREF],
  ['24 hours', 'for a free audit of your help center', 'get yours', '/audit'],
  ['1 restore test a week', 'backups in another EU data centre', 'how we test', GA_BACKUPS],
];

// A before-and-after the reader can picture (the empty export, then the matching columns), not a list of
// record types: the report right under it already lists them.
export const MIGRATE_LEDE =
  "Open Freshdesk's CSV export and the conversations are not in it. Run our importer and you open a report like this one: your tickets, replies and attachments, counted in Freshdesk and in Colliedesk, side by side.";
/** The sample reconcile report: illustrative counts, labelled as an example account. */
export const REPORT_ROWS: readonly (readonly [record: string, count: string])[] = [
  ['Tickets, archived ones included', '18,422'],
  ['Messages: replies, notes, forwards', '96,310'],
  ['Attachments, each SHA-256 checked', '6,031'],
  ['Contacts', '3,902'],
  ['Companies', '216'],
  ['Time entries', '1,240'],
  ['Saved replies', '64'],
  ['Help-center articles', '214'],
];
export const REPORT_NOT_IMPORTED = 'Not imported: custom contact fields. Listed by Freshdesk id: 12 canned responses in personal folders.';
// The import time is the app's own estimate (web/src/features/settings/import-estimate.ts), not a measured run.
export const STEPS: readonly (readonly [title: string, text: string])[] = [
  ['We import it for you', 'You paste your Freshdesk API key in your own Colliedesk workspace. The page estimates the time first: 10,000 tickets on Freshdesk Growth take about 5 to 9 hours, and the newest tickets arrive within the first minute.'],
  ['Run both', 'One queue answers in Colliedesk. Freshdesk keeps the rest until your team is sure.'],
  ['Stay in sync', 'Colliedesk follows Freshdesk every 5 minutes until you switch. It never copies a ticket twice.'],
  ['Move mail and help center', 'Point your support address and help-center domain here. Published articles keep their old links with a 301.'],
];
export const DONE_FOR_YOU = 'The migration is free and done by us, on Founding, Team 25 and Business.';
export const NOT_MOVED =
  'What does not move: custom contact fields (listed), custom statuses (they become Pending), canned responses in personal folders unless you ask, and files attached to canned responses. The report lists each one by Freshdesk id. Archived tickets move where your Freshdesk plan allows the archive API; where it does not, the report lists the ticket numbers to check. The Freshdesk Free plan has no API calls, so nothing can be imported from it: start a trial of a higher Freshdesk plan first. If one count does not match, the migration failed and you keep Freshdesk.';
export const SWITCH_STEPS_HREF = SWITCH_HREF;

// "Your AI agent can do this too", as shipped in colliedesk (docs/user/mcp.md, roles-and-permissions.md).
export const MCP_URL = 'https://app.colliedesk.com/mcp';
/** The community connector listing (published 10/11/2026); Claude users connect from here with OAuth, no token. */
export const CLAUDE_DIRECTORY_URL = 'https://claude.ai/directory/connectors/colliedesk';
/** Only a person creates tokens and lets an AI app in (docs/user/mcp.md); every other action has a tool. */
export const AGENT_HEADING = `${mcpToolCount()} MCP tools: your AI agent can do what you do in Colliedesk, except create tokens or approve AI apps`;
export const AGENT_LEDE = 'Paste one sentence into Claude Code, Codex or Cursor. It signs in as you and does what you allow, never more than you can.';
/** What a visitor pastes into their agent: the agent adds the server, the person signs in once (OAuth). */
export const MCP_SENTENCE = `Add ${MCP_URL} as an MCP server`;
/** The terminal: [tool call, its result]; the last line is the outcome. */
export const AGENT_PROMPT = 'Triage open refund questions, draft replies, fix the refund article';
export const AGENT_CALLS: readonly string[] = [
  'colliedesk_inbox_search status=open "refund" → 14',
  'colliedesk_conversation_update #4821 assignee=Tom status=pending',
  'colliedesk_note_add #4821 → "Same cause as #4790"',
  'colliedesk_reply_draft #4821 → waiting for a person to send',
  'colliedesk_kb_article_update "Refunds" → new version, history kept',
];
export const AGENT_OUTCOME = '3 drafts ready. Nothing was sent: this token has no send permission.';
export const AGENT_POINTS: readonly (readonly [title: string, text: string])[] = [
  ['Never more than you', 'A token follows your role. Lose a permission and every token of yours loses it too.'],
  ['Most actions are MCP tools', "Inbox, help-center and settings work are MCP tools. A call outside the token's permissions is refused and names the permission it needs."],
  ['Some things stay with you', 'Only a person creates tokens. A reply it may not send waits as a draft. Your workspace content never trains AI models.'],
];

// A help center that is right, so AI answers right: shipped in colliedesk (docs/user/knowledge-base.md,
// Gaps and Out of date articles), and the free audit on /audit.
export const HELP_CENTER_HEADING = 'A help center that is right, so AI answers right.';
export const HELP_CENTER_LEDE = 'AI drafts and the help chat answer from your articles. A wrong article becomes a wrong answer, so Colliedesk shows you what to fix.';
export const HELP_CENTER_POINTS: readonly (readonly [title: string, text: string, link: string, href: string])[] = [
  ['Gaps', 'Searches that found nothing, "No" votes and chats handed to a person, grouped by the words readers used.', 'How gaps work', '/docs/knowledge-base#gaps'],
  ['May be out of date', 'When a sent reply contradicts an article, the article is marked so someone checks it.', 'Out of date articles', '/docs/knowledge-base#out-of-date-articles'],
  ['A free audit before you switch', 'We read your Freshdesk help center and email you its dead links, outdated answers and prices that disagree with your pricing page, within 24 hours.', 'Get the free audit', '/audit'],
];

/** What a team uses every day, each with a crop of the product (public/daily-*.webp). */
export const DAILY: readonly (readonly [title: string, text: string, image: string, alt: string])[] = [
  ['One owner per conversation', 'Assign, mark pending or resolved. Nobody answers the same customer twice.', 'owner', 'Conversation properties: status Open, priority Urgent, an assignee, tags and the due time.'],
  ['Saved replies', 'Your Freshdesk canned responses arrive as saved replies. Insert one with Ctrl+/ while you type.', 'saved-replies', 'The saved-reply picker searching "refund" with three matching replies.'],
  ['Private notes', 'Talk about a ticket next to it. The customer never sees a note.', 'notes', 'A private note from a teammate inside a conversation.'],
  ['Help center', 'Your Freshdesk articles and translations, on your own domain.', 'help-center', 'A help-center article about how long a refund takes, under Home and Billing.'],
  ['Response targets', 'First response and resolution targets, counted in your business hours.', 'targets', 'Response targets by priority: urgent, high, normal and low.'],
  ['Results', 'Your last 30 days in Freshdesk next to Colliedesk. Every number opens its tickets.', 'results', 'Results: first reply time in Freshdesk before the move next to Colliedesk now.'],
];

export const RELIABILITY_LEDE = 'Since 5 November 2026. What is guaranteed is written down, and what is still coming is listed below with its state.';
export const GUARANTEES: readonly (readonly [title: string, text: string])[] = [
  ['Copied within minutes', 'Every database change goes, encrypted, to a second data centre in Germany.'],
  ['Restore tested every week', 'Nightly encrypted backups, and a weekly test that we can bring them back.'],
  ['Your data, any time', 'Export the whole workspace as a ZIP. Open source, so you can also self-host it.'],
];
export const STATUS_NOTE = `Live from ${new URL(STATUS_PAGE).host}, checked from several regions. Paid plans: 99.9% uptime a month, with service credits.`;
/** Roadmap items still to come, with their state on the roadmap and their issue. */
export const STILL_COMING: readonly { title: string; text: string; state: string; issue: number; soon?: boolean }[] = [
  { title: 'Zendesk importer', text: 'Move from Zendesk with the same reconcile report.', state: 'Later', issue: 122 },
];
export const issueHref = (n: number): string => `${REPO}/issues/${n}`;
