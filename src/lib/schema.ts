// JSON-LD builders. Only facts from site.ts; no ratings, reviews or counts we do not have.
import { plain } from './markdown';
import { hasByline, type Faq, type JsonLd, type Page } from './page';
import { pageDate } from './page-date.mjs';
import { agentsLabel, CLOUD_PLANS, type CloudPlan, dollars, FOUNDER, NAME, ORIGIN, POSITIONING, REPO, UPDATED } from './site';

// The brand is Colliedesk; HC Labs is the company behind it. Google reads the site name from
// WebSite and the brand from Organization, and people who get a cold email search the product name.
export const organization = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: NAME,
  url: ORIGIN,
  sameAs: [REPO],
  parentOrganization: { '@type': 'Organization', name: 'HC Labs' },
});

export const website = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: NAME,
  url: `${ORIGIN}/`,
});

// plans: the Cloud plans on sale. While Founding is open that is Team 25 alone (see src/data/pages/pricing.ts).
// Only /pricing states our prices (scripts/price-comparison-gate.mjs), so other pages pass no plans and
// founding: false, which leaves the free self-hosted offer.
export const softwareApplication = ({ plans = CLOUD_PLANS, founding = true }: { plans?: readonly CloudPlan[]; founding?: boolean } = {}): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: NAME,
  url: ORIGIN,
  description: `Open-source helpdesk for small support teams. ${POSITIONING}`,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Help desk software',
  operatingSystem: 'Linux, Docker; web browser',
  softwareVersion: '1.0.0',
  license: 'https://www.gnu.org/licenses/agpl-3.0.html',
  codeRepository: REPO,
  isAccessibleForFree: true,
  author: { '@type': 'Organization', name: 'HC Labs', url: ORIGIN },
  dateModified: UPDATED,
  offers: [
    { '@type': 'Offer', name: 'Self-hosted', price: '0', priceCurrency: 'USD', description: 'Free forever, every feature, AGPL-3.0.' },
    // Only plans bought self-serve; Business is sold through a call.
    ...plans.filter((p) => !p.salesOnly).map((p) => ({
      '@type': 'Offer', name: `Colliedesk Cloud ${p.name}`, price: String(p.monthly), priceCurrency: 'USD',
      description: `${p.name} plan, per workspace per month (${dollars(p.yearly)} per year). ${agentsLabel(p)} and ${p.storage} of attachments, no per-agent fees.`,
      priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.monthly), priceCurrency: 'USD', unitText: 'workspace per month' },
    })),
    ...(founding ? [{
      '@type': 'Offer', name: 'Founding customer', price: '99', priceCurrency: 'USD',
      description: 'Per workspace every 3 months, locked for life, with free Freshdesk migration. Up to 10 agents and 20 GiB of attachments.',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: '99', priceCurrency: 'USD', unitText: 'workspace per 3 months' },
    }] : []),
  ],
});

export const faqPage = (faq: readonly Faq[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
  })),
});

type ArticleFields = Pick<Page, 'h1' | 'description' | 'path'> & Partial<Pick<Page, 'updated' | 'sourceUrl' | 'section' | 'byline'>>;

const hcLabs = { '@type': 'Organization', name: 'HC Labs', url: ORIGIN };

// The founder, as the author of the guides and the subject of /about. Facts from FOUNDER only.
export const founder = (): JsonLd => ({
  '@type': 'Person',
  name: FOUNDER.name,
  url: `${ORIGIN}${FOUNDER.path}`,
  jobTitle: 'Founder',
  worksFor: hcLabs,
});

export const profilePage = (page: Pick<Page, 'path'>): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${ORIGIN}${page.path}`,
  mainEntity: founder(),
});

export const techArticle = (page: ArticleFields): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: page.h1,
  description: page.description,
  url: `${ORIGIN}${page.path}`,
  ...(pageDate(page, UPDATED) ? { dateModified: pageDate(page, UPDATED) } : {}),
  ...(hasByline(page)
    ? { author: founder(), publisher: hcLabs }
    : { author: { '@type': 'Organization', name: 'HC Labs' } }),
  about: { '@type': 'SoftwareApplication', name: NAME },
});
