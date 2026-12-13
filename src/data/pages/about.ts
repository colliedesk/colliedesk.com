import { profilePage } from '../../lib/schema';
import type { Page } from '../../lib/page';
import { CONTACT_EMAIL, FOUNDER, REPO, SWITCH_CALL_HREF, SWITCH_CALL_LABEL } from '../../lib/site';

// The author page the byline of every guide links to. Facts only from FOUNDER (his public booking page)
// and the company details on /privacy; no titles, years or numbers that have no source.
const body = `${FOUNDER.name} is the ${FOUNDER.role}, a company in Hanoi, Vietnam. HC Labs makes Colliedesk, the open-source helpdesk. His name is on the comparison and migration guides on this site.

## Talk to him

- Moving off Freshdesk? [${SWITCH_CALL_LABEL}](${SWITCH_CALL_HREF}), or read [how the move works](/migrate/freshdesk).
- Email [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}).
- The code, the [roadmap](/roadmap) and the product decisions are public in [the repository](${REPO}).

## Spot a mistake in a guide?

Email [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}), or open an issue on [colliedesk/colliedesk.com](https://github.com/colliedesk/colliedesk.com/issues). The company details are in the [privacy policy](/privacy).`;

const page: Page = {
  path: FOUNDER.path,
  section: 'Product',
  name: `About ${FOUNDER.name}`,
  title: `${FOUNDER.name}, founder of HC Labs and Colliedesk`,
  description: `${FOUNDER.name} founded HC Labs, the Hanoi company that makes Colliedesk, and is the author named on its comparison and migration guides.`,
  summary: 'The founder named as author of the guides on this site, and how to reach him',
  eyebrow: 'About',
  h1: FOUNDER.name,
  lede: 'Founder of HC Labs and Colliedesk.',
  body,
  jsonLd: [],
};
page.jsonLd = [profilePage(page)];
export default page;
