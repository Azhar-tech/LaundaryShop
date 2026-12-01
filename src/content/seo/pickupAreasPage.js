import {
  BOOKING_ATTRS,
  breadcrumbHtml,
  processSectionHtml,
  quoteCtaHtml,
  sisterShopLineHtml,
} from '../../seo/landingHtml.js';
import { LOCATIONS } from '../../seo/constants.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

const CARD = 'padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);';

// TODO(owner): confirm whether New Way picks up in G-11, I-8, Gulberg Greens, Bani Gala and
// Blue Area. Add each confirmed one to LOCATIONS.newWay.pickupAreaList in src/seo/constants.js
// (that also updates the pickupAreas text and the schema). Do not list them until confirmed.

const chips = (loc) => loc.pickupAreaList.map((area) => `<li>${area}</li>`).join('');

/** /pickup-areas — every area served, grouped by shop. One page; no thin per-sector pages. */
export const PICKUP_AREAS_MARKUP = `
  <section class="page-hero">
    <div class="container">
      ${breadcrumbHtml('Pickup areas')}
      <span class="eyebrow" style="margin-bottom:14px">Free pickup &amp; delivery</span>
      <h1>Free laundry and dry cleaning pickup areas in Islamabad</h1>
      <p class="lede">
        Our riders collect from your door and bring everything back, free, with no minimum order. Below is every sector we cover. If yours is on the list, book on WhatsApp and choose a time window.
      </p>
      <div style="display:flex; gap:10px; margin-top:24px; flex-wrap:wrap">
        <a class="btn btn-primary" ${BOOKING_ATTRS}>Book pickup</a>
        <a class="btn btn-ghost" href="/services#prices">See prices</a>
      </div>
    </div>
  </section>

  <section class="section" id="areas">
    <div class="container">
      <div class="area-groups">
        <article style="${CARD}">
          <span class="eyebrow">${NW.areaLabel}</span>
          <h2 style="margin:10px 0 8px; font-size:24px;"><a href="/${NW.slug}">${NW.name}</a></h2>
          <p style="margin:0 0 16px; line-height:1.65;">Open ${NW.hoursShort} daily · <a href="tel:${NW.phone}">${NW.phoneDisplay}</a></p>
          <ul class="area-chips" aria-label="Sectors New Way picks up from">${chips(NW)}</ul>
          <p style="margin:16px 0 0; line-height:1.65;">Dry cleaning, wash &amp; fold, steam press, blankets and carpets are collected; <a href="/sofa-cleaning-islamabad">sofas are cleaned at your home</a>.</p>
        </article>
        <article style="${CARD}">
          <span class="eyebrow">${PW.areaLabel}</span>
          <h2 style="margin:10px 0 8px; font-size:24px;"><a href="/${PW.slug}">${PW.name}</a></h2>
          <p style="margin:0 0 16px; line-height:1.65;">Our sister shop. Open ${PW.hoursShort} daily · <a href="tel:${PW.phone}">${PW.phoneDisplay}</a></p>
          <ul class="area-chips" aria-label="Sectors Pakway picks up from">${chips(PW)}</ul>
          <p style="margin:16px 0 0; line-height:1.65;">${sisterShopLineHtml()}</p>
        </article>
      </div>
    </div>
  </section>

  ${processSectionHtml({
    eyebrow: 'How it works',
    heading: 'Book, we collect, we bring it back',
    lede: 'The same three steps in every sector on this page.',
    steps: [
      {
        title: 'Book on WhatsApp',
        text: `Message ${NW.phoneDisplay} with your sector, a time window and what you are sending. A photo helps with sofas, carpets and bridal wear.`,
      },
      {
        title: 'We collect',
        text: 'The rider confirms on WhatsApp before setting out, collects from your door and gives you a receipt.',
      },
      {
        title: 'Delivered back',
        text: 'Most clothes are ready in about 24 hours, on hangers or folded. Same-day for many items if we have them before 5pm.',
      },
    ],
  })}

  <section class="section" style="background: var(--blue-50);">
    <div class="container blog-prose">
      <h2>Not sure if your street is covered?</h2>
      <p>
        Sector names are a guide, not a fence. If you live on the edge of a sector, or in a housing society next to one on the list, send your location pin on WhatsApp. We will tell you straight away whether a rider can reach you, and when. If we cannot, you can still walk in at <a href="/${NW.slug}">Idrees Market, F-10</a>, open ${NW.hoursShort} every day.
      </p>
      <h2>What every area gets</h2>
      <ul class="seo-checklist">
        <li>Free pickup and free delivery, with no minimum order</li>
        <li>The same standard rates everywhere — see the table below and the <a href="/services#prices">full price list</a></li>
        <li>About 24 hours for most clothes; same-day for many items if booked before 5pm</li>
        <li>One WhatsApp number for booking, questions and changes: ${NW.phoneDisplay}</li>
      </ul>
      <h2>Services you can book for pickup</h2>
      <p>
        <a href="/dry-cleaning-islamabad">Dry cleaning</a> for suits, coats, bridal and kameez;
        <a href="/laundry-service-islamabad">wash and fold</a> for everyday clothes and bedding;
        <a href="/ironing-service-islamabad">ironing and steam press</a> for clothes you have already washed;
        <a href="/blanket-quilt-cleaning-islamabad">blankets, razais and quilts</a>; and
        <a href="/carpet-cleaning-islamabad">carpet and rug washing</a>.
        <a href="/sofa-cleaning-islamabad">Sofa cleaning</a> is done at your home in the same areas.
      </p>
      <h2>Booking tips</h2>
      <ul class="seo-checklist">
        <li>Give a time window, not an exact minute — riders plan routes by area</li>
        <li>Keep dry-clean pieces separate from the wash pile, or tell the rider which is which</li>
        <li>For bridal or occasion wear, tell us the function date when you book</li>
        <li>For carpets, send the size so the right rider comes</li>
      </ul>
    </div>
  </section>

  <!--slot:prices-->

  __FAQ__

  ${quoteCtaHtml({
    heading: 'In one of these areas? Book a pickup.',
    text: `WhatsApp ${NW.phoneDisplay} with your sector and a time window. No minimum order.`,
  })}
`;
