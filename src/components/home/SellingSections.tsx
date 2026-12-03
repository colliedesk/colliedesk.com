import { DAILY, HELP_CENTER_HEADING, HELP_CENTER_LEDE, HELP_CENTER_POINTS } from '../../data/pages/home-sections';
import { SectionIntro } from './SectionIntro';

// A help center that is right, so AI answers right: what Colliedesk flags in your articles, and the
// free audit of the help center a team has today. After the migration, before the AI agent section.
export function HelpCenterSection() {
  return (
    <section aria-labelledby="help-center">
      <SectionIntro id="help-center" title={HELP_CENTER_HEADING} lede={HELP_CENTER_LEDE} />
      <ul className="sheet-row cells help-center-points">
        {HELP_CENTER_POINTS.map(([title, text, link, href]) => (
          <li key={title} className="cell">
            <h3>{title}</h3>
            <p>{text}</p>
            <a className="text-link" href={href}>{link} <span aria-hidden="true">→</span></a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// What a team uses every day, each with a crop of the product. On a phone two crops stay (the owner and
// the help center); the other four items keep their words.
function Daily() {
  return (
    <section aria-labelledby="daily">
      <SectionIntro
        id="daily"
        title="What your team uses every day already works."
        lede={<>HC Labs answers its own customers in it. Not built yet: time-based automations and macros. Freshdesk still does more there: <a href="/vs/freshdesk">read Colliedesk vs Freshdesk before you decide <span aria-hidden="true">→</span></a></>}
      />
      <ul className="sheet-row cells cells-grid daily">
        {DAILY.map(([title, text, image, alt]) => (
          <li key={title} className={`cell daily-${image}`}>
            <img src={`/daily-${image}.webp`} width="335" height="160" alt={alt} loading="lazy" decoding="async" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// The everyday basics, after the AI agent section.
export function SellingSections() {
  return <Daily />;
}
