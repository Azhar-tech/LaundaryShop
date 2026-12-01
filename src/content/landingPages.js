import { formatItemPrice, formatPkr, getPriceItem } from './prices.js';

const sofaFrom = formatPkr(getPriceItem('sofa', 'per-seat').price);
const carpetFrom = formatItemPrice(getPriceItem('carpet', 'per-sq-ft'));
const blanket = formatPkr(getPriceItem('blanket-quilt', 'blanket').price);

/**
 * The Islamabad service landing pages. Single source for footer links, related-page blocks,
 * the /services page links and llms.txt.
 */

/**
 * @typedef {{
 *   path: string,
 *   label: string,
 *   anchor: string,
 *   summary: string,
 *   related: [string, string],
 * }} LandingPage
 */

/** @type {LandingPage[]} */
export const LANDING_PAGES = [
  {
    path: '/laundry-service-islamabad',
    label: 'Laundry pickup Islamabad',
    anchor: 'wash and fold laundry pickup in Islamabad',
    summary: 'Wash and fold with free pickup and delivery, no minimum order.',
    related: ['/ironing-service-islamabad', '/dry-cleaning-islamabad'],
  },
  {
    path: '/dry-cleaning-islamabad',
    label: 'Dry cleaning Islamabad',
    anchor: 'dry cleaning for suits, sarees and bridal wear in Islamabad',
    summary: 'Suits, coats, bridal wear and kameez, with the full price list and same-day service.',
    related: ['/ironing-service-islamabad', '/laundry-service-islamabad'],
  },
  {
    path: '/ironing-service-islamabad',
    label: 'Ironing / steam press',
    anchor: 'ironing and steam press with free pickup',
    summary: 'Steam press and ironing for office wear, kameez and uniforms.',
    related: ['/laundry-service-islamabad', '/dry-cleaning-islamabad'],
  },
  {
    path: '/laundry-near-me-islamabad',
    label: 'Laundry near me',
    anchor: 'laundry near me in Islamabad',
    summary: 'New Way F-10 hours, map and the sectors our riders cover for laundry.',
    related: ['/laundry-service-islamabad', '/dry-cleaners-near-me-islamabad'],
  },
  {
    path: '/dry-cleaners-near-me-islamabad',
    label: 'Dry cleaners near me',
    anchor: 'dry cleaners near me in Islamabad',
    summary: 'New Way F-10 hours, map and free pickup, plus Pakway for G-13 to G-16.',
    related: ['/dry-cleaning-islamabad', '/laundry-near-me-islamabad'],
  },
  {
    path: '/sofa-cleaning-islamabad',
    label: 'Sofa cleaning Islamabad',
    anchor: 'sofa cleaning at home in Islamabad',
    summary: `Steam and shampoo extraction at your home, from ${sofaFrom} a seat.`,
    related: ['/carpet-cleaning-islamabad', '/blanket-quilt-cleaning-islamabad'],
  },
  {
    path: '/carpet-cleaning-islamabad',
    label: 'Carpet cleaning Islamabad',
    anchor: 'carpet and rug washing in Islamabad',
    summary: `Picked up, shampooed, sun-dried and delivered back, ${carpetFrom}.`,
    related: ['/sofa-cleaning-islamabad', '/blanket-quilt-cleaning-islamabad'],
  },
  {
    path: '/blanket-quilt-cleaning-islamabad',
    label: 'Blanket & quilt cleaning',
    anchor: 'blanket, razai and quilt cleaning in Islamabad',
    summary: `Blankets ${blanket} each with the 5th free, plus razais and quilts.`,
    related: ['/carpet-cleaning-islamabad', '/laundry-service-islamabad'],
  },
];

/** Not a service, but linked from every service page's "Areas served" section, the nav and the footer. */
export const PICKUP_AREAS_PATH = '/pickup-areas';

export function getLandingPage(path) {
  return LANDING_PAGES.find((page) => page.path === path) ?? null;
}
