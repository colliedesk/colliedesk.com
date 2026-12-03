// The changelog, one entry per change: the list on /changelog grouped by day with an area filter, and on
// each /changelog/<slug> page its details and the entries before it. The filter is links
// (/changelog?area=inbox); public/changelog-filter.js hides the other entries, and without it every
// entry shows.
import { AREAS, STAGES, type Area } from '../lib/changelog';
import type { ChangelogItem } from '../lib/page';

export const shortDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' });

const Day = ({ iso }: { iso: string }) => <time dateTime={iso}>{shortDate(iso)}</time>;

function Tags({ item }: { item: ChangelogItem }) {
  return (
    <p className="changelog-tags">
      {item.stage && <span className={`changelog-tag changelog-stage-${item.stage}`}>{STAGES[item.stage]}</span>}
      {item.areas.map((a) => <span key={a} className="changelog-tag">{AREAS[a]}</span>)}
    </p>
  );
}

type Level = 'h2' | 'h3';

function Entry({ item, heading: Heading }: { item: ChangelogItem; heading: Level }) {
  return (
    <li className="changelog-entry" data-areas={item.areas.join(' ')}>
      <Heading className="changelog-title"><a href={`/changelog/${item.slug}`}>{item.title}</a></Heading>
      <p className="changelog-summary">{item.summary}</p>
      <Tags item={item} />
    </li>
  );
}

// Entries of one day share its date, the way claude.com/changelog prints a date once per day.
function byDay(items: readonly ChangelogItem[]): [string, ChangelogItem[]][] {
  const days = new Map<string, ChangelogItem[]>();
  for (const item of items) days.set(item.date, [...(days.get(item.date) ?? []), item]);
  return [...days];
}

function Days({ items, heading }: { items: readonly ChangelogItem[]; heading: Level }) {
  return (
    <ol className="changelog">
      {byDay(items).map(([date, entries]) => (
        <li key={date} className="changelog-day">
          <p className="changelog-date"><Day iso={date} /></p>
          <ol className="changelog-entries">{entries.map((item) => <Entry key={item.slug} item={item} heading={heading} />)}</ol>
        </li>
      ))}
    </ol>
  );
}

export function ChangelogList({ items }: { items: readonly ChangelogItem[] }) {
  const used = (Object.keys(AREAS) as Area[]).filter((a) => items.some((i) => i.areas.includes(a)));
  return (
    <div className="changelog-page">
      <nav className="changelog-filter" aria-label="Show one area">
        <a href="/changelog" data-area="">All</a>
        {used.map((a) => <a key={a} href={`/changelog?area=${a}`} data-area={a}>{AREAS[a]}</a>)}
      </nav>
      <Days items={items} heading="h2" />
      <p className="changelog-empty" hidden>No entries in this area yet. <a href="/changelog">Show all</a></p>
    </div>
  );
}

/** Beside the body of an entry: its area, stage and guides. */
export function ChangelogMeta({ item }: { item: ChangelogItem }) {
  return (
    <dl className="changelog-meta">
      <div><dt>Area</dt><dd>{item.areas.map((a, i) => <span key={a}>{i > 0 && ', '}<a href={`/changelog?area=${a}`}>{AREAS[a]}</a></span>)}</dd></div>
      {item.stage && <div><dt>Stage</dt><dd>{STAGES[item.stage]}</dd></div>}
      {item.docs.length > 0 && (
        <div><dt>Guides</dt><dd><ul>{item.docs.map((d) => <li key={d.href}><a href={d.href}>{d.label}</a></li>)}</ul></dd></div>
      )}
    </dl>
  );
}

export function EarlierUpdates({ items }: { items: readonly ChangelogItem[] }) {
  return (
    <section className="changelog-earlier" aria-labelledby="earlier-updates">
      <h2 id="earlier-updates">Earlier updates</h2>
      {items.length > 0 && <Days items={items} heading="h3" />}
      <p><a href="/changelog">All updates</a></p>
    </section>
  );
}
