/** Canonical public site (www, HTTPS, no trailing slash on paths). */
export const SITE_URL = 'https://www.laundrycare.pk';

/**
 * ISO date the page copy was last reviewed. Bump by hand when page content changes.
 * Drives the visible "Last updated" line, dateModified in JSON-LD and sitemap lastmod.
 */
export const CONTENT_UPDATED = '2026-12-01';

export {
  PRICES_UPDATED,
  PRICES_UPDATED_LABEL,
  PRICE_CATEGORIES,
  PRICE_CURRENCY,
  PRICE_SHOP_ID,
} from '../content/prices.js';

/** Public price list (New Way F-10 prices). Sofa, carpet and special pieces are still quoted on WhatsApp. */
export const PRICE_LIST_URL = `${SITE_URL}/services#prices`;

export const LOGO_URL = `${SITE_URL}/logo.webp`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.webp`;
export const DEFAULT_OG_IMAGE_ALT = 'Inside New Way Dry Cleaners, F-10 Islamabad: clothes being pressed beside garments in covers';

export const DEFAULT_LOCALE = 'en_PK';

/** Umbrella brand for header, og:site_name, and homepage meta. */
export const SITE_NAME = 'LaundryCare.pk';

/** Social profile URLs for footer links and schema sameAs. */
export const SOCIAL_LINKS = {
  instagram: '', // TODO: paste Instagram profile URL
  facebook: 'https://www.facebook.com/profile.php?id=61555667625168',
  bing: '', // TODO(owner): paste the Bing Places listing URL once it exists
  apple: '', // TODO(owner): paste the Apple Business Connect / Maps listing URL once it exists
};

const SHARED_ADDRESS = {
  addressLocality: 'Islamabad',
  addressRegion: 'ICT',
  postalCode: '44000',
  addressCountry: 'PK',
};

/** @typedef {'newWay' | 'pakway'} LocationId */

function clockLabel(hhmm, { compact = false } = {}) {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour12 = h % 12 || 12;
  if (compact && m === 0) return `${hour12}${suffix}`;
  return `${hour12}:${String(m).padStart(2, '0')}${suffix}`;
}

function hoursCopy(opens, closes) {
  return {
    hoursShort: `${clockLabel(opens, { compact: true })}–${clockLabel(closes, { compact: true })}`,
    hoursLabel: `Open ${clockLabel(opens)} – ${clockLabel(closes)}, daily`,
    hoursCard: `Every day, ${clockLabel(opens)} – ${clockLabel(closes)}`,
  };
}

const NEW_WAY_HOURS = hoursCopy('08:00', '23:00');
const PAKWAY_HOURS = hoursCopy('08:00', '21:00');

/**
 * Business details. Google Business Profile is the source of truth: name, address, phone and
 * hours here must match each GBP listing word for word. Every page, the footer, llms.txt and the
 * JSON-LD read from this object, so fix details here and nowhere else.
 */
export const LOCATIONS = {
  newWay: {
    id: 'newWay',
    slug: 'new-way-dry-cleaners-f10',
    name: 'New Way Dry Cleaners',
    gbpName: 'New Way Dry Cleaners and Steam Press',
    alternateName: 'LaundryCare.pk',
    primaryCategory: 'Dry cleaner',
    secondaryCategory: 'Laundry',
    phone: '+923235557878',
    phoneDisplay: '0323 5557878',
    whatsappText: 'Hi New Way, I would like a quote.',
    plusCode: 'MXVX+VV3',
    streetAddress: 'Street 11A, F-10/2, Idrees Market, F-10',
    areaLabel: 'F-10 Idrees Market',
    addressLine1: 'Street 11A, F-10/2, Idrees Market',
    addressLine2: 'F-10, Islamabad 44000',
    fullAddress: 'Street 11A, F-10/2, Idrees Market, F-10, Islamabad 44000',
    latitude: 33.6949006,
    longitude: 72.9994665,
    hasGeo: true,
    gbpUrl:
      'https://www.google.com/maps/place/New+Way+Dry+Cleaners+and+Steam+Press/@33.6949006,72.9994665,17z/data=!4m6!3m5!1s0x38dfbf5434d68ef5:0xc87be616ccd3ac10!8m2!3d33.6949006!4d72.9994665!16s%2Fg%2F11t71shhxb',
    sinceYear: 1990,
    foundingDate: '1990-02-01',
    opens: '08:00',
    closes: '23:00',
    ...NEW_WAY_HOURS,
    /** Shown as text with a link to Google. Never emitted as aggregateRating in JSON-LD. */
    googleRating: { ratingValue: '5.0', reviewCount: '7' },
    pickupAreaList: ['F-6', 'F-7', 'F-8', 'F-9', 'F-10', 'F-11', 'E-11', 'G-9', 'G-10', 'Bahria Town', 'DHA'],
    pickupAreas: 'F-6, F-7, F-8, F-9, F-10, F-11, E-11, G-9, G-10, Bahria Town and DHA',
    ...SHARED_ADDRESS,
  },
  pakway: {
    id: 'pakway',
    slug: 'pak-way-dry-cleaners-g15',
    name: 'Pakway Dry Cleaners',
    gbpName: 'Pakway Dry Cleaners',
    alternateName: 'LaundryCare.pk',
    primaryCategory: 'Dry cleaner',
    secondaryCategory: 'Laundry',
    phone: '+923495963359',
    phoneDisplay: '0349 5963359',
    whatsappText: 'Hi Pakway, I would like to book a pickup. My area is: ',
    plusCode: '', // TODO(owner): paste the Pakway plus code from Google Maps
    streetAddress: 'Shop No. 16, Basement, Century Mall Plaza, G-15 Markaz',
    areaLabel: 'G-15 Markaz',
    addressLine1: 'Shop No. 16, Basement, Century Mall Plaza',
    addressLine2: 'G-15 Markaz, Islamabad',
    fullAddress: 'Shop No. 16, Basement, Century Mall Plaza, G-15 Markaz, Islamabad',
    // TODO(owner): confirm the exact pin from Google Maps. Until then the map and directions
    // search by address and the JSON-LD leaves out geo.
    latitude: null,
    longitude: null,
    hasGeo: false,
    // TODO(owner): paste the Pakway Google Maps share link
    gbpUrl: '',
    sinceYear: null,
    foundingDate: '',
    opens: '08:00',
    closes: '21:00',
    ...PAKWAY_HOURS,
    googleRating: null,
    pickupAreaList: ['G-13', 'G-14', 'G-15', 'G-16'],
    pickupAreas: 'G-13, G-14, G-15 and G-16',
    ...SHARED_ADDRESS,
    postalCode: '', // not on the GBP listing; left out rather than guessed
  },
};

/** @param {LocationId} locationId */
export function getLocation(locationId) {
  return LOCATIONS[locationId];
}

/** Spoken hours (e.g. compact opens–closes) derived from the shop's opens/closes. */
export function hoursToWords(loc) {
  return loc.hoursShort.replace('–', ' to ');
}

/** Visible Google score (text only, never schema), or null when there is none to show. */
export function getGoogleRating(loc) {
  const rating = loc.googleRating;
  if (!rating?.ratingValue || !rating?.reviewCount) return null;
  return rating;
}

/** "5.0 on Google, 7 reviews" — the one wording used everywhere the score appears. */
export function googleRatingText(loc) {
  const rating = getGoogleRating(loc);
  return rating ? `${rating.ratingValue} on Google, ${rating.reviewCount} reviews` : '';
}

/** @param {import('./constants.js').LOCATIONS.newWay} loc */
export function getLocationPagePath(loc) {
  return `/${loc.slug}`;
}

/** @param {import('./constants.js').LOCATIONS.newWay} loc */
export function getLocationPageUrl(loc) {
  return `${SITE_URL}${getLocationPagePath(loc)}`;
}

/** @param {import('./constants.js').LOCATIONS.newWay} loc */
export function getLocationMapsDirectionsUrl(loc) {
  const destination = loc.hasGeo
    ? `${loc.latitude},${loc.longitude}`
    : encodeURIComponent(`${loc.gbpName}, ${loc.fullAddress}`);
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

function mapsQuery(loc) {
  return loc.hasGeo
    ? `${loc.latitude},${loc.longitude}`
    : encodeURIComponent(`${loc.gbpName}, ${loc.fullAddress}`);
}

/** @param {import('./constants.js').LOCATIONS.newWay} loc */
export function getLocationMapsSearchUrl(loc) {
  return loc.gbpUrl || `https://www.google.com/maps/search/?api=1&query=${mapsQuery(loc)}`;
}

/** @param {import('./constants.js').LOCATIONS.newWay} loc */
export function getLocationMapsEmbedUrl(loc) {
  return `https://maps.google.com/maps?q=${mapsQuery(loc)}&z=17&output=embed`;
}

/** @param {import('./constants.js').LOCATIONS.newWay} loc */
export function getWhatsAppUrl(loc, text = loc.whatsappText) {
  const digits = loc.phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Prefilled message on every "Book pickup" button. */
export const BOOKING_MESSAGE = "Hi, I'd like to book a pickup. My area is: ";

/** Every "Book pickup" button opens WhatsApp to New Way with BOOKING_MESSAGE. */
export function getBookingUrl() {
  return getWhatsAppUrl(LOCATIONS.newWay, BOOKING_MESSAGE);
}

/** Note shown once below every price block (see components/PriceNote.jsx). */
export const PRICE_NOTE =
  "Prices shown are our standard rates. The final price can vary with fabric, size, condition and quantity, and regular customers, bulk orders and businesses may get special rates. We'll confirm your final price on WhatsApp before we start.";

export const QUOTE_CTA = 'Need a special or bulk rate? Get a quote on WhatsApp';
export const QUOTE_MESSAGE = "Hi, I'd like a quote for a special/bulk rate.";

/** WhatsApp link for a special or bulk rate quote. New Way unless another shop is passed. */
export function getQuoteUrl(loc = LOCATIONS.newWay) {
  return getWhatsAppUrl(loc, QUOTE_MESSAGE);
}

/** Plain wa.me chat URL (no prefilled text) for schema sameAs. */
export function getWhatsAppProfileUrl(loc) {
  return `https://wa.me/${loc.phone.replace(/\D/g, '')}`;
}

/** Backward-compatible alias — primary legacy references use New Way F10. */
export const BUSINESS = LOCATIONS.newWay;

export const MAPS_DIRECTIONS_URL = getLocationMapsDirectionsUrl(LOCATIONS.newWay);
export const MAPS_SEARCH_URL = getLocationMapsSearchUrl(LOCATIONS.newWay);
export const MAPS_EMBED_URL = getLocationMapsEmbedUrl(LOCATIONS.newWay);
export const GBP_URL = LOCATIONS.newWay.gbpUrl || MAPS_SEARCH_URL;
