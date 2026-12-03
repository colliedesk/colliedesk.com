// Founding on pages other than /pricing. Our price is stated on /pricing only
// (scripts/price-comparison-gate.mjs), so the hero action names the offer without a price.
import { foundingState } from './founding';
import type { NavLink } from './site';

export const FOUNDING_OPEN = foundingState().open;

/** The Founding action beside the trial in the hero; Hero shows it only while Founding is open. */
export const FOUNDING_ACTION: NavLink = { href: '/pricing', label: 'See the Founding plan' };
