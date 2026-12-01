import { CONTENT_UPDATED, LOCATIONS, SITE_NAME, SITE_URL } from './constants.js';
import { formatPkr, getPriceItem } from '../content/prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

const price = (categoryId, itemId) => formatPkr(getPriceItem(categoryId, itemId).price);

export const TITLE_SUFFIX = ` | ${SITE_NAME}`;

/**
 * Sitemap <lastmod> is the date a page's main content last changed. Set it per page by hand
 * when you edit that page's copy. Pages without one fall back to CONTENT_UPDATED.
 */
const CHANGED_2026_12_01 = '2026-12-01';

/**
 * @param {string} path
 * @param {string} title title without the site-name suffix, or the whole title when `exact`
 * @param {string} description 120–155 characters, offer first
 * @param {{ keywords?: string, lastmod?: string, exact?: boolean }} [extra]
 */
function entry(path, title, description, extra = {}) {
  return {
    path,
    title,
    exactTitle: extra.exact ? title : `${title}${TITLE_SUFFIX}`,
    description,
    canonical: `${SITE_URL}${path === '/' ? '/' : path}`,
    lastmod: extra.lastmod || CONTENT_UPDATED,
    keywords: extra.keywords,
  };
}

/** Static-route SEO copy. Full titles must stay ≤ 60 characters; descriptions 120–155. */
export const PAGE_META = {
  '/': entry(
    '/',
    'Dry Cleaning & Laundry Islamabad | Free Pickup – New Way',
    `Free pickup, no minimum order. Dry cleaning, laundry and steam press from New Way, F-10 Islamabad, since ${NW.sinceYear}. Open ${NW.hoursShort} daily.`,
    { exact: true, lastmod: CHANGED_2026_12_01, keywords: 'dry cleaning Islamabad, laundry Islamabad, New Way F-10, laundry pickup Islamabad' },
  ),
  '/about': entry(
    '/about',
    'About New Way Dry Cleaners',
    `Free pickup from a family-run dry cleaner: New Way has served F-10 Idrees Market since ${NW.sinceYear}. Dry cleaning, laundry and steam press, open daily.`,
    { lastmod: CHANGED_2026_12_01, keywords: 'New Way Dry Cleaners about, Idrees Market F-10' },
  ),
  '/blog': entry(
    '/blog',
    'Laundry & Dry Cleaning Tips',
    'Free pickup tips and guides from New Way F-10: wash-and-fold, dry cleaning suits, pickup areas and seasonal offers for Islamabad homes.',
    { lastmod: CHANGED_2026_12_01, keywords: 'laundry blog Islamabad, dry cleaning tips' },
  ),
  '/contact': entry(
    '/contact',
    'Contact New Way Dry Cleaners F-10',
    `Book free pickup on WhatsApp ${NW.phoneDisplay}, or walk in at Idrees Market, F-10. New Way is open ${NW.hoursShort} daily. No minimum order in Islamabad.`,
    { lastmod: CHANGED_2026_12_01, keywords: 'New Way contact, book laundry pickup Islamabad' },
  ),
  '/services': entry(
    '/services',
    'Dry Cleaning & Laundry Prices Islamabad',
    `Free pickup and delivery. Shirts ${price('shirts-pants', 'shirt')}, shalwar kameez from ${price('shalwar-kameez', 'wash-press')}, pant coat ${price('winter-wear', 'pant-coat')}, sofas from ${price('sofa', 'per-seat')} a seat at New Way.`,
    { lastmod: CHANGED_2026_12_01, keywords: 'dry cleaning prices Islamabad, laundry prices Islamabad, steam press, sofa cleaning price' },
  ),
  '/new-way-dry-cleaners-f10': entry(
    '/new-way-dry-cleaners-f10',
    'New Way Dry Cleaners F-10',
    `Free pickup, no minimum. New Way Dry Cleaners and Steam Press, Street 11A, Idrees Market, F-10. Open ${NW.hoursShort} daily. Call ${NW.phoneDisplay}.`,
    { lastmod: CHANGED_2026_12_01, keywords: 'New Way dry cleaners F-10, Idrees Market laundry Islamabad' },
  ),
  '/pak-way-dry-cleaners-g15': entry(
    '/pak-way-dry-cleaners-g15',
    'Pakway Dry Cleaners G-15 Islamabad | Free Pickup',
    `Free pickup in G-13 to G-16. Pakway Dry Cleaners, Century Mall Plaza, G-15 Markaz: dry cleaning, laundry, steam press. Open ${PW.hoursShort} daily.`,
    { exact: true, lastmod: CHANGED_2026_12_01, keywords: 'Pakway dry cleaners G-15, Century Mall Plaza laundry' },
  ),
  '/laundry-service-islamabad': entry(
    '/laundry-service-islamabad',
    'Wash & Fold Pickup Islamabad',
    'Free pickup and delivery, no minimum order. Wash-and-fold laundry from New Way F-10: sorted, washed and folded, usually back within 24 hours.',
    { lastmod: CHANGED_2026_12_01, keywords: 'laundry service Islamabad, wash and fold, laundry pickup Islamabad' },
  ),
  '/dry-cleaning-islamabad': entry(
    '/dry-cleaning-islamabad',
    'Dry Cleaning & Dry Cleaners Islamabad | Free Pickup',
    `Free pickup. Dry cleaning in Islamabad from ${price('shirts-pants', 'shirt')} a shirt and ${price('winter-wear', 'pant-coat')} a pant coat. Suits, bridal, and same-day if booked by 5pm.`,
    { exact: true, lastmod: CHANGED_2026_12_01, keywords: 'dry cleaning Islamabad, dry cleaners Islamabad, suit dry cleaning, bridal dry cleaning' },
  ),
  '/ironing-service-islamabad': entry(
    '/ironing-service-islamabad',
    'Ironing & Steam Press Islamabad',
    'Free pickup for ironing and steam press in Islamabad. Office shirts, kameez and uniforms finished on commercial presses at New Way F-10.',
    { lastmod: CHANGED_2026_12_01, keywords: 'ironing service Islamabad, steam press pickup' },
  ),
  '/laundry-near-me-islamabad': entry(
    '/laundry-near-me-islamabad',
    'Laundry Near Me Islamabad Pickup',
    `Free doorstep pickup, no minimum order. Laundry near you: New Way, F-10 Idrees Market, open ${NW.hoursShort}. In G-13 to G-16? Pakway, G-15.`,
    { lastmod: CHANGED_2026_12_01, keywords: 'laundry near me Islamabad, laundry shop near me, dhobi pickup' },
  ),
  '/dry-cleaners-near-me-islamabad': entry(
    '/dry-cleaners-near-me-islamabad',
    'Dry Cleaners Near Me – F-10 & G-15',
    `Free pickup from dry cleaners near you: New Way, F-10 Idrees Market, open ${NW.hoursShort} daily. In G-13 to G-16? Pakway, G-15 Markaz.`,
    { lastmod: CHANGED_2026_12_01, keywords: 'dry cleaners near me Islamabad, F-10 dry cleaners, G-15 dry cleaners' },
  ),
  '/sofa-cleaning-islamabad': entry(
    '/sofa-cleaning-islamabad',
    `Sofa Cleaning Islamabad at Home | From Rs ${getPriceItem('sofa', 'per-seat').price} a Seat`,
    `Sofa cleaning at your home in Islamabad from ${price('sofa', 'per-seat')} a seat; 5-seater set ${price('sofa', 'five-seater')}. Steam and shampoo extraction by New Way F-10.`,
    { exact: true, lastmod: CHANGED_2026_12_01, keywords: 'sofa cleaning Islamabad, sofa dry cleaners near me, sofa shampoo Islamabad' },
  ),
  '/carpet-cleaning-islamabad': entry(
    '/carpet-cleaning-islamabad',
    'Carpet Cleaning Islamabad | Rug Washing, Free Pickup',
    `Free pickup. Carpet and rug washing in Islamabad from ${price('carpet', 'per-sq-ft')} per sq ft: shampooed, sun-dried and delivered back by New Way F-10.`,
    { exact: true, lastmod: CHANGED_2026_12_01, keywords: 'carpet cleaning Islamabad, carpet washing Islamabad, rug cleaning' },
  ),
  '/blanket-quilt-cleaning-islamabad': entry(
    '/blanket-quilt-cleaning-islamabad',
    'Blanket & Razai Cleaning Islamabad | 5th Blanket Free',
    `Blanket washing ${price('blanket-quilt', 'blanket')} each, 5th blanket free, with free pickup in Islamabad. Razai and quilt cleaning too, from New Way F-10.`,
    { exact: true, lastmod: CHANGED_2026_12_01, keywords: 'blanket washing Islamabad, razai cleaning, quilt dry cleaning' },
  ),
  '/pickup-areas': entry(
    '/pickup-areas',
    'Free Laundry Pickup Areas in Islamabad | New Way',
    'Free pickup, no minimum order. See every Islamabad sector New Way F-10 collects from, plus G-13 to G-16 served by our sister shop Pakway.',
    { exact: true, lastmod: CHANGED_2026_12_01, keywords: 'laundry pickup areas Islamabad, dry cleaning pickup F-10 F-11 E-11' },
  ),
  '/404': entry(
    '/404',
    'Page not found',
    `That page is not on LaundryCare.pk. Book free pickup on WhatsApp ${NW.phoneDisplay}, or head back to the New Way homepage to find a service.`,
  ),
};

export function getPageMeta(path) {
  return PAGE_META[path] || null;
}
