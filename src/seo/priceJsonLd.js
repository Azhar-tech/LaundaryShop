import { LOCATIONS, SITE_URL, getLocationPageUrl } from './constants.js';
import {
  PRICE_CATEGORIES,
  PRICE_CURRENCY,
  PRICE_SHOP_ID,
} from '../content/prices.js';

const SHOP = LOCATIONS[PRICE_SHOP_ID];
const AREA_SERVED = { '@type': 'City', name: 'Islamabad' };

/**
 * ItemList of Service entries, each with an Offer, for /services.
 * Prices belong to New Way (F-10) only, so every Service names New Way as the
 * provider by @id. Nothing here is emitted for Pakway.
 */
export function getPriceItemListJsonLd() {
  const provider = { '@id': `${getLocationPageUrl(SHOP)}#localbusiness` };
  let position = 0;

  // Rows priced "on WhatsApp" have no number, so they get no Offer. "From" prices are minimums.
  const itemListElement = PRICE_CATEGORIES.flatMap((category) =>
    category.items.filter((item) => typeof item.price === 'number').map((item) => {
      position += 1;
      const name = `${category.name} – ${item.name}`;
      return {
        '@type': 'ListItem',
        position,
        item: {
          '@type': 'Service',
          name,
          description: `${name} at ${SHOP.name}, F-10 Islamabad, with free pickup and delivery.`,
          serviceType: category.name,
          url: `${SITE_URL}/services#prices`,
          areaServed: AREA_SERVED,
          provider,
          offers: item.from
            ? {
                '@type': 'Offer',
                priceCurrency: PRICE_CURRENCY,
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: String(item.price),
                  priceCurrency: PRICE_CURRENCY,
                },
                areaServed: AREA_SERVED,
                seller: provider,
              }
            : {
                '@type': 'Offer',
                price: String(item.price),
                priceCurrency: PRICE_CURRENCY,
                areaServed: AREA_SERVED,
                seller: provider,
              },
        },
      };
    }),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Dry cleaning and laundry prices in Islamabad',
    description: `${SHOP.name} price list in PKR. Free pickup and delivery.`,
    numberOfItems: itemListElement.length,
    itemListElement,
  };
}
