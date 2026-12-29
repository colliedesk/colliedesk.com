// Retired pages and mistyped published addresses, and where they point. The site is served by GitHub Pages, which cannot answer
// with a 301, so Astro writes each source as a page with an instant meta refresh and a canonical
// link to the target; search engines treat that as a permanent move. scripts/check.mjs verifies each
// entry and keeps the sources out of the sitemap and llms.txt.
export const REDIRECTS = {
  // A table of competitor prices; Colliedesk states its own price on /pricing only.
  '/helpdesk-flat-pricing': '/pricing',
  // Never pages: addresses printed in published videos and social posts.
  '/migrate-freshdesk': '/migrate/freshdesk',
  '/vs-freshdesk': '/vs/freshdesk',
};
