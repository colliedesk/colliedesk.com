import { HOME_EYEBROW, HOME_H1_LINES, HOME_LEDE, HOME_RISK_LINE } from '../../data/pages/home';
import { SWITCH_CALL_HREF, SWITCH_CALL_LINE, TRIAL_HREF } from '../../lib/site';

// Hero copy: the category, the promise and one primary action, the trial; teams of 11 to 100 agents
// get a call. Two actions only: a page with fewer things to do converts better (owner 2026-12-07). The note under the actions links to /pricing: the home page states no price. Home.astro places the product picture
// under it; the <img> stays out of React, whose renderer would add an image preload.
export function HeroCopy() {
  return (
    <div className="hero-copy">
      <p className="row-label">{HOME_EYEBROW}</p>
      <h1 id="hero-title">{HOME_H1_LINES.map((line, i) => <span key={line}>{i > 0 && ' '}{line}</span>)}</h1>
      <p className="lede">{HOME_LEDE}</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href={TRIAL_HREF}>Start free trial</a>{' '}
        <a className="text-link" href={SWITCH_CALL_HREF} rel="noopener">{SWITCH_CALL_LINE}</a>
      </div>
      <p className="hero-note"><a href="/pricing">See pricing <span aria-hidden="true">→</span></a><br />{HOME_RISK_LINE}</p>
    </div>
  );
}
