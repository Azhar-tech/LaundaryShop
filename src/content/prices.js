/**
 * Official New Way Dry Cleaners price list (F-10 shop), in PKR.
 *
 * Single source for the price tables, the Service/Offer JSON-LD, the price FAQ,
 * the priceRange and llms.txt. Edit prices here and bump PRICES_UPDATED.
 *
 * Pak Way (G-15) prices are NOT confirmed. Never present this list as Pak Way's,
 * and never emit Offer markup for Pak Way.
 */

/** ISO date the list was last confirmed. Bump this by hand whenever a price changes. */
export const PRICES_UPDATED = '2026-11-19';

export const PRICE_CURRENCY = 'PKR';

/** Shop these prices belong to (key in LOCATIONS). */
export const PRICE_SHOP_ID = 'newWay';

/**
 * @typedef {{ id: string, name: string, price: number }} PriceItem
 * @typedef {{ id: string, name: string, items: PriceItem[] }} PriceCategory
 */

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
];

/** Landing pages show only the categories that match their service. */
export const PRICE_CATEGORY_IDS = {
  dryCleaning: ['shalwar-kameez', 'shirts-pants', 'winter-wear'],
  laundry: ['shalwar-kameez', 'shirts-pants', 'bedding'],
  ironing: ['shalwar-kameez', 'shirts-pants'],
  laundryNearMe: ['shirts-pants', 'bedding'],
  dryCleanersNearMe: ['shalwar-kameez', 'winter-wear'],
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
  return `Rs. ${amount}`;
}

/** @param {string[]} [ids] omit for every category */
export function getPriceCategories(ids) {
  if (!ids) return PRICE_CATEGORIES;
  return ids.map((id) => {
    const category = PRICE_CATEGORIES.find((c) => c.id === id);
    if (!category) throw new Error(`Unknown price category "${id}"`);
    return category;
  });
}

/** @returns {PriceItem} */
export function getPriceItem(categoryId, itemId) {
  const category = PRICE_CATEGORIES.find((c) => c.id === categoryId);
  const item = category?.items.find((i) => i.id === itemId);
  if (!item) throw new Error(`Unknown price item "${categoryId}/${itemId}"`);
  return item;
}

/** Lowest and highest price on the list. */
export function getPriceRange() {
  const prices = PRICE_CATEGORIES.flatMap((c) => c.items.map((i) => i.price));
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

/** schema.org priceRange string derived from the list, e.g. "PKR 60–PKR 800". */
export function getPriceRangeLabel() {
  const { min, max } = getPriceRange();
  return `${PRICE_CURRENCY} ${min}–${PRICE_CURRENCY} ${max}`;
}
