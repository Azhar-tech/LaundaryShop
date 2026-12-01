import { sisterShopLineHtml } from '../../seo/landingHtml.js';
import { LOCATIONS } from '../../seo/constants.js';
import { LANDING_PAGES } from '../landingPages.js';
import { PRICES_UPDATED_LABEL, formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;

const price = (categoryId, itemId) => formatPkr(getPriceItem(categoryId, itemId).price);

/**
 * Explanatory copy around the price table on /services: what each service is, which
 * price rows apply, turnaround (only what existing pages already state), and links to every landing page.
 */
export function buildServicesGuideHtml() {
  return `
  <section class="section" id="choose-service">
    <div class="container blog-prose">
      <h2>How to use this price list</h2>
      <p>
        The table above shows ${NW.name} standard rates for the F-10 shop, in Pakistani rupees, updated ${PRICES_UPDATED_LABEL}. Pickup and delivery are free. Find your garment and add up the rows for an estimate at standard rates. We confirm your final price on WhatsApp before we start. Sofa cleaning and carpet washing show starting prices; the final price is confirmed on WhatsApp after a photo.
      </p>

      <h2>Dry cleaning</h2>
      <p>
        Dry cleaning is for pieces that water would shrink, fade or distort: suits, blazers, coats, silk, sarees, lehengas and bridal wear. Each garment is hand-checked, spot-treated, solvent-cleaned and pressed on commercial equipment, then returned on a hanger in a protective cover. At ${NW.name} a shalwar kameez dry clean is ${price('shalwar-kameez', 'dry-clean')}, a pant dry clean is ${price('shirts-pants', 'pant-dry-clean')}, a hoodie dry clean is ${price('winter-wear', 'hoodie-dry-clean')} and a pant coat is ${price('winter-wear', 'pant-coat')}. Standard turnaround is about 24 hours. Bridal and heavily embellished pieces may take longer, and we confirm the window when you book. More detail is on our page about <a href="${LANDING_PAGES[1].path}">${LANDING_PAGES[1].anchor}</a>.
      </p>

      <h2>Wash and fold</h2>
      <p>
        Everyday clothes and bedding are sorted by colour and fabric, washed, dried and folded. A shalwar kameez wash and press is ${price('shalwar-kameez', 'wash-press')} (cotton ${price('shalwar-kameez', 'cotton')}), a shirt or a t-shirt is ${price('shirts-pants', 'shirt')}, a pant wash is ${price('shirts-pants', 'pant-wash')} and undergarments are ${price('shirts-pants', 'undergarments')}. For bedding, a single bed sheet is ${price('bedding', 'bed-sheet-single')}, a double is ${price('bedding', 'bed-sheet-double')}, a quilt cover is ${price('bedding', 'quilt-cover')} and a pillow cover is ${price('bedding', 'pillow-cover')}. A blanket is ${price('winter-wear', 'blanket')}, and our <a href="/blog/blanket-wash-offer-5th-free-islamabad">blanket wash offer</a> makes the fifth blanket in one order free. Most orders return within about 24 hours, and same-day is available for many everyday items if you ask when you book. See <a href="${LANDING_PAGES[0].path}">${LANDING_PAGES[0].anchor}</a> for how a basket is handled.
      </p>

      <h2>Ironing and steam press</h2>
      <p>
        If your clothes are already clean, steam press only is the quickest option. We press office shirts and trousers, shalwar kameez, kurtas, sarees and uniforms on commercial steam equipment. The list has no separate press-only line: Wash &amp; Press includes pressing, and press-only jobs are quoted on WhatsApp. Read more about <a href="${LANDING_PAGES[2].path}">${LANDING_PAGES[2].anchor}</a>.
      </p>

      <h2>Sofa and carpet cleaning</h2>
      <p>
        Sofa cleaning is done with hot-water extraction, and carpets are collected and deep-cleaned at our facility. Starting prices are in the table above; send a photo on WhatsApp to confirm. Details: <a href="/sofa-cleaning-islamabad">sofa cleaning at home</a> and <a href="/carpet-cleaning-islamabad">carpet washing</a>. These services sit alongside the items in the table and use the same free pickup.
      </p>

      <h2>Free pickup and delivery</h2>
      <p>
        ${NW.name} riders cover ${NW.pickupAreas}. There is no minimum order in those areas. The full list is on the <a href="/pickup-areas">pickup areas page</a>. To find the shop, see <a href="/laundry-near-me-islamabad">laundry near me in Islamabad</a>, <a href="/dry-cleaners-near-me-islamabad">dry cleaners near me in Islamabad</a>, or the <a href="/${NW.slug}">${NW.name} F-10 shop page</a>. ${sisterShopLineHtml()}
      </p>
    </div>
  </section>
`;
}
