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
import { formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const BLANKET = getPriceItem('blanket-quilt', 'blanket').price;
const P = 'style="margin-top:14px; font-size:16.5px; line-height:1.7;"';

const washImg = landingImg({
  src: '/WashandFold.webp',
  alt: 'Washed and folded bedding ready for delivery from New Way, Islamabad',
  width: 1600,
  height: 1057,
});

/** /blanket-quilt-cleaning-islamabad */
export const BLANKET_MARKUP = `
  <section class="page-hero">
    <div class="container">
      ${breadcrumbHtml('Blanket & quilt cleaning')}
      <span class="eyebrow" style="margin-bottom:14px">Blanket &amp; razai cleaning Islamabad</span>
      <h1>Blanket, razai and quilt cleaning in Islamabad</h1>
      <p class="lede">
        Blankets are ${formatPkr(BLANKET)} each and the 5th one is free. Razais and quilts are priced on WhatsApp after a photo. Free pickup and delivery from New Way, F-10, with no minimum order.
      </p>
      <div style="display:flex; gap:10px; margin-top:24px; flex-wrap:wrap">
        <a class="btn btn-primary" ${BOOKING_ATTRS}>Book pickup</a>
        <a class="btn btn-ghost" href="#prices">See prices</a>
      </div>
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container">
      <div style="display:grid; grid-template-columns: 1fr 1.1fr; gap:48px; align-items:center;">
        <div class="svc-visual-card">${washImg}</div>
        <div>
          <span class="eyebrow">The blanket offer</span>
          <h2 style="margin-top:14px">Five blankets, pay for four</h2>
          <p style="margin-top:18px; font-size:16.5px; line-height:1.7;">
            Every blanket is ${formatPkr(BLANKET)}. Send five in one order and the 5th is free, so five blankets cost ${formatPkr(BLANKET * 4)} instead of ${formatPkr(BLANKET * 5)}.
          </p>
          <p ${P}>
            The offer counts blankets booked together in one order. The full story is in our post on the <a href="/blog/blanket-wash-offer-5th-free-islamabad">blanket wash offer</a>.
          </p>
          <p ${P}>
            Heavy blankets are the hardest thing in a house to wash well. A home machine is usually too small to rinse them properly, and they take days to dry on a roof. Ours go on a wash cycle suited to the fabric and fill, are rinsed well, and are dried fully before folding.
          </p>
        </div>
      </div>
    </div>
  </section>

  ${processSectionHtml({
    eyebrow: 'How it works',
    heading: 'Pickup, wash and dry, delivered folded',
    lede: 'Add blankets to any pickup. They are washed separately from clothes.',
    steps: [
      {
        title: 'Book a pickup',
        text: `WhatsApp ${NW.phoneDisplay} with how many blankets and razais you have and your sector.`,
      },
      {
        title: 'Wash &amp; dry',
        text: 'Each piece is checked, washed on a cycle that suits its fabric and fill, rinsed well and dried right through.',
      },
      {
        title: 'Delivered folded',
        text: 'Your bedding comes back clean, soft and folded, with a return date given at pickup.',
      },
    ],
  })}

  <section class="section" style="background: var(--blue-50);">
    <div class="container blog-prose">
      <h2>Razais and quilts</h2>
      <p>
        A razai is not a blanket. Cotton-filled razais can lump if they are soaked and spun hard; polyester fills wash more easily; wool and silk fills need a gentle hand. That is why razais and quilts are priced after a photo on WhatsApp: tell us the size and, if you know it, the fill, and we confirm the price and the method before the rider comes.
      </p>
      <p>
        Duvet covers and quilt covers are on the main price list and can go in the same pickup. See the <a href="/services#prices">full price list</a>.
      </p>
      <h2>When to wash winter bedding</h2>
      <p>
        Most homes in Islamabad bring blankets out in November and pack them away in March. Wash them once before they go into storage — dust and sweat left in over the summer is what makes them smell when they come out again — and again mid-winter if they are used every night.
      </p>
      <h2>Storing them after the wash</h2>
      <ul class="seo-checklist">
        <li>Store only when fully dry. We return them dry; keep them out of damp rooms</li>
        <li>Use a cotton bag or an old sheet instead of a sealed plastic bag, so the fabric can breathe</li>
        <li>A few neem leaves or a cedar block helps keep moths away from wool</li>
      </ul>
      <p>
        Sending clothes at the same time? Add them to the pickup as <a href="/laundry-service-islamabad">wash and fold</a>. Carpets need their own collection — see <a href="/carpet-cleaning-islamabad">carpet washing in Islamabad</a>.
      </p>
    </div>
  </section>

  ${areasHtml({
    heading: 'Where we collect bedding',
    intro: 'Free pickup and delivery, with no minimum order.',
  })}

  __FAQ__

  ${relatedLinksHtml('/blanket-quilt-cleaning-islamabad')}

  ${quoteCtaHtml({
    heading: 'Got a pile of blankets?',
    text: `WhatsApp ${NW.phoneDisplay} with the count and your sector. The 5th blanket is free.`,
  })}
`;
