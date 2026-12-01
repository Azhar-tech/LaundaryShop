import {
  LOGO_URL,
  LOCATIONS,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  getLocationPageUrl,
  getWhatsAppProfileUrl,
} from './constants.js';
import { PRICE_SHOP_ID, getPriceRangeLabel } from '../content/prices.js';
import { REVIEWS } from '../content/reviews.js';

const DAYS_ALL = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const CORE_SERVICES = [
  { name: 'Dry Cleaning', url: `${SITE_URL}/dry-cleaning-islamabad` },
  { name: 'Wash & Fold', url: `${SITE_URL}/laundry-service-islamabad` },
  { name: 'Steam Press & Ironing', url: `${SITE_URL}/ironing-service-islamabad` },
  { name: 'Sofa Cleaning', url: `${SITE_URL}/sofa-cleaning-islamabad` },
  { name: 'Carpet Cleaning', url: `${SITE_URL}/carpet-cleaning-islamabad` },
  { name: 'Blanket & Quilt Cleaning', url: `${SITE_URL}/blanket-quilt-cleaning-islamabad` },
];

/** "Mo-Su 08:00-23:00" */
function openingHoursText(loc) {
  return `Mo-Su ${loc.opens}-${loc.closes}`;
}

function getSameAsUrls(loc) {
  const urls = [loc.gbpUrl];
  if (loc.id === 'newWay') {
    urls.push(SOCIAL_LINKS.instagram, SOCIAL_LINKS.facebook);
  }
  const filled = urls.filter(Boolean);
  return filled.length ? filled : undefined;
}

/**
 * DryCleaningOrLaundry node for one shop, built only from LOCATIONS (the GBP details).
 * Never carries aggregateRating: Google treats self-published ratings as self-serving.
 * Pakway gets no Offer, price or priceRange until its prices are confirmed.
 *
 * @param {'newWay' | 'pakway'} locationId
 */
export function getLocationJsonLd(locationId) {
  const loc = LOCATIONS[locationId];
  const pageUrl = getLocationPageUrl(loc);
  const isPriceShop = loc.id === PRICE_SHOP_ID;

  const address = {
    '@type': 'PostalAddress',
    streetAddress: loc.streetAddress,
    addressLocality: loc.addressLocality,
    addressRegion: loc.addressRegion,
    addressCountry: loc.addressCountry,
  };
  if (loc.postalCode) address.postalCode = loc.postalCode;

  const node = {
    '@context': 'https://schema.org',
    '@type': 'DryCleaningOrLaundry',
    '@id': `${pageUrl}#localbusiness`,
    name: loc.gbpName,
    description: `${loc.gbpName}: dry cleaning, laundry and steam press at ${loc.areaLabel}, Islamabad, with free pickup in ${loc.pickupAreas}. Open daily ${loc.hoursShort}.`,
    url: pageUrl,
    image: LOGO_URL,
    logo: LOGO_URL,
    telephone: loc.phone,
    address,
    openingHours: openingHoursText(loc),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: DAYS_ALL,
        opens: loc.opens,
        closes: loc.closes,
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Islamabad' },
      ...loc.pickupAreaList.map((area) => ({ '@type': 'Place', name: `${area}, Islamabad` })),
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: loc.phone,
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['en', 'ur'],
      },
    ],
  };

  if (loc.hasGeo) {
    node.geo = { '@type': 'GeoCoordinates', latitude: loc.latitude, longitude: loc.longitude };
  }
  if (isPriceShop) {
    node.priceRange = getPriceRangeLabel();
    node.parentOrganization = { '@id': `${SITE_URL}/#organization` };
    node.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Laundry & dry cleaning services',
      itemListElement: CORE_SERVICES.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: { '@type': 'Service', name: service.name, url: service.url },
      })),
    };
  }
  if (loc.foundingDate) node.foundingDate = loc.foundingDate;
  else if (loc.sinceYear) node.foundingDate = String(loc.sinceYear);

  const sameAs = getSameAsUrls(loc);
  if (sameAs) node.sameAs = sameAs;
  if (loc.gbpUrl) node.hasMap = loc.gbpUrl;

  // Review markup mirrors the reviews shown on the F-10 page. New Way only.
  if (isPriceShop && REVIEWS.length) {
    node.review = REVIEWS.map((review) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: review.author },
      reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: 5, worstRating: 1 },
      reviewBody: review.text,
    }));
  }

  return node;
}

/** sameAs for the brand: New Way's Google listing, Facebook, WhatsApp, and any filled-in profiles. */
function getOrganizationSameAs() {
  const nw = LOCATIONS.newWay;
  const urls = [
    nw.gbpUrl,
    SOCIAL_LINKS.facebook,
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.bing,
    SOCIAL_LINKS.apple,
    getWhatsAppProfileUrl(nw),
  ];
  return [...new Set(urls.filter(Boolean))];
}

/** Organization node shared by the homepage graph and the About page (same @id). New Way only. */
export function getOrganizationNode() {
  const nw = LOCATIONS.newWay;
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    telephone: nw.phone,
    subOrganization: { '@id': `${getLocationPageUrl(nw)}#localbusiness` },
  };
  const sameAs = getOrganizationSameAs();
  if (sameAs.length) organization.sameAs = sameAs;
  return organization;
}

/** Homepage graph: the brand plus New Way's DryCleaningOrLaundry node (same @id as the shop page). */
export function getOrganizationJsonLd() {
  const shop = getLocationJsonLd('newWay');
  delete shop['@context'];
  // Review markup stays on the shop page, where the reviews are shown.
  delete shop.review;
  return {
    '@context': 'https://schema.org',
    '@graph': [getOrganizationNode(), shop],
  };
}

/** Home > shop page breadcrumb. */
export function getLocationBreadcrumbJsonLd(locationId) {
  const loc = LOCATIONS[locationId];
  const pageUrl = getLocationPageUrl(loc);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: loc.name, item: pageUrl },
    ],
  };
}

/** @deprecated Use getLocationJsonLd('newWay') or getOrganizationJsonLd */
export function getLocalBusinessJsonLd() {
  return getLocationJsonLd('newWay');
}
