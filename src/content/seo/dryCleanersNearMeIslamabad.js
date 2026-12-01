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

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;


const dryImg = landingImg({
  src: '/dryCleaning.webp',
  alt: 'Embroidered outfits hanging in clear garment covers at New Way Dry Cleaners, F-10 Islamabad',
  width: 603,
  height: 452,
});

const pressImg = landingImg({
  src: '/SteamPress.webp',
  alt: 'Clothes being steam pressed at New Way Dry Cleaners, F-10 Islamabad',
  width: 1008,
  height: 657,
  lazy: true,
});

/** SEO landing: dry cleaners near me Islamabad. Ranks well: keep URL, title, H1 and structure. */
export const MARKUP = `
  <section class="page-hero">
    <div class="container">
      ${breadcrumbHtml('Dry cleaners near me')}
      <span class="eyebrow">Near you · Islamabad</span>
      <h1>Dry cleaners near you — F-10 Idrees Market and G-15</h1>
      <p class="lede">
        <strong>${NW.gbpName}</strong> is on Street 11A, F-10/2 Idrees Market (${NW.phoneDisplay}), open ${NW.hoursShort} every day since ${NW.sinceYear}. Walk in, or book free pickup if the shop is not on your route. In G-13 to G-16, our sister shop <a href="/${PW.slug}">${PW.name}</a> in G-15 Markaz is closer.
      </p>
      <div class="actions">
        <a class="btn btn-primary" href="${PRIMARY_WHATSAPP_HREF}" target="_blank" rel="noopener">Get a quote on WhatsApp</a>
        <a class="btn btn-ghost" href="/dry-cleaning-islamabad">Dry cleaning guide</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Address, hours, phone</span>
          <h2>New Way F-10 — map, hours and phone</h2>
        </div>
        <p class="lede">No appointment to drop off. Pickup still needs a WhatsApp window so the rider is not guessing.</p>
      </div>
      <div class="seo-cards-grid">
        <article class="card">
          <h3>${NW.gbpName}</h3>
          <p>${NW.fullAddress}</p>
          <p>Open ${NW.hoursShort} daily · <a href="tel:${NW.phone}">${NW.phoneDisplay}</a></p>
          <p>Pickup: ${NW.pickupAreas}.</p>
          <p><a href="/new-way-dry-cleaners-f10">Map, directions and shop details</a></p>
        </article>
        <article class="card">
          <h3>Getting there</h3>
          <p>Idrees Market sits in F-10/2. The shop is on Street 11A; the Google Maps pin is plus code ${NW.plusCode}.</p>
          <p>Walk in any time between ${NW.hoursShort}; no appointment needed for drop-off.</p>
          <p><a href="${getLocationMapsDirectionsUrl(NW)}" target="_blank" rel="noopener">Get directions to New Way</a></p>
        </article>
      </div>
      <p>
        “Near me” on a phone usually means the closest counter that will take a suit without a weekday expedition. For most of Islamabad that is New Way in F-10 Idrees Market — and if the market is not on your way, our rider comes to you. How we actually clean — hand check, solvent, press — is the
        <a href="/dry-cleaning-islamabad">dry cleaning Islamabad</a> page, not this finder.
      </p>
      <div class="svc-visual-card media-narrow">${dryImg}</div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">What to bring</span>
          <h2>Garments we take every week</h2>
        </div>
      </div>
      <ul class="seo-checklist">
        <li>Office suits, blazers, trousers and waistcoats</li>
        <li>Sarees, lehengas, bridal and heavily embellished pieces</li>
        <li>Shalwar kameez, kurtas, abayas and silk dupattas</li>
        <li>Wool coats and labelled dry-clean-only fabrics</li>
        <li>Sherwanis and structured occasion wear</li>
      </ul>
      <p>
        Everyday tees and bedding are not why most people search “dry cleaners near me”. Those go to <a href="/laundry-near-me-islamabad">laundry near me</a> or <a href="/laundry-service-islamabad">wash and fold</a>. Press-only after a home wash is <a href="/ironing-service-islamabad">ironing / steam press</a>.
      </p>
    </div>
  </section>

  ${processSectionHtml({
    eyebrow: 'How it works',
    heading: 'Walk in, or WhatsApp → pickup → clean → hangers',
    lede: 'Bridal and heavy embroidery get a time window before we take the piece, not after.',
    steps: [
      {
        title: 'WhatsApp a photo',
        text: 'Especially for sarees and bridal. We say solvent versus wash, and whether same-day is honest.',
      },
      {
        title: 'Shop or rider',
        text: 'Drop off at Idrees Market, F-10, or book free pickup in the published areas. No minimum order.',
      },
      {
        title: 'Dry clean',
        text: 'Spot treatment, solvent, commercial press. Not outsourced to a nameless plant.',
      },
      {
        title: 'Collect or delivery',
        text: 'On hangers in covers. Standard is about 24 hours for most suits; same-day if we have them before 5pm.',
      },
    ],
  })}

  ${areasHtml({
    heading: 'Pickup when the shop is not next door',
    intro: 'Use the shop page map for walking directions. Use WhatsApp plus your pin for a rider.',
  })}

  <section class="section">
    <div class="container">
      <h2>How often a suit actually needs the solvent</h2>
      <p>
        Searching for dry cleaners nearby does not mean every wear goes in the bag. Airing, a brush, and press-only cover a lot of office weeks. When solvent is the right call — shine on a lapel, a food stain, a season of dust — read
        <a href="/blog/how-often-dry-clean-suits-islamabad">how often to dry clean suits in Islamabad</a>
        and <a href="/blog/dry-cleaning-vs-washing">dry cleaning vs washing</a>. Per-piece prices are in the table below.
      </p>
      <div class="svc-visual-card media-narrow">${pressImg}</div>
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

  ${relatedLinksHtml('/dry-cleaners-near-me-islamabad')}

  ${quoteCtaHtml({
    heading: 'Dry cleaners near you — New Way, F-10',
    text: `Walk in at Idrees Market, open ${NW.hoursShort} daily, or book free pickup on ${NW.phoneDisplay}.`,
  })}
`;
