// Changelog entries: one Markdown file per change in colliedesk/colliedesk docs/changelog/, named
// YYYY-MM-DD-<slug>.md, with front matter (format: docs/changelog/README.md there). A broken entry
// throws with its file name, so the site build fails instead of publishing it.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const AREAS = {
  inbox: 'Inbox',
  channels: 'Channels',
  'help-center': 'Help center',
  ai: 'AI',
  agents: 'AI agents',
  reports: 'Reports',
  setup: 'Setup',
  account: 'Account',
  'self-hosting': 'Self-hosting',
  policies: 'Policies',
} as const;
export type Area = keyof typeof AREAS;

// No "beta": Colliedesk is generally available, so a change is shipped or not built yet.
export const STAGES = { ga: 'Generally available', deprecated: 'Deprecated', breaking: 'Breaking change' } as const;
export type Stage = keyof typeof STAGES;

export interface ChangelogEntry {
  slug: string;
  /** ISO date the change went live on Colliedesk Cloud. */
  date: string;
  title: string;
  /** One sentence: the list, the page description and the RSS item. */
  summary: string;
  areas: Area[];
  stage?: Stage;
  /** Guides, as paths relative to docs/changelog/. */
  docs: string[];
  prs: number[];
  guid: string;
  /** Body Markdown; may be empty. */
  md: string;
}

const FIELDS = ['title', 'summary', 'areas', 'stage', 'docs', 'prs', 'guid'];
const NOT_ENTRIES = new Set(['README.md', 'not-listed.md']);

const list = (value: string): string[] => {
  const m = value.match(/^\[(.*)\]$/);
  if (!m) throw new Error(`expected a list like [a, b], got "${value}"`);
  return (m[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
};

export function parseEntry(file: string, text: string): ChangelogEntry {
  const fail = (msg: string): never => {
    throw new Error(`${file}: ${msg}`);
  };
  const name = file.match(/^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/);
  if (!name?.[1] || !name[2]) return fail('file name must be YYYY-MM-DD-<slug>.md with a lowercase slug');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return fail('no front matter between --- lines');
  const fields = new Map<string, string>();
  for (const line of (m[1] ?? '').split('\n')) {
    if (!line.trim()) continue;
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv?.[1]) return fail(`cannot read the front matter line "${line}"`);
    if (!FIELDS.includes(kv[1])) return fail(`unknown field "${kv[1]}"`);
    fields.set(kv[1], (kv[2] ?? '').trim());
  }
  const required = (key: string): string => fields.get(key) || fail(`${key} is required`);
  const asList = (key: string): string[] => {
    const v = fields.get(key);
    if (!v) return [];
    try {
      return list(v);
    } catch (err) {
      return fail(`${key}: ${(err as Error).message}`);
    }
  };

  const summary = required('summary');
  if (!/[.!?]$/.test(summary)) fail('summary must be one sentence ending with a period');
  const title = required('title');
  if (/\.$/.test(title)) fail('title ends without a period');
  const areas = asList('areas');
  if (!areas.length) fail('areas is required');
  for (const a of areas) if (!(a in AREAS)) fail(`area "${a}" is not one of ${Object.keys(AREAS).join(', ')}`);
  const stage = fields.get('stage');
  if (stage && !(stage in STAGES)) fail(`stage "${stage}" is not one of ${Object.keys(STAGES).join(', ')}`);
  const prs = asList('prs').map((p) => (/^\d+$/.test(p) ? Number(p) : fail(`prs: "${p}" is not a pull request number`)));

  return {
    slug: name[2],
    date: name[1],
    title,
    summary,
    areas: areas as Area[],
    ...(stage ? { stage: stage as Stage } : {}),
    docs: asList('docs'),
    prs,
    guid: fields.get('guid') || `colliedesk-${name[2]}`,
    md: (m[2] ?? '').trim(),
  };
}

/** Every entry in dir, newest first; on one date, in file name order. */
export function readChangelog(dir: string): ChangelogEntry[] {
  const files = readdirSync(dir).filter((f) => f.endsWith('.md') && !NOT_ENTRIES.has(f));
  const entries = files.map((f) => parseEntry(f, readFileSync(join(dir, f), 'utf8')));
  const seen = new Map<string, string>();
  entries.forEach((e, i) => {
    const other = seen.get(e.slug);
    if (other) throw new Error(`${files[i]}: slug "${e.slug}" is already used by ${other}`);
    seen.set(e.slug, files[i] ?? '');
  });
  return entries.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
