import { LOCATIONS } from '../../seo/constants.js';
import { PRICES_UPDATED_LABEL, formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

const price = (categoryId, itemId) => formatPkr(getPriceItem(categoryId, itemId).price);

/** Homepage pricing mention: real numbers from the price list plus a link to /services. */
export const PRICE_TEASER_HTML = `
  <section class="section" id="pricing">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Prices</span>
          <h2>Dry cleaning and laundry prices, published up front</h2>
        </div>
        <p class="lede" style="max-width:46ch">
          <strong>Prices updated ${PRICES_UPDATED_LABEL}.</strong> Free pickup &amp; delivery.
        </p>
      </div>
      <p style="font-size:16.5px; line-height:1.7; max-width:72ch;">
        At ${NW.name} in F-10, a shalwar kameez wash &amp; press is ${price('shalwar-kameez', 'wash-press')},
        a shirt is ${price('shirts-pants', 'shirt')}, a pant dry clean is ${price('shirts-pants', 'pant-dry-clean')},
        a single bed sheet is ${price('bedding', 'bed-sheet-single')}, a pant coat is ${price('winter-wear', 'pant-coat')}
        and a blanket is ${price('winter-wear', 'blanket')}.
        See the <a href="/services#prices">full dry cleaning and laundry price list for Islamabad</a>.
        Pak Way prices may differ, call to confirm on <a href="tel:${PW.phone}">${PW.phoneDisplay}</a>.
      </p>
    </div>
  </section>`;
