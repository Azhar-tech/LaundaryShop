import {
  areasHtml,
  BOOKING_ATTRS,
  breadcrumbHtml,
  landingImg,
  processSectionHtml,
  quoteCtaHtml,
  relatedLinksHtml,
} from '../../seo/landingHtml.js';
import { LOCATIONS } from '../../seo/constants.js';
import { CARPET_EXAMPLE, formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const RATE = getPriceItem('carpet', 'per-sq-ft').price;
const EX_SQFT = CARPET_EXAMPLE.widthFt * CARPET_EXAMPLE.lengthFt;
const P = 'style="margin-top:14px; font-size:16.5px; line-height:1.7;"';

/** "A 10 × 12 ft rug (120 sq ft) is about Rs. 3,000" — computed from the price list. */
export const CARPET_EXAMPLE_TEXT = `A ${CARPET_EXAMPLE.widthFt} × ${CARPET_EXAMPLE.lengthFt} ft rug (${EX_SQFT} sq ft) is about ${formatPkr(EX_SQFT * RATE)}.`;

const carpetImg = landingImg({
  src: '/carpetCleaning.webp',
  alt: 'Carpet being shampoo cleaned at New Way, Islamabad',
  width: 1536,
  height: 1024,
});

/** /carpet-cleaning-islamabad — carpets are picked up, washed at the shop and delivered back. */
export const CARPET_MARKUP = `
  <section class="page-hero">
    <div class="container">
      ${breadcrumbHtml('Carpet cleaning')}
      <span class="eyebrow" style="margin-bottom:14px">Carpet cleaning Islamabad</span>
      <h1>Carpet cleaning and rug washing in Islamabad</h1>
      <p class="lede">
        We pick your carpet up, shampoo it at our F-10 shop, dry it in the sun and deliver it back. From ${formatPkr(RATE)} per sq ft. ${CARPET_EXAMPLE_TEXT} Pickup and delivery are free.
      </p>
      <div style="display:flex; gap:10px; margin-top:24px; flex-wrap:wrap">
        <a class="btn btn-primary" ${BOOKING_ATTRS}>Book pickup</a>
        <a class="btn btn-ghost" href="#prices">See carpet prices</a>
      </div>
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container">
      <div style="display:grid; grid-template-columns: 1.1fr 1fr; gap:48px; align-items:center;">
        <div>
          <span class="eyebrow">Worked out by size</span>
          <h2 style="margin-top:14px">How to work out the price</h2>
          <p style="margin-top:18px; font-size:16.5px; line-height:1.7;">
            Measure the length and the width in feet and multiply them. That is the area in square feet. Multiply by ${formatPkr(RATE)} and you have the starting price. ${CARPET_EXAMPLE_TEXT} A 6 × 9 ft rug (54 sq ft) works out at about ${formatPkr(54 * RATE)}.
          </p>
          <p ${P}>
            Not sure of the size? Send a photo with a tape measure along one edge, or just tell the rider — we measure before we wash and confirm the price on WhatsApp.
          </p>
          <p ${P}>
            Wool, silk and hand-knotted rugs are quoted after inspection. Their dyes and backing need checking first, and some need a gentler wash that takes more time.
          </p>
        </div>
        <div class="svc-visual-card">${carpetImg}</div>
      </div>
    </div>
  </section>

  ${processSectionHtml({
    eyebrow: 'How it works',
    heading: 'Pickup, shampoo and sun-dry, delivery',
    lede: 'Free pickup and delivery in our pickup areas, with no minimum order.',
    steps: [
      {
        title: 'Pickup',
        text: `Book on WhatsApp ${NW.phoneDisplay} with the size and your sector. The rider rolls the carpet and takes it to the shop.`,
      },
      {
        title: 'Shampoo &amp; sun-dry',
        text: 'Dust is beaten out, then the carpet is shampooed, rinsed and dried flat in the sun until the backing is fully dry.',
      },
      {
        title: 'Delivery',
        text: 'Returned the same week, rolled and ready to lay — fresh-smelling, not damp.',
      },
    ],
  })}

  <section class="section" style="background: var(--blue-50);">
    <div class="container blog-prose">
      <h2>Why we wash carpets at the shop, not on your floor</h2>
      <p>
        A carpet holds grit deep in the pile and dust in the backing. Cleaning it on the floor only reaches the top, and the water that goes in has nowhere to go — that is where the damp smell comes from. At the shop we can beat the dust out first, wash the whole carpet front and back, and give it as long in the sun as it needs.
      </p>
      <h2>What we wash</h2>
      <ul class="seo-checklist">
        <li>Machine-made carpets and wall-to-wall pieces that have been lifted</li>
        <li>Rugs, runners and door mats</li>
        <li>Prayer mats</li>
        <li>Wool, silk and hand-knotted rugs — after inspection</li>
      </ul>
      <h2>Getting the carpet ready</h2>
      <ul class="seo-checklist">
        <li>Move the furniture off it before the rider comes</li>
        <li>Vacuum it if you can; it helps us see the stains that need work</li>
        <li>Point out pet stains, spills and any loose fringe so we treat them</li>
      </ul>
      <p>
        Pet accidents and old spills are treated before the wash. Some old marks lighten rather than disappear completely; we tell you after the first look. Sofas are a different job: we clean those at your home — see <a href="/sofa-cleaning-islamabad">sofa cleaning in Islamabad</a>. Winter bedding can go in the same pickup through our <a href="/blanket-quilt-cleaning-islamabad">blanket and razai cleaning</a> offer.
      </p>
    </div>
  </section>

  ${areasHtml({
    heading: 'Where we collect carpets',
    intro: 'Tell us the size when you book so the right rider comes.',
  })}

  __FAQ__

  ${relatedLinksHtml('/carpet-cleaning-islamabad')}

  ${quoteCtaHtml({
    heading: 'Send the size. Get a carpet price.',
    text: `WhatsApp ${NW.phoneDisplay} with the length, width and your sector.`,
  })}
`;
