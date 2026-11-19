/**
 * The five Islamabad landing pages. Single source for footer links, related-page blocks,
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
    summary: 'Hand-checked, solvent-cleaned and pressed suits, sarees, coats and bridal wear.',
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
    summary: 'Which shop to use, maps and pickup areas for laundry in Islamabad.',
    related: ['/laundry-service-islamabad', '/dry-cleaners-near-me-islamabad'],
  },
  {
    path: '/dry-cleaners-near-me-islamabad',
    label: 'Dry cleaners near me',
    anchor: 'dry cleaners near me in Islamabad',
    summary: 'Both dry cleaning counters, hours, maps and free pickup.',
    related: ['/dry-cleaning-islamabad', '/laundry-near-me-islamabad'],
  },
];

export function getLandingPage(path) {
  return LANDING_PAGES.find((page) => page.path === path) ?? null;
}
