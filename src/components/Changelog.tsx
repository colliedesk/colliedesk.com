// The changelog, one entry per change, laid out like claude.com/changelog: the title and the area filter in
// a side column, the entries on a vertical timeline with one dot each and the date beside the first entry
// of each day. Each /changelog/<slug> page shows its details and the entries before it on the same
// timeline. The filter is links (/changelog?area=inbox); public/changelog-filter.js hides the other
// entries and moves each date to the first entry still shown. Without it every entry shows.
import { AREAS, STAGES, type Area } from '../lib/changelog';
import { renderInline } from '../lib/markdown';
import type { ChangelogItem } from '../lib/page';

export const shortDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' });

function Tags({ item }: { item: ChangelogItem }) {
  return (
    <p className="changelog-tags">
      {item.stage && <span className={`changelog-tag changelog-stage changelog-stage-${item.stage}`}>{STAGES[item.stage]}</span>}
      {item.areas.map((a) => <span key={a} className="changelog-tag">{AREAS[a]}</span>)}
    </p>
  );
}

type Level = 'h2' | 'h3';

function Entry({ item, first, heading: Heading }: { item: ChangelogItem; first: boolean; heading: Level }) {
  return (
    <li className="changelog-entry" data-areas={item.areas.join(' ')} data-date={item.date}>
      <div className="changelog-rail">
        <span className="changelog-dot" aria-hidden="true"></span>
        <p className="changelog-date" hidden={!first}>{first && <time dateTime={item.date}>{shortDate(item.date)}</time>}</p>
      </div>
      <div className="changelog-body">
        <Heading className="changelog-title"><a href={`/changelog/${item.slug}`}>{item.title}</a></Heading>
        <p className="changelog-summary">{item.summary}</p>
        <Tags item={item} />
      </div>
    </li>
  );
}

function Timeline({ items, heading }: { items: readonly ChangelogItem[]; heading: Level }) {
  return (
    <ol className="changelog-timeline">
      {items.map((item, i) => <Entry key={item.slug} item={item} first={items[i - 1]?.date !== item.date} heading={heading} />)}
    </ol>
  );
}

export function ChangelogList({ items, h1, lede }: { items: readonly ChangelogItem[]; h1: string; lede: string }) {
  const used = (Object.keys(AREAS) as Area[]).filter((a) => items.some((i) => i.areas.includes(a)));
  return (
    <div className="wrap changelog-page">
      <aside className="changelog-side">
        <h1>{h1}</h1>
        <p className="changelog-lede" dangerouslySetInnerHTML={{ __html: renderInline(lede) }} />
        <nav className="changelog-filter" aria-label="Show one area">
          <p className="changelog-filter-label">Area</p>
          <a href="/changelog" data-area="">All</a>
          {used.map((a) => <a key={a} href={`/changelog?area=${a}`} data-area={a}>{AREAS[a]}</a>)}
        </nav>
      </aside>
      <div className="changelog-main">
        <Timeline items={items} heading="h2" />
        <p className="changelog-empty" hidden>No entries in this area yet. <a href="/changelog">Show all</a></p>
      </div>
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
      {items.length > 0 && <Timeline items={items} heading="h3" />}
      <p><a href="/changelog">All updates</a></p>
    </section>
  );
}
