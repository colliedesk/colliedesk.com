// The changelog, one entry per change, laid out like claude.com/changelog: the title and the area filter in
// a side column, the entries grouped by day on a vertical timeline. A day has one dot and its date, which
// stick under the header while its entries scroll by; every entry after the first of a day gets a hollow
// dot. Each /changelog/<slug> page puts its date, title, summary and tags in a column beside the body and
// shows the entries before it on the same timeline. The filter is links (/changelog?area=inbox);
// public/changelog-filter.js hides the other entries and days and lights the day being read. Without it
// every entry shows.
import { AREAS, STAGES, type Area } from '../lib/changelog';
import { renderInline } from '../lib/markdown';
import type { ChangelogItem } from '../lib/page';

export const shortDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' });

const Stage = ({ item }: { item: ChangelogItem }) =>
  item.stage ? <span className={`changelog-tag changelog-stage changelog-stage-${item.stage}`}>{STAGES[item.stage]}</span> : null;

const AreaTag = ({ area }: { area: Area }) => <a className="changelog-tag" href={`/changelog?area=${area}`}>{AREAS[area]}</a>;

function Tags({ item }: { item: ChangelogItem }) {
  return (
    <p className="changelog-tags">
      <Stage item={item} />
      {item.areas.map((a) => <AreaTag key={a} area={a} />)}
    </p>
  );
}

type Level = 'h2' | 'h3';

function Entry({ item, heading: Heading }: { item: ChangelogItem; heading: Level }) {
  return (
    <li className="changelog-entry" data-areas={item.areas.join(' ')} data-date={item.date}>
      <div className="changelog-post">
        <span className="changelog-post-date" aria-hidden="true">{shortDate(item.date)}</span>
        <Heading className="changelog-title"><a href={`/changelog/${item.slug}`}>{item.title}</a></Heading>
        <p className="changelog-summary">{item.summary}</p>
        <Tags item={item} />
      </div>
    </li>
  );
}

function Feed({ items, heading }: { items: readonly ChangelogItem[]; heading: Level }) {
  const days: ChangelogItem[][] = [];
  for (const item of items) {
    if (days.at(-1)?.[0]?.date === item.date) days.at(-1)!.push(item);
    else days.push([item]);
  }
  return (
    <div className="changelog-feed">
      {days.map((day, i) => (
        <section key={day[0]!.date} className={i === 0 ? 'changelog-day is-latest' : 'changelog-day'} data-date={day[0]!.date}>
          <p className="changelog-when"><i aria-hidden="true"></i><time dateTime={day[0]!.date}>{shortDate(day[0]!.date)}</time></p>
          <ol className="changelog-posts">{day.map((item) => <Entry key={item.slug} item={item} heading={heading} />)}</ol>
        </section>
      ))}
    </div>
  );
}

const Chevron = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M16.13 6.16a.5.5 0 0 1 .74.68l-6.5 7a.5.5 0 0 1-.74 0l-6.5-7a.5.5 0 0 1 .74-.68L10 12.77l6.13-6.6Z" />
  </svg>
);

export function ChangelogList({ items, h1, lede }: { items: readonly ChangelogItem[]; h1: string; lede: string }) {
  const used = (Object.keys(AREAS) as Area[]).filter((a) => items.some((i) => i.areas.includes(a)));
  return (
    <div className="wrap changelog-page">
      <aside className="changelog-side">
        <div className="changelog-intro">
          <h1>{h1}</h1>
          <p className="changelog-lede" dangerouslySetInnerHTML={{ __html: renderInline(lede) }} />
        </div>
        <div className="changelog-controls">
          <p className="changelog-filter-head">Filter</p>
          <details className="changelog-filter">
            <summary>Area<Chevron /></summary>
            <nav className="changelog-checks" aria-label="Show one area">
              {used.map((a) => <a key={a} href={`/changelog?area=${a}`} data-area={a}>{AREAS[a]}</a>)}
            </nav>
          </details>
        </div>
      </aside>
      <div className="changelog-main">
        <Feed items={items} heading="h2" />
        <p className="changelog-empty" hidden>No entries in this area yet. <a href="/changelog">Show all</a></p>
      </div>
    </div>
  );
}

/** The column beside an entry's body: date and stage, title, summary, then its areas and guides. */
export function ChangelogEntryHead({ item, h1 }: { item: ChangelogItem; h1: string }) {
  return (
    <header className="changelog-post-head">
      <div className="changelog-post-intro">
        <p className="changelog-kicker"><Stage item={item} /><time dateTime={item.date}>{shortDate(item.date)}</time></p>
        <h1>{h1}</h1>
        <p className="changelog-post-lead">{item.summary}</p>
      </div>
      <dl className="changelog-meta">
        <div><dt>Area</dt><dd className="changelog-tags">{item.areas.map((a) => <AreaTag key={a} area={a} />)}</dd></div>
        {item.docs.length > 0 && (
          <div><dt>Guides</dt><dd><ul>{item.docs.map((d) => <li key={d.href}><a href={d.href}>{d.label}</a></li>)}</ul></dd></div>
        )}
      </dl>
    </header>
  );
}

export function EarlierUpdates({ items }: { items: readonly ChangelogItem[] }) {
  return (
    <section className="changelog-earlier" aria-labelledby="earlier-updates">
      <div className="changelog-earlier-lead">
        <h2 id="earlier-updates">Earlier updates</h2>
        <p><a href="/changelog">All updates</a></p>
      </div>
      {items.length > 0 && <Feed items={items} heading="h3" />}
    </section>
  );
}
