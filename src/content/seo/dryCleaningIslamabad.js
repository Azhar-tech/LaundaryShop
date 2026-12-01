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
const price = (categoryId, itemId) => formatPkr(getPriceItem(categoryId, itemId).price);

const dryImg = landingImg({
  src: '/dryCleaning.webp',
  alt: 'Suits and formal wear on the dry-cleaning rail at New Way, F-10 Islamabad',
  width: 1600,
  height: 1056,
});

const pressImg = landingImg({
  src: '/SteamPress.webp',
  alt: 'Commercial steam press finishing a dry-cleaned garment',
  width: 1536,
  height: 1024,
  lazy: true,
});

const P = 'style="margin-top:14px; font-size:16.5px; line-height:1.7;"';

/** SEO landing: dry cleaning Islamabad (the main page for that search). */
export const MARKUP = `
  <section class="page-hero">
    <div class="container">
      ${breadcrumbHtml('Dry cleaning')}
      <span class="eyebrow" style="margin-bottom:14px">Dry cleaning Islamabad</span>
      <h1>Dry cleaning in Islamabad — suits, coats, bridal wear and kameez</h1>
      <p class="lede">
        ${NW.gbpName} has dry cleaned for F-10 and the sectors around it since ${NW.sinceYear}. Shirts from ${price('shirts-pants', 'shirt')}, shalwar kameez from ${price('shalwar-kameez', 'wash-press')} to ${price('shalwar-kameez', 'dry-clean')}, a pant coat ${price('winter-wear', 'pant-coat')}. Free pickup, ready in about 24 hours, and same-day if we have it before 5pm.
      </p>
      <div style="display:flex; gap:10px; margin-top:24px; flex-wrap:wrap">
        <a class="btn btn-primary" ${BOOKING_ATTRS}>Book pickup</a>
        <a class="btn btn-ghost" href="#prices">See dry cleaning prices</a>
      </div>
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container">
      <div style="display:grid; grid-template-columns: 1fr 1.1fr; gap:48px; align-items:center;">
        <div class="svc-visual-card">${dryImg}</div>
        <div>
          <span class="eyebrow">The process</span>
          <h2 style="margin-top:14px">Hand-checked, solvent-cleaned, then pressed</h2>
          <p style="margin-top:18px; font-size:16.5px; line-height:1.7;">
            Dry cleaning is for garments water would shrink, fade or distort. A tailored two-piece, a silk saree, a wool overcoat, a sherwani, a lehenga with beadwork — those pieces are inspected when they arrive. Stains are treated by hand before the solvent cycle. Trims, linings and hidden seams are checked so a sequin trail or a fused canvas is not a surprise after the drum stops.
          </p>
          <p ${P}>
            The cycle is not a home washer with “dry clean” on the panel. Solvent lifts oil and city dust without soaking fibres the way detergent and water do. After cleaning, pieces go to commercial presses: trousers get a crease, jackets get shape, sarees and dupattas are finished so pleats sit. Everything leaves on a hanger in a protective cover — not folded into a damp bag.
          </p>
          <p ${P}>
            If a label is unclear, WhatsApp a close-up to <a href="/new-way-dry-cleaners-f10">New Way</a> before the rider comes. We will say solvent, wash, or “bring it in so we can look”.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background: var(--blue-50);" id="coats-suits">
    <div class="container blog-prose">
      <h2>Coats and suits</h2>
      <p>
        A two-piece suit or pant coat is ${price('winter-wear', 'pant-coat')}. Suits come back pressed on a hanger with the lapels rolled, not flattened, and trousers creased on the line they were cut for. Wool and cashmere overcoats are cleaned in solvent and steamed, so they keep their shape through the winter. A sweater or jersey is ${price('winter-wear', 'jersey-sweater')}.
      </p>
      <p>
        Most office suits do not need solvent after every wear. Airing them and a press between cleans is often enough; shine on the seat, a food mark or a season of dust is when they need the full clean. We wrote this up in <a href="/blog/how-often-dry-clean-suits-islamabad">how often to dry clean suits in Islamabad</a>. If you only need a crease, ask for <a href="/ironing-service-islamabad">steam press only</a>.
      </p>
    </div>
  </section>

  <section class="section" id="bridal">
    <div class="container">
      <div style="display:grid; grid-template-columns: 1.1fr 1fr; gap:48px; align-items:center;">
        <div class="blog-prose">
          <h2>Bridal and fancy wear</h2>
          <p>
            Lehengas, sharara sets, embroidered kameez, sherwanis and sarees with zari or stone work are checked piece by piece before cleaning. Loose beads and sequins are noted on your receipt so you know what came in. Heavy stains on light fabric are tested on a hidden seam first.
          </p>
          <p>
            Bridal and heavily embellished pieces are priced on WhatsApp after a photo, because the work depends on the layers, the trims and the stains. They are not same-day: tell us the date of the function when you book and we will give you an honest window, not a rushed one.
          </p>
        </div>
        <div class="svc-visual-card">${pressImg}</div>
      </div>
    </div>
  </section>

  <section class="section" style="background: var(--blue-50);" id="same-day">
    <div class="container blog-prose">
      <h2>Same-day dry cleaning — book before 5pm</h2>
      <p>
        Standard turnaround is about 24 hours. If we have your shirts, suits or everyday kameez before 5pm, most of them can come back the same evening. Send a WhatsApp before you book so we can confirm for your items, because bridal pieces, coats with heavy stains and very large orders need the full day.
      </p>
      <p>
        Walk in at ${NW.areaLabel}, open ${NW.hoursShort} every day, or <a ${BOOKING_ATTRS}>book a pickup on WhatsApp</a> and tell the rider it is a same-day order.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">What we dry-clean</span>
          <h2>Suits, sarees, bridal and the weekly office rail</h2>
        </div>
      </div>
      <ul class="seo-checklist">
        <li>Business suits, blazers, waistcoats, trousers and court-ready coats</li>
        <li>Sarees, lehengas, bridal dresses and heavily embellished occasion wear</li>
        <li>Shalwar kameez, kurtas, abayas, silk dupattas and embroidered layers</li>
        <li>Wool, cashmere, structured jackets and pieces labelled dry clean only</li>
        <li>Sherwanis and formal sets that should not go through a washer</li>
      </ul>
      <p style="margin-top:28px; font-size:16.5px; line-height:1.7; max-width:68ch;">
        Households often mix a dry-clean pile with a wash basket. Book both on the same pickup: wash-and-fold is described on <a href="/laundry-service-islamabad">laundry service Islamabad</a>. Looking for the nearest counter rather than the method? <a href="/dry-cleaners-near-me-islamabad">Dry cleaners near me</a> has the map and hours. Cotton tees and bed sheets belong in wash and fold; structured wool, silk and beadwork do not — the side-by-side is in <a href="/blog/dry-cleaning-vs-washing">dry cleaning vs washing</a>.
      </p>
    </div>
  </section>

  ${processSectionHtml({
    eyebrow: 'How it works',
    heading: 'WhatsApp, pickup, clean, return on hangers',
    lede: `Walk-ins welcome at New Way, ${NW.hoursShort} daily. Pickup is free in our pickup areas, with no minimum order.`,
    steps: [
      {
        title: 'WhatsApp a photo',
        text: 'Send fabric close-ups to New Way. We flag solvent versus wash before a rider is booked.',
      },
      {
        title: 'Pickup or drop-off',
        text: 'Walk in at Idrees Market, F-10, or leave pieces for a rider in the time window you choose.',
      },
      {
        title: 'Clean &amp; press',
        text: 'Hand check, spot treatment, solvent cycle, then commercial press. Bridal windows are confirmed up front.',
      },
      {
        title: 'Return',
        text: 'On hangers in covers, usually about 24 hours later, or the same day if we have it before 5pm.',
      },
    ],
  })}

  ${areasHtml({
    heading: 'Where dry-clean pickup runs',
    intro: 'Free pickup and delivery from New Way, F-10, with no minimum order.',
  })}

  __FAQ__

  ${relatedLinksHtml('/dry-cleaning-islamabad')}

  ${quoteCtaHtml({
    heading: 'Not sure whether to dry-clean?',
    text: `WhatsApp a fabric close-up to ${NW.phoneDisplay}. We will say solvent, wash, or bring it in.`,
  })}
`;
