import { LOCATIONS, PRICE_NOTE, QUOTE_CTA, getQuoteUrl } from '../seo/constants.js';

/**
 * The one "standard rates" info box. It sits once below every price block: the price tables
 * (PriceSection) and the homepage price list.
 *
 * In HTML-string pages, write `<div data-price-note></div>` and PageContent swaps it for this.
 *
 * @param {{ shop?: typeof LOCATIONS.newWay }} props shop whose WhatsApp receives the quote request
 */
export function PriceNote({ shop = LOCATIONS.newWay }) {
  return (
    <div className="price-info">
      <p>{PRICE_NOTE}</p>{' '}
      <a className="price-info-cta" href={getQuoteUrl(shop)} target="_blank" rel="noopener noreferrer">
        {QUOTE_CTA}
        <span aria-hidden="true">{' →'}</span>
      </a>
    </div>
  );
}
