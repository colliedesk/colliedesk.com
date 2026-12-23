# Weekly research and audit

Run once a week, research first. Each run opens issues from `.github/ISSUE_TEMPLATE/seo-task.yml`;
it does not write pages. Credits: stay within the owner's DataForSEO budget (OpenSEO shows the cost).

**What runs by itself.** A scheduled job on the team's agent host runs every Monday at 08:30
Vietnam time. It does step 1 as far as the data allows, the Search Console rules of step 3.2, and
step 5. It opens at most 5 `seo:improve` issues a run and never opens a second issue for the same
page and rule while one is open. It lists research candidates in the digest but files no `seo:new`
issue. Step 2, steps 3.3–3.5 and step 4 stay with an agent and the owner, starting from that digest.

## 1. Conversions (start here)

1. In PostHog (Colliedesk project), list the landing pages (`$entry_pathname`, `$host = colliedesk.com`)
   of sessions in the last 28 days that reached trial sign-up or founding checkout.
2. Note the page types that convert (vs page, migration guide, pricing history, article). Weight
   step 2 and step 3 toward those types. With no conversions yet, weight toward migration and
   price-increase intent: that is where the reader is close to buying.

`trial_started` is sent by the server and is not joined to the visitor's pageviews, but it carries
`landing_path`: the first page of colliedesk.com in the visit that ended in the sign-up
(`public/attribution.js`, kept with the ad keys). Trials by kind of landing page, internal sign-ups
left out (HogQL, a PostHog SQL insight; `none` is a trial whose visit named no page):

```sql
SELECT multiIf(
    properties.landing_path IS NULL OR properties.landing_path = '', 'none',
    properties.landing_path = '/compare' OR properties.landing_path LIKE '/vs/%', 'comparison',
    properties.landing_path LIKE '%-alternative', 'alternatives',
    properties.landing_path LIKE '/docs%' OR properties.landing_path LIKE '/migrate%'
      OR properties.landing_path LIKE '%-pricing-history' OR properties.landing_path LIKE '/blog/%'
      OR properties.landing_path IN ('/helpdesk-for-small-teams', '/self-hosted-helpdesk',
        '/helpdesk-mcp-server', '/mcp-server-too-many-tools'), 'guides and blog',
    properties.landing_path = '/', 'home',
    'other') AS landing_type,
  count() AS trials
FROM events
WHERE event = 'trial_started' AND ifNull(toString(properties.internal), '') != 'true'
  AND timestamp > now() - INTERVAL 28 DAY
GROUP BY landing_type
ORDER BY trials DESC
```

A new kind of page (a new `/vs/` or `-alternative` page falls in its kind already) adds its path to
this query. Add the `source` the admin picks at sign-up and AI-assistant visits by referrer or
`utm_source` for trials with no landing page. Founding purchases are not in PostHog.

## 2. Research: new pages (`seo:new`, at most 2 a week)

1. Search Console, last 28 days: `get_search_console_performance` with `dimensions: ['query','page']`.
   Queries with impressions but no page written for them are the first candidates.
2. Seed keywords from the reader's problems: Freshdesk price increase, renewal, export tickets,
   migrate to X, Freshdesk alternative for small teams, per-agent pricing, Freddy AI cost.
   Add questions prospects asked on X, Reddit or email this week.
3. `research_keywords` and `get_keyword_metrics` (US, en): keep keywords with intent from the reader
   above, KD the domain can reach (start under 30), and no page on this site already targeting them.
4. `get_serp_results` for each candidate: write down what the top 3 pages cover and what they miss.
   No gap you can fill with data or real steps → drop the keyword.
5. Open one issue per kept keyword, label `seo:new`, with the brief from the template.

## 3. Audit: live pages (`seo:improve`)

1. Search Console, last 28 days vs the 28 days before, `dimensions: ['page']` and `['query','page']`.
2. Open an issue for each page that:
   - has queries at position 5–20 with ≥ 50 impressions (`minPosition: 5, maxPosition: 20`);
   - lost more than 30% of clicks (from ≥ 10) or impressions (from ≥ 100);
   - has CTR under 1% at position ≤ 10 with ≥ 100 impressions (title and description do not match the query);
   - gets search traffic but no sign-ups while similar pages convert.
3. `run_site_audit` monthly: open issues for crawl, speed or markup errors.
4. `KNOWN_DEBT` in `scripts/content-qa.mjs` has one open `seo:improve` issue per rule, listing its pages.
5. A competitor changed a price (read the source on a `/vs` page older than 90 days) → issue to update it.

## 4. Patterns: every quarter (January, April, July, October)

Refresh [serp-patterns.md](serp-patterns.md) with its Refresh steps, in one `seo:improve` PR.
Each issue names its page type (a field in the template), so the writer reads the right pattern.

## 5. Digest

The weekly job comments on the pinned issue #68 `SEO weekly digest`: pages shipped, Search Console
clicks and impressions (this 28 days vs last), AI-assistant visits, trials by stated source, issues
opened, credits spent, research candidates. Five lines or fewer. No numbers without their source.
An agent that runs step 2 or steps 3.3–3.5 adds one comment on #68 with what it opened.
