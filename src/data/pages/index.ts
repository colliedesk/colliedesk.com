// Every page of the site, in llms.txt and sitemap order.
import type { Page } from '../../lib/page';
import about from './about';
import audit from './audit';
import { changelogPages } from './changelog';
import compare from './compare';
import freshdeskAlternative from './freshdesk-alternative';
import zendeskAlternative from './zendesk-alternative';
import freshdeskPricingHistory from './freshdesk-pricing-history';
import zendeskPricingHistory from './zendesk-pricing-history';
import helpdeskForSmallTeams from './helpdesk-for-small-teams';
import home from './home';
import migrate from './migrate';
import migrateFreshdesk from './migrate-freshdesk';
import migrateFreshdeskDoneForYou from './migrate-freshdesk-done-for-you';
import migrateFreshdeskExport from './migrate-freshdesk-export';
import migrateFreshdeskSwitch from './migrate-freshdesk-switch';
import migrateZendeskExport from './migrate-zendesk-export';
import migrateHelpScoutExport from './migrate-help-scout-export';
import helpdeskMcpServer from './helpdesk-mcp-server';
import mcpServerTooManyTools from './mcp-server-too-many-tools';
import openSource from './open-source';
import pricing from './pricing';
import privacy from './privacy';
import { docsPages, roadmapPage } from './repo-docs';
import selfHostedHelpdesk from './self-hosted-helpdesk';
import terms from './terms';
import vsChatwoot from './vs-chatwoot';
import vsFreescout from './vs-freescout';
import vsFreshdesk from './vs-freshdesk';
import vsGorgias from './vs-gorgias';
import vsGroove from './vs-groove';
import vsHappyfox from './vs-happyfox';
import vsFront from './vs-front';
import vsHelpScout from './vs-help-scout';
import vsHubspotServiceHub from './vs-hubspot-service-hub';
import vsZammad from './vs-zammad';
import vsZendesk from './vs-zendesk';
import vsZohoDesk from './vs-zoho-desk';

let cache: readonly Page[] | undefined;

// Built on first use, because the docs pages read the product checkout (PRODUCT_DIR), which
// only a build needs; astro check and the config load must work without it.
export function allPages(): readonly Page[] {
  cache ??= [
    home, pricing, migrate, migrateFreshdesk, migrateFreshdeskDoneForYou, migrateFreshdeskSwitch, migrateFreshdeskExport, migrateZendeskExport, migrateHelpScoutExport, helpdeskMcpServer, mcpServerTooManyTools, audit,
    compare, vsFreshdesk, vsZendesk, vsHelpScout, vsFront, vsZammad, vsChatwoot, vsFreescout,
    vsZohoDesk, vsHappyfox, vsGorgias, vsHubspotServiceHub, vsGroove, freshdeskAlternative, zendeskAlternative, freshdeskPricingHistory, zendeskPricingHistory, selfHostedHelpdesk, helpdeskForSmallTeams, openSource, roadmapPage(), ...changelogPages(),
    about, privacy, terms, ...docsPages(),
  ];
  return cache;
}
