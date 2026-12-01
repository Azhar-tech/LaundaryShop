import {
  areasHtml,
  breadcrumbHtml,
  landingImg,
  processSectionHtml,
  PRIMARY_WHATSAPP_HREF,
  quoteCtaHtml,
  relatedLinksHtml,
} from '../../seo/landingHtml.js';
import { LOCATIONS, getLocationMapsDirectionsUrl } from '../../seo/constants.js';
import { formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;


const shopImg = landingImg({
  src: '/WashandFold.webp',
  alt: 'Shirts on hangers and folded clothes on the shelves at New Way Dry Cleaners, F-10 Islamabad',
  width: 1200,
  height: 1167,
});

const sofaImg = landingImg({
  src: '/sofaCleaning.webp',
  alt: 'Household laundry and home textile care from New Way, Islamabad',
  width: 1536,
  height: 1024,
  lazy: true,
});

/** SEO landing: laundry near me Islamabad. Ranks #1 for "laundry shops near me": keep URL, title, H1 and structure. */
export const MARKUP = `
  <section class="page-hero">
    <div class="container">
      ${breadcrumbHtml('Laundry near me')}
      <span class="eyebrow">Near you · Islamabad</span>
      <h1>Laundry near you — New Way F-10 and Pakway G-15</h1>
      <p class="lede">
        <strong>New Way</strong> is your laundry shop in F-10/2 Idrees Market, open ${NW.hoursShort} every day. Walk in, or book free doorstep pickup for wash &amp; fold — no minimum order. In G-13 to G-16, our sister shop <a href="/${PW.slug}">${PW.name}</a> in G-15 Markaz is closer.
      </p>
      <div class="actions">
        <a class="btn btn-primary" href="${PRIMARY_WHATSAPP_HREF}" target="_blank" rel="noopener">Get a quote on WhatsApp</a>
        <a class="btn btn-ghost" href="/laundry-service-islamabad">Wash &amp; fold details</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Your nearest counter</span>
          <h2>Pick a shop by map, or book the rider that already covers you</h2>
        </div>
        <p class="lede">Walk-in hours at New Way: ${NW.hoursShort}, every day including Sundays.</p>
      </div>
      <div class="seo-cards-grid">
        <article class="card">
          <h3>${NW.name} — F-10</h3>
          <p>${NW.fullAddress}</p>
          <p>Phone / WhatsApp <a href="tel:${NW.phone}">${NW.phoneDisplay}</a>. Pickup: ${NW.pickupAreas}.</p>
          <p><a href="/new-way-dry-cleaners-f10">Shop page with map and directions</a></p>
        </article>
        <article class="card">
          <h3>Free pickup instead</h3>
          <p>Not near Idrees Market? Our rider collects from your door in ${NW.pickupAreas}, with no minimum order.</p>
          <p>Send your sector and a time window on WhatsApp.</p>
          <p><a href="/pickup-areas">See every pickup area</a> · <a href="${getLocationMapsDirectionsUrl(NW)}" target="_blank" rel="noopener">Directions</a></p>
        </article>
      </div>
      <p>
        If you are standing in a markaz with a bag, walk in at Idrees Market. If you are at home, you do not need a laundromat. WhatsApp New Way with your sector and the rider comes to you. On the edge of a sector? Send the pin — we will not make you guess. The method itself (sort, wash, fold) is written on
        <a href="/laundry-service-islamabad">wash &amp; fold pickup in Islamabad</a>.
      </p>
      <div class="svc-visual-card media-narrow">${shopImg}</div>
    </div>
  </section>

  ${processSectionHtml({
    eyebrow: 'If you book pickup',
    heading: 'Still four steps — shop choice first',
    lede: 'Same flow as the laundry service page, from the counter that already serves your streets.',
    steps: [
      {
        title: 'WhatsApp New Way',
        text: `Name your sector on ${NW.phoneDisplay}. In G-13 to G-16, message Pakway instead.`,
      },
      {
        title: 'Rider or walk-in',
        text: 'Free pickup in our pickup areas, no minimum. Or drop the bag at Idrees Market yourself.',
      },
      {
        title: 'Wash &amp; fold',
        text: 'Sorted and processed at the shop. Typical return is about 24 hours; same-day if you book before 5pm.',
      },
      {
        title: 'Back home',
        text: 'Stacks at the door, or collect from the same counter you used. Pressed pieces come on hangers.',
      },
    ],
  })}

  ${areasHtml({
    heading: 'Where “near me” actually maps to',
    intro: 'These are the published pickup areas — not a promise of every lane in the city. Confirm the pin.',
  })}

  <section class="section">
    <div class="container">
      <div class="blog-promo-box">
        <p class="blog-promo-box-title">Blanket wash — the published offer</p>
        <p>
          If you are searching laundry near you because winter bedding is in a pile: <strong>${formatPkr(getPriceItem('blanket-quilt', 'blanket').price)} a blanket, fifth free</strong>.
          See <a href="/blanket-quilt-cleaning-islamabad">blanket and razai cleaning</a>, then message New Way.
        </p>
      </div>
      <h2>Laundromat, dhobi, or a shop with a rider?</h2>
      <p>
        A laundromat means you carry the weight and wait. A traditional dhobi may not send a tagged receipt or a WhatsApp slot. We sit in the middle: a fixed shop you can visit, plus free pickup for wash and fold. Compare the trade-offs in
        <a href="/blog/wash-and-fold-vs-laundromat-islamabad">wash &amp; fold vs laundromat in Islamabad</a>.
        Street-level coverage is on the <a href="/pickup-areas">pickup areas page</a>.
      </p>
      <p>
        Need solvent care instead of wash? Switch to <a href="/dry-cleaners-near-me-islamabad">dry cleaners near me</a> for the same address, or the service write-up at <a href="/dry-cleaning-islamabad">dry cleaning for suits, sarees and bridal</a>. Ironing-only is <a href="/ironing-service-islamabad">steam press pickup</a>. Per-piece prices are in the table below.
      </p>
      <div class="svc-visual-card media-narrow">${sofaImg}</div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container blog-prose">
      <h2>In G-13 to G-16? Pakway Dry Cleaners, G-15 Markaz</h2>
      <p>
        Our sister shop <a href="/${PW.slug}">${PW.name}</a> is at ${PW.fullAddress}, open ${PW.hoursShort} daily, and picks up in ${PW.pickupAreas}. Call or WhatsApp <a href="tel:${PW.phone}">${PW.phoneDisplay}</a>.
      </p>
    </div>
  </section>

  <!--slot:prices-->

  __FAQ__

  ${relatedLinksHtml('/laundry-near-me-islamabad')}

  ${quoteCtaHtml({
    heading: 'Laundry near you — message New Way',
    text: `New Way F-10 · ${NW.phoneDisplay} · open ${NW.hoursShort} daily. No minimum order on pickup.`,
  })}
`;
