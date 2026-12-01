/**
 * Official New Way Dry Cleaners price list (F-10 shop), in PKR.
 *
 * THE ONE FILE TO EDIT PRICES IN. It feeds every price table on the site, the Service/Offer
 * JSON-LD on /services, the price FAQ, the priceRange and llms.txt. Change a number here,
 * bump PRICES_UPDATED, and run `npm run build`.
 *
 * Item fields:
 *   price      number in PKR (omit when the price is only given on WhatsApp)
 *   from       true shows "from Rs. X" (a starting price, not a fixed one)
 *   unit       shown after the price, e.g. "per seat"
 *   priceLabel text shown instead of a number, e.g. "Price on WhatsApp"
 *
 * Pakway (G-15) shows this same list with a "Same prices as New Way" note.
 * TODO(owner): confirm Pakway charges these prices. Until then no Offer/price
 * markup is emitted for Pakway.
 */

/** ISO date the list was last confirmed. Bump this by hand whenever a price changes. */
export const PRICES_UPDATED = '2026-12-01';

export const PRICE_CURRENCY = 'PKR';

/** Shop these prices belong to (key in LOCATIONS). */
export const PRICE_SHOP_ID = 'newWay';

/**
 * @typedef {{ id: string, name: string, price?: number, from?: boolean, unit?: string, priceLabel?: string }} PriceItem
 * @typedef {{ id: string, name: string, note?: string, items: PriceItem[] }} PriceCategory
 */

export const PRICE_ON_WHATSAPP = 'Price on WhatsApp';

/** @type {PriceCategory[]} */
export const PRICE_CATEGORIES = [
  {
    id: 'shalwar-kameez',
    name: 'Shalwar Kameez',
    items: [
      { id: 'wash-press', name: 'Wash & Press', price: 200 },
      { id: 'cotton', name: 'Cotton', price: 250 },
      { id: 'dry-clean', name: 'Dry Clean', price: 300 },
    ],
  },
  {
    id: 'shirts-pants',
    name: 'Shirts & Pants',
    items: [
      { id: 'shirt', name: 'Shirt', price: 150 },
      { id: 't-shirt', name: 'T-Shirt', price: 150 },
      { id: 'pant-wash', name: 'Pant Wash', price: 200 },
      { id: 'pant-dry-clean', name: 'Pant Dry Clean', price: 300 },
      { id: 'undergarments', name: 'Undergarments', price: 60 },
    ],
  },
  {
    id: 'bedding',
    name: 'Bedding',
    items: [
      { id: 'bed-sheet-single', name: 'Bed Sheet Single', price: 200 },
      { id: 'bed-sheet-double', name: 'Bed Sheet Double', price: 250 },
      { id: 'quilt-cover', name: 'Quilt Cover', price: 300 },
      { id: 'pillow-cover', name: 'Pillow Cover', price: 80 },
    ],
  },
  {
    id: 'winter-wear',
    name: 'Winter Wear',
    items: [
      { id: 'pant-coat', name: 'Pant Coat', price: 700 },
      { id: 'blanket', name: 'Blanket', price: 800 },
      { id: 'jersey-sweater', name: 'Jersey/Sweater', price: 400 },
      { id: 'hoodie-dry-clean', name: 'Hoodie Dry Clean', price: 300 },
    ],
  },
  {
    id: 'steam-press',
    name: 'Steam Press',
    items: [
      // TODO(owner): set the press-only price per piece, then replace priceLabel with price.
      { id: 'press-only', name: 'Press only (already washed)', priceLabel: PRICE_ON_WHATSAPP },
    ],
  },
  {
    id: 'sofa',
    name: 'Sofa Cleaning (at your home)',
    note: 'Final price after a photo on WhatsApp. Stain-heavy or leather sofas are quoted separately.',
    items: [
      { id: 'per-seat', name: 'Sofa cleaning, per seat (minimum 4 seats)', price: 350, from: true, unit: 'per seat' },
      { id: 'five-seater', name: '5-seater set', price: 1750 },
      { id: 'seven-seater', name: '7-seater set', price: 2450 },
      { id: 'dewan', name: 'Dewan', price: 1200 },
      { id: 'sofa-cum-bed', name: 'Sofa-cum-bed', price: 1450 },
    ],
  },
  {
    id: 'carpet',
    name: 'Carpet & Rug Washing',
    note: 'Wool, silk and hand-knotted rugs are quoted after inspection.',
    items: [
      { id: 'per-sq-ft', name: 'Carpet / rug washing', price: 25, from: true, unit: 'per sq ft' },
    ],
  },
];

/**
 * Bedding that is not on the main list. Shown on the blanket & quilt page only, so the
 * blanket row is not listed twice on /services.
 */
export const EXTRA_PRICE_CATEGORIES = [
  {
    id: 'blanket-quilt',
    name: 'Blankets & Quilts',
    note: 'Blanket offer: Rs. 800 each, and the 5th blanket is free.',
    items: [
      { id: 'blanket', name: 'Blanket (5th one free)', price: 800 },
      // TODO(owner): set the razai / quilt price, then replace priceLabel with price.
      { id: 'razai', name: 'Razai / quilt', priceLabel: PRICE_ON_WHATSAPP },
    ],
  },
];

/** Worked example on the carpet page, computed from the per-sq-ft rate. */
export const CARPET_EXAMPLE = { widthFt: 10, lengthFt: 12 };

/** Landing pages show only the categories that match their service. */
export const PRICE_CATEGORY_IDS = {
  dryCleaning: ['shalwar-kameez', 'shirts-pants', 'winter-wear', 'bedding'],
  laundry: ['shalwar-kameez', 'shirts-pants', 'bedding'],
  ironing: ['steam-press', 'shalwar-kameez', 'shirts-pants'],
  laundryNearMe: ['shirts-pants', 'bedding'],
  dryCleanersNearMe: ['shalwar-kameez', 'winter-wear'],
  sofa: ['sofa'],
  carpet: ['carpet'],
  blanketQuilt: ['blanket-quilt'],
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** "2026-11-19" -> "November 2026". Pure string math so server and client always agree. */
export function formatMonthYear(iso) {
  const [year, month] = iso.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** "2026-11-19" -> "19 November 2026". */
export function formatLongDate(iso) {
  const [year, month, day] = iso.split('-');
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

export const PRICES_UPDATED_LABEL = formatMonthYear(PRICES_UPDATED);

/** @param {number} amount */
export function formatPkr(amount) {
  return `Rs. ${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/** Text shown in the price cell, e.g. "Rs. 200", "from Rs. 350 per seat" or "Price on WhatsApp". */
export function formatItemPrice(item) {
  if (item.price === undefined) return item.priceLabel;
  return [item.from ? 'from' : '', formatPkr(item.price), item.unit || ''].filter(Boolean).join(' ');
}

const ALL_CATEGORIES = [...PRICE_CATEGORIES, ...EXTRA_PRICE_CATEGORIES];

/** @param {string[]} [ids] omit for every category on the main list */
export function getPriceCategories(ids) {
  if (!ids) return PRICE_CATEGORIES;
  return ids.map((id) => {
    const category = ALL_CATEGORIES.find((c) => c.id === id);
    if (!category) throw new Error(`Unknown price category "${id}"`);
    return category;
  });
}

/** @returns {PriceItem} */
export function getPriceItem(categoryId, itemId) {
  const category = ALL_CATEGORIES.find((c) => c.id === categoryId);
  const item = category?.items.find((i) => i.id === itemId);
  if (!item) throw new Error(`Unknown price item "${categoryId}/${itemId}"`);
  return item;
}

/** Fixed per-piece prices (no "from", no unit, no WhatsApp-only rows). */
export function isFixedPrice(item) {
  return typeof item.price === 'number' && !item.from && !item.unit;
}

/** Lowest and highest fixed price on the list. */
export function getPriceRange() {
  const prices = PRICE_CATEGORIES.flatMap((c) => c.items.filter(isFixedPrice).map((i) => i.price));
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

/** schema.org priceRange string derived from the list, e.g. "PKR 60–PKR 800". */
export function getPriceRangeLabel() {
  const { min, max } = getPriceRange();
  return `${PRICE_CURRENCY} ${min}–${PRICE_CURRENCY} ${max}`;
}
