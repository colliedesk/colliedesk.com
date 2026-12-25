// Pages rendered from Markdown that lives in the product repository (colliedesk/colliedesk):
// docs/user/*.md (user guides, under /docs), docs/self-host/*.md (running your own server, under
// /docs/self-host), ROADMAP.md and docs/changelog/*.md (./changelog.ts). Those files stay the single source; the site only rewrites
// their links. PRODUCT_DIR points at a checkout of that repo (default ./product).
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { lastChangedDates } from '../../lib/git-dates.mjs';
import { outsideCode, plain } from '../../lib/markdown';
import type { DocsGroup, DocsNavGroup, Page } from '../../lib/page';
import { techArticle } from '../../lib/schema';
import { REPO } from '../../lib/site';
import { docsGroups, docsPlace } from '../../lib/docs-structure';

export const repoRoot = resolve(process.env['PRODUCT_DIR'] || 'product');

export function readRepo(rel: string): string {
  try {
    return readFileSync(join(repoRoot, rel), 'utf8');
  } catch (err) {
    throw new Error(`cannot read ${rel} from the product checkout at ${repoRoot} (set PRODUCT_DIR): ${String(err)}`);
  }
}

// The two docs directories: user guides for everyone, self-host for the person running a server.
// crumbs lead to the section overview; a self-host group's llms.txt title says "Self-host: …".
const DOCS_HOME = { label: 'Docs', href: '/docs' };
const SECTIONS = [
  { dir: 'docs/user', path: '/docs', title: 'User guides', crumbs: [DOCS_HOME], groupPrefix: '' },
  { dir: 'docs/self-host', path: '/docs/self-host', title: 'Self-host', crumbs: [DOCS_HOME, { label: 'Self-host', href: '/docs/self-host' }], groupPrefix: 'Self-host: ' },
] as const;
type DocsSection = (typeof SECTIONS)[number];

// Order and slugs follow the list links in each directory's README.md, so a new guide only needs a
// line there. A list under a "## Heading" becomes a nested group of that name in the sidebar, the way
// PostHog nests "Configure" under its self-host overview. Links inside prose are not pages of the nav.
interface DocEntry {
  file: string;
  group?: string;
}

function docEntries(section: DocsSection): DocEntry[] {
  const entries: DocEntry[] = [];
  let group: string | undefined;
  for (const line of readRepo(`${section.dir}/README.md`).split('\n')) {
    const heading = line.match(/^## (.+)$/);
    if (heading) group = heading[1];
    const link = line.match(/^- \[[^\]]+\]\(([a-z-]+)\.md\)/);
    if (link?.[1]) entries.push(group ? { file: link[1], group } : { file: link[1] });
  }
  return entries;
}

const docFiles = (section: DocsSection): string[] => docEntries(section).map((e) => e.file);

function sectionNav(section: DocsSection): DocsNavGroup['items'] {
  const items: DocsNavGroup['items'] = [{ href: section.path, label: 'Overview' }];
  for (const { file, group } of docEntries(section)) {
    const item = { href: `${section.path}/${file}`, label: titleOf(section, file) };
    const last = items.at(-1);
    if (!group) items.push(item);
    else if (last && 'items' in last && last.title === group) last.items.push(item);
    else items.push({ title: group, items: [item] });
  }
  return items;
}

export function rewriteLink(href: string, fromDir: string): string {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [path = '', hash = ''] = href.split('#');
  const frag = hash ? `#${hash}` : '';
  const resolved = new URL(path, `https://repo/${fromDir}`).pathname.slice(1); // repo-relative
  if (resolved === 'ROADMAP.md') return `/roadmap${frag}`;
  const entry = resolved.match(/^docs\/changelog\/\d{4}-\d{2}-\d{2}-([a-z0-9-]+)\.md$/);
  if (entry) return `/changelog/${entry[1]}${frag}`;
  for (const { dir, path: base } of SECTIONS) {
    if (resolved === `${dir}/README.md`) return `${base}${frag}`;
    const doc = resolved.match(new RegExp(`^${dir}/([a-z-]+)\\.md$`));
    if (doc) return `${base}/${doc[1]}${frag}`;
  }
  return `${REPO}/blob/main/${resolved}${frag}`;
}

export const rewriteLinks = (md: string, fromDir: string): string =>
  outsideCode(md, (prose) => prose.replace(/\]\(([^)\s]+)\)/g, (_, href: string) => `](${rewriteLink(href, fromDir)})`));

// Splits "# Title\n\nFirst paragraph\n\nrest" into parts. The first paragraph becomes the lede
// unless it is a list, table or code block.
function split(md: string, file: string): { title: string; lede: string; body: string } {
  const m = md.match(/^# (.+)\n+([\s\S]*)$/);
  if (!m?.[1] || m[2] === undefined) throw new Error(`${file}: expected a "# Title" first line`);
  const [, title, rest] = m;
  const [first, ...others] = rest.split(/\n\s*\n/);
  const isProse = first && !/^(\s*[-|*]\s|\s*\d+\.\s|```)/.test(first) && !/\n\s*[-*]\s/.test(first);
  return isProse ? { title, lede: first.replace(/\n/g, ' '), body: others.join('\n\n') } : { title, lede: '', body: rest };
}

function titleOf(section: DocsSection, file: string): string {
  const title = readRepo(`${section.dir}/${file}.md`).match(/^# (.+)$/m)?.[1];
  if (!title) throw new Error(`${section.dir}/${file}.md has no "# Title" line`);
  return title;
}

// Like PostHog's docs, a page lists every guide of its own section first; the other section is
// one link to its overview, so a self-hoster is not scrolling past the user guides and back.
const docsNav = (current: DocsSection): DocsNavGroup[] =>
  [current, ...SECTIONS.filter((section) => section !== current)].map((section) => ({
    title: section.title,
    items:
      section === current
        ? sectionNav(section)
        : [{ href: section.path, label: section === SECTIONS[0] ? 'All user guides' : 'Run Colliedesk on your own server' }],
  }));

// "Updated" on a page is the last commit that changed its own file. Without that history (a shallow
// clone) pages show no date rather than a wrong one.
let dates: Map<string, string> | undefined;
function updatedOf(file: string): string | undefined {
  if (!dates) {
    dates = lastChangedDates(repoRoot, [...SECTIONS.map((s) => s.dir), 'ROADMAP.md']);
    if (!dates.size) console.warn(`no git history in ${repoRoot} (shallow or not a clone): docs pages get no Updated date`);
  }
  return dates.get(file);
}

const sectionOf = (path: string): DocsSection => (path.startsWith(SECTIONS[1].path) ? SECTIONS[1] : SECTIONS[0]);

function docPage(path: string, file: string, summaryFallback: string, withNav = true): Page {
  const fromDir = file.slice(0, file.lastIndexOf('/') + 1);
  const { title, lede, body } = split(rewriteLinks(readRepo(file), fromDir), file);
  const page: Page = {
    path,
    section: 'Docs',
    title: `${title} · Colliedesk docs`,
    description: `${plain(lede || summaryFallback)} Colliedesk ${path.startsWith('/docs/self-host') ? 'self-host' : 'user'} guide.`,
    summary: plain(lede || summaryFallback),
    eyebrow: 'Docs',
    h1: title,
    lede,
    body,
    sourceUrl: `${REPO}/blob/main/${file}`,
    jsonLd: [],
  };
  const updated = updatedOf(file);
  if (updated) page.updated = updated;
  if (withNav) {
    const section = sectionOf(path);
    page.docsNav = docsNav(section);
    page.docsPlace = docsPlace(sectionNav(section), path, section.crumbs);
  }
  page.jsonLd = [techArticle(page)];
  return page;
}

export function docsPages(): Page[] {
  const [user, selfHost] = SECTIONS;
  const index = docPage(user.path, `${user.dir}/README.md`, 'One page per Colliedesk feature: what it does, how to use it, and its limits.');
  index.h1 = 'Colliedesk docs';
  index.title = 'Colliedesk docs: sign in, invite your team, work the inbox';
  const selfHostIndex = docPage(selfHost.path, `${selfHost.dir}/README.md`, 'Install, configure and back up Colliedesk on your own server.');
  selfHostIndex.title = 'Self-host Colliedesk: install, upgrade, configure, troubleshoot';
  const guides = SECTIONS.flatMap((section) =>
    docFiles(section).map((f) =>
      docPage(`${section.path}/${f}`, `${section.dir}/${f}.md`, `How ${titleOf(section, f).toLowerCase()} works in Colliedesk.`),
    ),
  );
  return [index, selfHostIndex, ...guides];
}

// The MCP tools a workspace token can call, counted from the generated tools table of the MCP guide, so
// the number on the site follows the product. Operator tools have their own table and are not counted.
export function mcpToolCount(): number {
  const table = readRepo('docs/user/mcp.md').match(/<!-- generated:tools -->([\s\S]*?)<!-- \/generated -->/)?.[1] ?? '';
  const count = table.match(/^\| `colliedesk_/gm)?.length ?? 0;
  if (!count) throw new Error('docs/user/mcp.md: no tool rows between <!-- generated:tools --> and <!-- /generated -->');
  return count;
}

// The docs groups that get their own llms.txt, in navigation order. Group slugs share one URL space
// (/llms/<slug>/), so two groups that slugify the same fail the build instead of overwriting each other.
export function docsGroupList(): DocsGroup[] {
  const groups = SECTIONS.flatMap((s) => docsGroups(sectionNav(s), s.title, s.path, s.groupPrefix));
  const seen = new Set<string>();
  for (const { slug, title } of groups) {
    if (seen.has(slug)) throw new Error(`two docs groups share the llms.txt slug "${slug}" (${title}); rename one heading`);
    seen.add(slug);
  }
  return groups;
}

export function roadmapPage(): Page {
  const page = docPage('/roadmap', 'ROADMAP.md', '', false);
  Object.assign(page, {
    section: 'Product',
    eyebrow: 'Roadmap',
    h1: 'Colliedesk roadmap',
    title: 'Colliedesk roadmap: what is live and what comes next',
    description:
      'Shipped on Colliedesk Cloud and next: one-click Gmail and Microsoft 365 mailboxes, then AI, then simple rules, macros and per-agent reports. Dates are targets.',
    summary: 'Live now (email, Freshdesk and Help Scout importers, knowledge base, Cloud trial); next one-click mailboxes; then AI; later simple rules, macros, per-agent reports',
  } satisfies Partial<Page>);
  page.jsonLd = [techArticle(page)];
  return page;
}
