import type { APIRoute } from 'astro';
import { changelogItems } from '../data/pages/changelog';
import { changelogRss } from '../lib/feeds';

export const GET: APIRoute = () => new Response(changelogRss(changelogItems()), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
