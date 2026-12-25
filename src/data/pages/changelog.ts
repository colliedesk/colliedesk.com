// /changelog and one page per entry, from docs/changelog/*.md in the product repository (one file per
// change; format in that directory's README.md). Newest first; the same entries feed /changelog.xml.
import { join } from 'node:path';
import { AREAS, STAGES, readChangelog } from '../../lib/changelog';
import { shortDate } from '../../components/Changelog';
import type { ChangelogItem, Page } from '../../lib/page';
import { techArticle } from '../../lib/schema';
import { ORIGIN, REPO } from '../../lib/site';
import { readRepo, repoRoot, rewriteLink, rewriteLinks } from './repo-docs';

const DIR = 'docs/changelog/';
const EARLIER = 5;

// A link to this site written as a full URL (so it also works on GitHub) becomes a site path.
const local = (md: string): string => md.replaceAll(`](${ORIGIN}/`, '](/');

function guide(rel: string, file: string): { href: string; label: string } {
  const path = new URL(rel, `https://repo/${DIR}`).pathname.slice(1);
  const label = readRepo(path).match(/^# (.+)$/m)?.[1];
  if (!label) throw new Error(`${DIR}${file}: docs lists ${rel}, which has no "# Title" line`);
  return { href: rewriteLink(rel, DIR), label };
}

let cache: ChangelogItem[] | undefined;
export function changelogItems(): ChangelogItem[] {
  cache ??= readChangelog(join(repoRoot, DIR)).map((e) => ({
    ...e,
    md: local(rewriteLinks(e.md, DIR)),
    docs: e.docs.map((d) => guide(d, `${e.date}-${e.slug}.md`)),
  }));
  return cache;
}

const tagLine = (i: ChangelogItem): string => [i.stage && STAGES[i.stage], i.areas.map((a) => AREAS[a]).join(', ')].filter(Boolean).join(' · ');

const listMd = (items: readonly ChangelogItem[], level: '##' | '###'): string => {
  const days = new Map<string, ChangelogItem[]>();
  for (const i of items) days.set(i.date, [...(days.get(i.date) ?? []), i]);
  const sub = level === '##' ? '###' : '####';
  return [...days].map(([date, entries]) => `${level} ${shortDate(date)}\n\n${entries.map((i) => `${sub} [${i.title}](/changelog/${i.slug})\n\n${i.summary} *${tagLine(i)}*`).join('\n\n')}`).join('\n\n');
};

function listPage(items: readonly ChangelogItem[]): Page {
  const page: Page = {
    path: '/changelog',
    section: 'Product',
    title: 'Colliedesk changelog: what is new, change by change',
    description: 'What is new in Colliedesk, newest first: one entry per change a support team notices, each with its own page. Filter by area; follow by RSS.',
    summary: 'One entry per change a support team notices, newest first, each with its own page; RSS at /changelog.xml',
    eyebrow: 'Changelog',
    h1: 'Changelog',
    lede: 'What is new in Colliedesk, newest first. Follow it with the [RSS feed](/changelog.xml).',
    changelog: items,
    md: listMd(items, '##'),
    sourceUrl: `${REPO}/tree/main/${DIR}`,
    jsonLd: [],
  };
  page.jsonLd = [techArticle(page)];
  return page;
}

function entryPage(item: ChangelogItem, earlier: readonly ChangelogItem[]): Page {
  const meta = [
    `Area: ${item.areas.map((a) => `[${AREAS[a]}](/changelog?area=${a})`).join(', ')}`,
    item.stage && `Stage: ${STAGES[item.stage]}`,
    item.docs.length && `Guides: ${item.docs.map((d) => `[${d.label}](${d.href})`).join(', ')}`,
  ].filter(Boolean).join('  \n');
  const page: Page = {
    path: `/changelog/${item.slug}`,
    section: 'Changelog',
    title: `${item.title} · Colliedesk changelog`,
    description: item.summary,
    summary: item.summary,
    updated: item.date,
    eyebrow: shortDate(item.date),
    h1: item.title,
    lede: item.summary,
    body: item.md,
    changelogEntry: { item, earlier },
    md: [meta, item.md, `## Earlier updates\n\n${listMd(earlier, '###')}\n\n[All updates](/changelog)`].filter(Boolean).join('\n\n'),
    sourceUrl: `${REPO}/blob/main/${DIR}${item.date}-${item.slug}.md`,
    jsonLd: [],
  };
  page.jsonLd = [techArticle(page)];
  return page;
}

export function changelogPages(): Page[] {
  const items = changelogItems();
  return [listPage(items), ...items.map((item, i) => entryPage(item, items.slice(i + 1, i + 1 + EARLIER)))];
}
