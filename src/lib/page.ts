import type { ChangelogEntry } from './changelog';
import type { NavLink } from './site';

// The typed model every page module exports. One Page = one HTML file + one Markdown twin.
export type Section = 'Product' | 'Migrate' | 'Compare' | 'Docs' | 'Changelog';

export interface Faq {
  q: string;
  a: string;
}

export type JsonLd = Readonly<Record<string, unknown>>;

export interface DocsNavItem {
  href: string;
  label: string;
}

export interface DocsNavSubgroup {
  title: string;
  items: DocsNavItem[];
}

export interface DocsNavGroup {
  title: string;
  items: (DocsNavItem | DocsNavSubgroup)[];
}

/** A breadcrumb step; a group name has no page of its own, so no href. */
export interface DocsCrumb {
  label: string;
  href?: string;
}

/** Where a docs page sits in the docs navigation. */
export interface DocsPlace {
  /** Docs › group › page; the last crumb is the page itself. */
  crumbs: DocsCrumb[];
  /** The page's name in the navigation. */
  label: string;
  prev?: DocsNavItem;
  next?: DocsNavItem;
}

/** A docs group (a "## Heading" of a docs README) with its own llms.txt and llms-full.txt. */
export interface DocsGroup {
  slug: string;
  title: string;
  paths: string[];
}

export interface Page {
  /** URL path without trailing slash: "/" or "/pricing". */
  path: string;
  section: Section;
  /** Label in llms.txt; defaults to h1. */
  name?: string;
  title: string;
  description: string;
  /** One-line summary in llms.txt. */
  summary: string;
  /** ISO date; defaults to the site-wide UPDATED. */
  updated?: string;
  eyebrow?: string;
  h1: string;
  /** Inline Markdown under the h1. */
  lede?: string;
  /** Show the two call-to-action buttons in the hero. */
  cta?: boolean;
  /** A Founding action between the hero buttons, shown only while Founding is open. */
  ctaFounding?: NavLink;
  /** A call to book in place of the Self-host button, on pages that sell through a call. */
  ctaCall?: NavLink;
  /** Markdown body. */
  body?: string;
  /** Markdown placed before the body in the twin (mirrors the HTML block before the body). */
  preMd?: string;
  /** Full Markdown twin content, when the page does not follow the hero + body shape. */
  md?: string;
  faq?: Faq[];
  bodyClass?: string;
  jsonLd: JsonLd[];
  /** Custom main content instead of hero + prose. */
  view?: 'home';
  /** Block rendered between the hero and the prose: the /pricing plans, Team 25 and Business with the switch offer, or (beside the hero copy) the /audit request form. */
  pre?: 'pricing-plans' | 'switch-plans' | 'audit-form';
  /** Side navigation for docs pages, one group per docs directory. */
  docsNav?: DocsNavGroup[];
  /** Breadcrumb and previous/next page, for docs pages. */
  docsPlace?: DocsPlace;
  /** /changelog: every entry, newest first, in place of the prose. */
  changelog?: readonly ChangelogItem[];
  /** /changelog/<slug>: the entry, with the entries before it under "Earlier updates". */
  changelogEntry?: { item: ChangelogItem; earlier: readonly ChangelogItem[] };
  /** Repository file the page is rendered from. */
  sourceUrl?: string;
  /** Name the founder as author under the title and in the TechArticle; defaults to on for Compare and Migrate pages. */
  byline?: boolean;
}

/** A changelog entry as the site shows it: guides resolved to site links, body links rewritten. */
export interface ChangelogItem extends Omit<ChangelogEntry, 'docs'> {
  docs: DocsNavItem[];
}

/** The fields the HTML document head needs. */
export type PageHead = Pick<Page, 'path' | 'title' | 'description' | 'jsonLd'> & Partial<Pick<Page, 'updated' | 'bodyClass' | 'section' | 'sourceUrl' | 'view' | 'cta' | 'pre'>>;

/** Guides (Compare and Migrate pages, and pages that opt in) carry the founder's byline; a page can opt out. */
export const hasByline = (page: { section?: Section | undefined; byline?: boolean | undefined }): boolean =>
  page.byline ?? (page.section === 'Compare' || page.section === 'Migrate');

/** Pages that only explain (docs, legal, changelog, 404) take the docs type sizes; pages that sell take the marketing ones. */
export const isProsePage = (page: PageHead): boolean => !page.view && !page.cta && !page.pre;

export const mdUrlOf = (path: string): string => (path === '/' ? '/index.md' : `${path}.md`);
