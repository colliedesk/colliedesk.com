// What a team gets from Colliedesk, in the order we lead with it. Colliedesk does not compete on price
// (scripts/price-comparison-gate.mjs); comparison pages, /compare and /pricing say this instead.
// Every line is a shipped fact from the product docs (colliedesk/colliedesk docs/user) or this site.
import { CONTACT_EMAIL } from './site';
import { mcpToolCount } from '../data/pages/repo-docs';

export interface Value {
  title: string;
  text: string;
  link: string;
  href: string;
}

export const VALUES: readonly Value[] = [
  {
    title: 'Leave your old helpdesk with a count of what arrived',
    text: 'The Freshdesk and Help Scout importers bring tickets, replies, notes and attachments, then count each record on both sides in a reconcile report. Both imports need a plan with API access, which neither Free plan has (on Freshdesk Free, start a trial of a higher plan first), and archived tickets come from Freshdesk where your plan allows the archive API. Every attachment is checked with SHA-256. From Freshdesk, help-center articles on your own domain keep their old links with a 301. Run both helpdesks until your team is sure. On Founding, Team 25 and Business we run the Freshdesk migration for you.',
    link: 'How the migration works',
    href: '/migrate/freshdesk',
  },
  {
    title: 'A help center that is right, so AI answers right',
    text: 'AI drafts and the help chat answer from your articles, so a wrong article becomes a wrong answer. Colliedesk lists what readers searched for and did not find, and marks an article "May be out of date" when a sent reply contradicts it. Before you switch, our free audit lists the dead links, outdated answers and prices that disagree with your pricing page.',
    link: 'Get the free audit',
    href: '/audit',
  },
  {
    title: 'Your AI agent can do what a person does, safely',
    text: `${mcpToolCount()} MCP tools cover inbox, help-center and settings work. A token follows a role or a fixed list of permissions, never more than its person holds. A reply the token may not send waits as a draft for a person.`,
    link: 'Connect an AI agent',
    href: '/docs/mcp',
  },
  {
    title: 'Not locked in again',
    text: 'Colliedesk is open source under AGPL-3.0. Export the whole workspace as a ZIP at any time, or self-host it on your own server.',
    link: 'Open source',
    href: '/open-source',
  },
  {
    title: 'The people who build it answer',
    text: `Write to ${CONTACT_EMAIL} and the people who build Colliedesk answer. HC Labs runs its own support on it.`,
    link: 'Who is behind Colliedesk',
    href: '/#questions',
  },
];

/** The values as a Markdown list, for page bodies and twins. */
export const valuesMarkdown = (): string =>
  VALUES.map((v) => `- **${v.title}.** ${v.text} [${v.link}](${v.href}).`).join('\n');
