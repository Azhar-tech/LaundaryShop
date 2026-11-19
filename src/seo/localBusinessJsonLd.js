import {
  LOGO_URL,
  LOCATIONS,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  getGoogleRating,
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
  { name: 'Sofa Cleaning', url: `${SITE_URL}/services#sofa` },
  { name: 'Carpet Cleaning', url: `${SITE_URL}/services#carpet` },
];

function getSameAsUrls(loc) {
  const urls = [loc.gbpUrl];
  if (loc.id === 'newWay') {
    urls.push(SOCIAL_LINKS.instagram, SOCIAL_LINKS.facebook);
  }
  const filled = urls.filter(Boolean);
  return filled.length ? filled : undefined;
}

/** @param {'newWay' | 'pakway'} locationId */
export function getLocationJsonLd(locationId) {
  const loc = LOCATIONS[locationId];
  const pageUrl = getLocationPageUrl(loc);

  const node = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    additionalType: [
      'https://schema.org/DryCleaningOrLaundry',
      'https://schema.org/LaundryService',
    ],
    '@id': `${pageUrl}#localbusiness`,
    name: loc.gbpName || loc.name,
    alternateName: loc.alternateName,
    description: `${loc.gbpName || loc.name} — ${loc.primaryCategory.toLowerCase()} and ${loc.secondaryCategory.toLowerCase()} at ${loc.areaLabel}, Islamabad. Book on WhatsApp or walk in daily ${loc.hoursShort}.`,
    url: pageUrl,
    image: LOGO_URL,
    logo: LOGO_URL,
    telephone: loc.phone,
    // Only New Way has a confirmed price list; its range comes from that list.
    priceRange: loc.id === PRICE_SHOP_ID ? getPriceRangeLabel() : '$$',
    parentOrganization: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.streetAddress,
      addressLocality: loc.addressLocality,
      addressRegion: loc.addressRegion,
      postalCode: loc.postalCode,
      addressCountry: loc.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: loc.latitude,
      longitude: loc.longitude,
    },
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
      { '@type': 'AdministrativeArea', name: 'Rawalpindi' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Laundry & dry cleaning services',
      itemListElement: CORE_SERVICES.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          url: service.url,
        },
      })),
    },
  };

  if (loc.foundingDate) node.foundingDate = loc.foundingDate;
  else if (loc.sinceYear) node.foundingDate = String(loc.sinceYear);

  const contactPoints = [
    {
      '@type': 'ContactPoint',
      telephone: loc.phone,
      contactType: 'customer service',
      areaServed: 'PK',
      availableLanguage: ['en', 'ur'],
    },
  ];
  if (loc.phoneSecondary) {
    contactPoints.push({
      '@type': 'ContactPoint',
      telephone: loc.phoneSecondary,
      contactType: 'customer service',
      areaServed: 'PK',
      availableLanguage: ['en', 'ur'],
    });
  }
  node.contactPoint = contactPoints;

  const sameAs = getSameAsUrls(loc);
  if (sameAs) node.sameAs = sameAs;
  if (loc.gbpUrl) node.hasMap = loc.gbpUrl;
  const googleRating = getGoogleRating(loc);
  if (googleRating) {
    node.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: googleRating.ratingValue,
      reviewCount: googleRating.reviewCount,
      bestRating: '5',
      worstRating: '1',
    };
  }

  // Review markup mirrors the reviews shown on the F-10 page. New Way only.
  if (loc.id === PRICE_SHOP_ID && REVIEWS.length) {
    node.review = REVIEWS.map((review) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: review.author },
      reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: 5, worstRating: 1 },
      reviewBody: review.text,
      itemReviewed: { '@id': `${pageUrl}#localbusiness` },
    }));
  }

  return node;
}

/**
 * sameAs for the umbrella brand: Google Maps/GBP listings, Facebook and WhatsApp chat links
 * always come from constants.js. Instagram, Bing and Apple appear only once their URL is filled in.
 */
function getOrganizationSameAs() {
  const locations = Object.values(LOCATIONS);
  const urls = [
    ...locations.map((loc) => loc.gbpUrl),
    SOCIAL_LINKS.facebook,
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.bing,
    SOCIAL_LINKS.apple,
    ...locations.map((loc) => getWhatsAppProfileUrl(loc)),
  ];
  return [...new Set(urls.filter(Boolean))];
}

/** Organization node shared by the homepage graph and the About page (same @id). */
export function getOrganizationNode() {
  const locations = Object.values(LOCATIONS);
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    subOrganization: locations.map((loc) => ({
      '@type': 'LocalBusiness',
      name: loc.name,
      url: getLocationPageUrl(loc),
      telephone: loc.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: loc.streetAddress,
        addressLocality: loc.addressLocality,
        addressCountry: loc.addressCountry,
      },
    })),
  };
  const sameAs = getOrganizationSameAs();
  if (sameAs.length) organization.sameAs = sameAs;
  return organization;
}

/** Organization + both locations for homepage. */
export function getOrganizationJsonLd() {
  const locations = Object.values(LOCATIONS);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      getOrganizationNode(),
      ...locations.map((loc) => {
        const summary = getLocationJsonLd(loc.id);
        // Keep AggregateRating on the shop page, where the Google score is shown.
        delete summary.aggregateRating;
        delete summary.review;
        return {
          ...summary,
          '@id': `${getLocationPageUrl(loc)}#localbusiness-summary`,
        };
      }),
    ],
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
