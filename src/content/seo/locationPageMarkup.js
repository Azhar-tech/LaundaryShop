import { getGoogleRating, googleRatingText } from '../../seo/constants.js';
import { BOOKING_ATTRS, lastUpdatedHtml, mapOnTapHtml, sisterShopLineHtml } from '../../seo/landingHtml.js';

/** New Way F-10 shop page HTML, built from LOCATIONS.newWay. Pakway has its own page (pakwayPage.js). */

const CARD = 'padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);';

function googleRatingCard(loc) {
  if (!getGoogleRating(loc)) return '';
  return `
        <article style="${CARD}">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Google rating</h3>
          <p style="margin: 0; line-height: 1.65;">
            <a href="${loc.gbpUrl}" target="_blank" rel="noopener">${googleRatingText(loc)}</a>
          </p>
        </article>`;
}

function shopGuideHtml(loc) {
  return `
      <div class="blog-prose" style="margin-top:36px; max-width:72ch;">
        <h2>How to find New Way at Idrees Market</h2>
        <p>
          The shop is <strong>${loc.gbpName}</strong>, a dry cleaner and laundry at
          ${loc.fullAddress}. On Google Maps the pin sits at plus code ${loc.plusCode}.
          We are on Street 11A in F-10/2 Idrees Market — walk to the counter, or tap Get directions on this page.
          We are open ${loc.hoursShort}, Monday to Sunday.
        </p>
        <p>
          Call or WhatsApp <a href="tel:${loc.phone}">${loc.phoneDisplay}</a> if you want a rider instead of a walk-in.
          The price list is further down this page, including <a href="/sofa-cleaning-islamabad">sofa cleaning</a>
          and <a href="/carpet-cleaning-islamabad">carpet washing</a> rates.
          ${loc.sinceYear ? `This F-10 counter has been serving the market since ${loc.sinceYear}.` : ''}
        </p>
        <h2>Services at this F-10 shop</h2>
        <p>
          Bring solvent work — suits, blazers, wool coats, silk, beaded sarees, lehengas and structured kameez —
          for <a href="/dry-cleaning-islamabad">dry cleaning</a>. Everyday bags go through
          <a href="/laundry-service-islamabad">wash and fold</a>: sorted by colour, washed, dried and stacked.
          Already-clean office shirts and kameez can be <a href="/ironing-service-islamabad">steam-pressed only</a>.
          Winter bedding goes to <a href="/blanket-quilt-cleaning-islamabad">blanket and razai cleaning</a>.
          Sofas are cleaned at your home; carpets are picked up, washed and sun-dried.
        </p>
        <h2>Pickup areas from New Way</h2>
        <p>
          Free pickup and delivery from this shop covers ${loc.pickupAreas}. No minimum order in those areas.
          The full list, and how to check a street on the edge of a sector, is on the
          <a href="/pickup-areas">pickup areas page</a>. Households that want a doorstep wash rather than a walk-in
          can start on <a href="/laundry-near-me-islamabad">laundry near me in Islamabad</a>, and the
          <a href="/dry-cleaners-near-me-islamabad">dry cleaners near me</a> page has the map.
        </p>
        <p>
          Suit rotation in Islamabad dust is covered in
          <a href="/blog/how-often-dry-clean-suits-islamabad">how often to dry clean suits</a>.
          Care labels and washer vs solvent are in
          <a href="/blog/dry-cleaning-vs-washing">dry cleaning vs washing</a>.
          Pickup vs a self-service hall is
          <a href="/blog/wash-and-fold-vs-laundromat-islamabad">wash &amp; fold vs a laundromat</a>.
        </p>
        <p>${sisterShopLineHtml()}</p>
      </div>`;
}

/**
 * @param {object} loc — LOCATIONS.newWay
 * @param {object} urls — precomputed map/whatsapp URLs
 */
export function buildLocationMarkup(loc, urls) {
  const sinceLine = loc.sinceYear
    ? `Trusted since ${loc.sinceYear} at ${loc.areaLabel}.`
    : `Walk-in and pickup from ${loc.areaLabel}.`;

  return `
  <section class="page-hero">
    <div class="container">
      <nav class="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> → <span>${loc.name}</span></nav>
      ${lastUpdatedHtml()}
      <span class="eyebrow" style="margin-bottom:14px">${loc.areaLabel}</span>
      <h1>${loc.name} — ${loc.areaLabel}, Islamabad</h1>
      <p class="lede">
        ${sinceLine} Dry cleaner and laundry — wash &amp; fold, steam press and free pickup across Islamabad. Call <a href="tel:${loc.phone}">${loc.phoneDisplay}</a> or WhatsApp to book.
      </p>
      <div style="display:flex; gap:10px; margin-top:24px; flex-wrap:wrap">
        <a class="btn btn-primary" ${BOOKING_ATTRS}>Book pickup on WhatsApp
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
        <a class="btn btn-ghost" href="${urls.directions}" target="_blank" rel="noopener">Get directions</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="seo-cards-grid">
        <article style="${CARD}">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Address</h3>
          <p style="margin: 0; line-height: 1.65;">${loc.addressLine1}<br/>${loc.addressLine2}</p>
        </article>
        <article style="${CARD}">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Hours</h3>
          <p style="margin: 0; line-height: 1.65;">${loc.hoursCard}<br/>Monday to Sunday</p>
        </article>
        <article style="${CARD}">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Pickup area</h3>
          <p style="margin: 0; line-height: 1.65;">Free pickup &amp; delivery: ${loc.pickupAreas}. No minimum order. <a href="/pickup-areas">All pickup areas</a></p>
        </article>${googleRatingCard(loc)}
      </div>
    </div>
  </section>

  <section class="section" style="background: var(--blue-50);">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Services</span>
          <h2>What we handle at ${loc.name}</h2>
        </div>
      </div>
      <ul class="seo-checklist">
        <li><a href="/dry-cleaning-islamabad">Dry cleaning</a> — suits, sarees, bridal &amp; coats</li>
        <li><a href="/laundry-service-islamabad">Wash &amp; fold</a> — everyday laundry with care</li>
        <li><a href="/ironing-service-islamabad">Steam press &amp; ironing</a> — office wear and traditional outfits</li>
        <li><a href="/sofa-cleaning-islamabad">Sofa cleaning at home</a> and <a href="/carpet-cleaning-islamabad">carpet washing</a></li>
        <li><a href="/blanket-quilt-cleaning-islamabad">Blankets, razais &amp; quilts</a></li>
      </ul>
      ${shopGuideHtml(loc)}
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container">
      <div class="map-block">
        <div class="map-info">
          <span class="eyebrow">Find us</span>
          <h2>${loc.addressLine1}</h2>
          <p>Walk-ins welcome — or book free pickup from your doorstep.</p>
          <div class="row">
            <div class="ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg></div>
            <div>
              <div class="lab">Phone / WhatsApp</div>
              <div class="val"><a href="tel:${loc.phone}">${loc.phoneDisplay}</a></div>
            </div>
          </div>
          <div style="display:flex; gap:10px; margin-top:6px; flex-wrap:wrap;">
            <a class="btn btn-primary" href="${urls.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a>
            <a class="btn btn-ghost" href="${urls.directions}" target="_blank" rel="noopener">Get directions</a>
          </div>
        </div>
        ${mapOnTapHtml({ embed: urls.embed, title: `Map to ${loc.gbpName}, ${loc.areaLabel} Islamabad`, address: loc.fullAddress })}
      </div>
    </div>
  </section>

  __FAQ__

  <!--slot:reviews-->

  <section style="padding: 0 0 96px;">
    <div class="container">
      <div class="cta">
        <div>
          <h2 style="margin-top:6px">Book ${loc.name} on WhatsApp</h2>
          <p style="margin-top:14px">${loc.phoneDisplay} · free pickup across ${loc.pickupAreas}</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-primary btn-lg" ${BOOKING_ATTRS}>Book pickup</a>
          <a class="btn btn-ghost btn-lg" href="tel:${loc.phone}">Call shop</a>
        </div>
      </div>
    </div>
  </section>
`;
}
