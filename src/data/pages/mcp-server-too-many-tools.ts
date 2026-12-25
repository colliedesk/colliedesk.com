import { TRIAL_HREF } from '../../lib/site';
import { faqPage, techArticle } from '../../lib/schema';
import type { Faq, Page } from '../../lib/page';
import { MCP_URL } from './home-sections';

// Every number below is in the public colliedesk/colliedesk repository: the issue, the three pull
// requests and the eval write-up linked in the Sources section, read on READ.
const READ = '4 December 2026';
const REPO = 'https://github.com/colliedesk/colliedesk';
const ISSUE = `${REPO}/issues/857`;
const PR_EVAL = `${REPO}/pull/859`;
const PR_TOOLSETS = `${REPO}/pull/860`;
const PR_MERGE = `${REPO}/pull/862`;
const EVAL_DOC = `${REPO}/blob/main/docs/internals/mcp-task-eval.md`;
const VSCODE_TOOLS = 'https://code.visualstudio.com/docs/agents/run/tools';

const faq: Faq[] = [
  {
    q: 'How many tools is too many for an MCP server?',
    a: `There is no fixed number, but clients set limits. VS Code allows at most 128 enabled tools per chat request, its own and every server's together, unless you turn on virtual tools ([VS Code docs](${VSCODE_TOOLS})). Our list of 315 tools was also about 600 KB of JSON that a client without tool search sends with every request.`,
  },
  {
    q: 'What is an MCP toolset?',
    a: `A named group of tools that a client asks for in the connection URL. Colliedesk lists the \`inbox\` toolset by default. \`?toolsets=kb,help_center\` adds two more groups, and \`?toolsets=all\` lists every tool. The [MCP guide](/docs/mcp) has the table.`,
  },
  {
    q: 'Does hiding a tool from the list take away the permission to use it?',
    a: 'No. A tool outside the list still answers a call by its name. What a call may do is decided by the token\'s permissions, as before. The list only decides what the model sees up front.',
  },
  {
    q: 'Did the smaller list make the agent worse?',
    a: `Not in our eval. Haiku 5.5 with tool search passed 64 of 75 tasks before toolsets, 64 with toolsets and 61 after the merge. Runs vary by about 5 in 75, and our first baseline was 66, so we read that as no measurable change. Every run is in [the eval write-up](${EVAL_DOC}).`,
  },
  {
    q: 'Why not merge every create and update into one tool?',
    a: `Because on most resources they need different permissions. One merged tool would put two permissions behind one name, and some hints would change. We merged only tools with the same effect and the same permissions, which stopped at 277 tools ([PR #862](${PR_MERGE})).`,
  },
];

const body = `Our MCP server listed 315 tools in one list. On Colliedesk Cloud, an AI app that connected after the change got 55 by default, and the rest came in toolsets it asks for by name. Our counts on this page are from 4 December 2026; the [MCP guide](/docs/mcp) has today's.

In our 25-task eval, Sonnet 5.5 with every listed tool loaded up front cost $1.39 on the smaller list against $2.96 on the full one, and passed 25 tasks instead of 24.

The rest of this page is what we changed, what each step measured, and the two places where we got it wrong first. Everything is in the public [Colliedesk repository](${REPO}).

## Why 315 tools in one list was a problem

Colliedesk is a helpdesk. Most actions in the web app are also MCP tools, so an AI agent can do the same work a person does. That grew the list to 315 tools.

| What we measured | Value |
|---|---|
| Tools in \`tools/list\` | 315 |
| Size of \`tools/list\` | 599,462 bytes |
| Our CI budget for that size | 600,000 bytes |
| Tools VS Code allows per chat request, all servers together | 128, unless virtual tools are on ([VS Code docs](${VSCODE_TOOLS})) |

Three problems followed:

1. **CI was 538 bytes from red.** A test fails the build when the list passes 600,000 bytes. The next new tool would have failed it, and every new feature here ships with its tool.
2. **Clients without tool search pay for the whole list on every request.** That is about 600 KB of tool definitions in the model's context before the agent reads one conversation.
3. **Some clients refuse the list.** VS Code stops at 128 tools per request unless virtual tools are on.

For scale, the [helpdesk MCP servers we compared](/helpdesk-mcp-server) publish 19 tools (Intercom), 37 (Freshdesk) and more than 400 (Zendesk).

## Step 1: measure before cutting

We had an eval of 21 support tasks. It gives Claude the real tool list, runs every call against a seeded workspace on a real database, and scores the workspace afterwards ([how it works](${EVAL_DOC})). Only one task touched the knowledge base, and it only read. Writing articles is where most of our tools are, so we added 4 tasks that write: publish an article, put a draft live, restore one from the trash, publish a translation ([PR #859](${PR_EVAL})).

Baseline at 315 tools, 25 tasks:

| Model and setup | Passed | Cost |
|---|---|---|
| Sonnet 5.5, every tool loaded up front | 24/25 | $2.96 |
| Sonnet 5.5, tool search | 23/25 | $3.51 |

Without the 4 new tasks, any cut to the knowledge base tools would have measured nothing.

## Step 2: toolsets, with the daily inbox as the default

We split the tools into 10 toolsets. The default, \`inbox\`, holds what a support agent uses every day: conversations, replies, notes and drafts, customers, tags, saved replies, reading the knowledge base, and the first-run setup. The other nine are \`kb\`, \`help_center\`, \`ai\`, \`channels\`, \`library\`, \`imports\`, \`autofix\`, \`team\` and \`workspace\` ([PR #860](${PR_TOOLSETS})).

An app adds groups in the URL it connects to:

\`\`\`text
${MCP_URL}?toolsets=kb,help_center
\`\`\`

Four rules kept this safe:

- **Listing is not permission.** A tool outside the list still answers a call by its name. The token's permissions decide what a call may do, as before.
- **A wrong name fails loudly.** An unknown toolset gets HTTP 400 with the names that work. A request without a token still gets the 401 sign-in challenge first.
- **One sign-in covers every choice.** A sign-in started from \`/mcp?toolsets=kb\` is granted for \`/mcp\`.
- **The agent can tell the person what to add.** \`colliedesk_whoami\` returns the loaded toolsets, the others with what each is for, and how to add one.

Results on 25 tasks:

| Model and setup | Before | Default toolset |
|---|---|---|
| Sonnet 5.5, every tool loaded up front | 24/25, $2.96 | 25/25, $1.39 |
| Sonnet 5.5, tool search | 23/25, $3.51 | 24/25, $2.64 |
| Haiku 5.5, tool search, 3 rounds | 64/75 | 64/75 |

The Sonnet numbers come from the first toolsets build, the one whose server instructions we changed below. We did not run Sonnet again after that. With tool search, the cost fell by about a quarter, not a half.

**What we got wrong first.** The first build told the model too much. The server instructions said the list held the daily inbox tools only, and \`colliedesk_whoami\` said that unlisted tools still answer. Haiku then called tools it had never loaded, guessed their arguments, and passed 56 to 60 of 75. We removed both sentences, and two tests keep them out.

## Step 3: merge tools with the same effect and the same permissions

The second fix was fewer tools in total. The rule: two tools of the same resource become one only when they have the same effect (read-only, destructive, open-world) and need the same permissions. Create and change became \`*_save\`. Delete and restore became \`*_trash\` with an \`action\` ([PR #862](${PR_MERGE})).

| Measure | Before | After |
|---|---|---|
| Tools, all toolsets | 315 | 277 |
| Tools in the default toolset | 57 | 55 |
| \`tools/list\`, default | 146,628 bytes | 147,073 bytes |
| \`tools/list\`, all | 600,403 bytes | 569,648 bytes |
| Haiku 5.5, tool search, 3 rounds | 64/75 | 61/75 |

**What we got wrong second.** We had guessed 200 to 250 tools. The rule stopped at 277. On most resources, create and update need different permissions, and several delete and restore pairs differ in whether they reach outside the workspace. Merging those would change what a token can do, or how a tool is labelled, so they stayed apart. A before-and-after dump of all 358 API routes found 0 routes whose tool changed its effect or its permissions.

At that point the full list was 600,403 bytes, over the old budget: once toolsets shipped, the CI budget measures only the default list.

The merge saved 2 tools in the default list. Toolsets did almost all of the work.

## What changed for an app that connects

| Measure | Before | After |
|---|---|---|
| Tools an app gets by default | 315 | 55 |
| Size of that list | 599,462 bytes | 147,073 bytes |
| Fits VS Code's 128-tool limit | No | Yes, leaving 73 for VS Code's own tools and other servers |
| Every tool still available | Yes | Yes, with \`?toolsets=all\` (277 on 4 December 2026) |

If your agent only works the inbox, change nothing. To write help articles, add \`?toolsets=kb\`. To keep every tool, add \`?toolsets=all\`.

## Try it

Connect Claude, ChatGPT, Codex or Cursor to \`${MCP_URL}\`: it lists the inbox tools, and \`?toolsets=kb\` adds the ones for writing help articles. [Start the 14-day trial, no card](${TRIAL_HREF}). The [MCP guide](/docs/mcp) lists every toolset and every tool with the permission it needs. Colliedesk is [open source](/open-source). A self-hosted install serves the same toolsets at \`/mcp\` from the next release; today they are in the unreleased part of the changelog.

## Sources

All read ${READ}.

- [Issue #857](${ISSUE}): the plan and the final numbers.
- [PR #859](${PR_EVAL}): the 4 knowledge base tasks and the baseline.
- [PR #860](${PR_TOOLSETS}): toolsets and the eval runs.
- [PR #862](${PR_MERGE}): the merged tools and the route-by-route check.
- [The MCP task eval](${EVAL_DOC}): every run, with cost.
- [VS Code: use tools with agents](${VSCODE_TOOLS}): the 128-tool limit and virtual tools.`;

const page: Page = {
  jsonLd: [],
  name: 'Too many MCP tools: 315 to 55',
  path: '/mcp-server-too-many-tools',
  updated: '2026-12-23',
  section: 'Product',
  byline: true,
  title: 'MCP server with too many tools: how we cut 315 to 55',
  description:
    'Our MCP server listed 315 tools. Toolsets cut the default to 55, and a 25-task Sonnet eval with every tool loaded fell from $2.96 to $1.39. Steps and data.',
  summary: 'How Colliedesk cut its default MCP tool list from 315 to 55 tools with toolsets and merged tools, with the eval cost and pass rate before and after.',
  eyebrow: `Engineering, ${READ}`,
  h1: 'We cut our MCP tool list from 315 to 55, and agents that load every tool cost about half as much',
  lede: '82% fewer tools in the default list, measured on 25 scripted support tasks.',
  cta: true,
  ctaCall: { href: '/docs/mcp', label: 'Read the MCP guide' },
  body,
  faq,
};
page.jsonLd = [techArticle(page), faqPage(faq)];

export default page;
