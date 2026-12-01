import { CONTENT_UPDATED, LOCATIONS, getBookingUrl, getWhatsAppUrl } from './constants.js';
import { formatLongDate } from '../content/prices.js';
import { PICKUP_AREAS_PATH, getLandingPage } from '../content/landingPages.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

export const PRIMARY_WHATSAPP_HREF = getWhatsAppUrl(NW);

/** Every "Book pickup" button: WhatsApp to New Way with the booking message prefilled. */
export const BOOKING_HREF = getBookingUrl();

/** `<a>` attributes for a booking button in an HTML string (opens WhatsApp in a new tab). */
export const BOOKING_ATTRS = `href="${BOOKING_HREF}" target="_blank" rel="noopener"`;

/** Placeholder that PageContent swaps for <MapOnTap>: the Google Maps iframe loads only after a tap. */
export function mapOnTapHtml({ embed, title, address, style = '' }) {
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<div class="map-frame" data-map-embed="${esc(embed)}" data-map-title="${esc(title)}" data-map-address="${esc(address)}"${style ? ` style="${style}"` : ''}></div>`;
}

/**
 * The one line that mentions the sister shop outside its own page. Used in the footer,
 * on /contact, on /pickup-areas and in each service page's "Areas served" block.
 */
export function sisterShopLineHtml() {
  return `Live in G-13 to G-16? Our sister shop <a href="/${PW.slug}">${PW.name}</a> in ${PW.areaLabel} serves you.`;
}

/** Visible "Last updated" line. The date is CONTENT_UPDATED, bumped by hand in constants.js. */
export function lastUpdatedHtml() {
  return `<p class="last-updated">Last updated: <time datetime="${CONTENT_UPDATED}">${formatLongDate(CONTENT_UPDATED)}</time></p>`;
}

/** Breadcrumb for the landing pages, followed by their "Last updated" line. */
export function breadcrumbHtml(label) {
  return `<nav class="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> → <span>${label}</span></nav>
      ${lastUpdatedHtml()}`;
}

export function processSectionHtml({ eyebrow, heading, lede, steps }) {
  const items = steps
    .map(
      (step, i) => `<div class="step">
          <div class="ico" aria-hidden="true">${i + 1}</div>
          <h3>${step.title}</h3>
          <p>${step.text}</p>
        </div>`,
    )
    .join('\n        ');
  return `  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">${eyebrow}</span>
          <h2>${heading}</h2>
        </div>
        <p class="lede" style="max-width:42ch">${lede}</p>
      </div>
      <div class="steps">
        ${items}
      </div>
    </div>
  </section>`;
}

export function landingImg({ src, alt, width, height, lazy = true, priority = false }) {
  const loading = lazy ? 'lazy' : 'eager';
  const fp = priority ? ' fetchPriority="high"' : '';
  return `<img src="${src}" alt="${alt}" width="${width}" height="${height}" loading="${loading}" decoding="async"${fp}/>`;
}

export function quoteCtaHtml({ heading, text }) {
  return `  <section style="padding: 0 0 96px;">
    <div class="container">
      <div class="cta">
        <div>
          <h2 style="margin-top:6px">${heading}</h2>
          <p style="margin-top:14px">${text}</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-primary btn-lg" href="${getWhatsAppUrl(NW)}" target="_blank" rel="noopener">Get a quote on WhatsApp</a>
          <a class="btn btn-ghost btn-lg" ${BOOKING_ATTRS}>Book pickup</a>
        </div>
      </div>
    </div>
  </section>`;
}

/**
 * "Areas served" block on every service page: New Way's pickup sectors, a link to the full
 * /pickup-areas page, and the one-line Pakway mention.
 */
export function areasHtml({ heading, intro }) {
  const chips = NW.pickupAreaList.map((area) => `<li>${area}</li>`).join('');
  return `  <section class="section" id="areas" style="background: var(--blue-50);">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Areas served</span>
          <h2>${heading}</h2>
        </div>
        <p class="lede" style="max-width:46ch">${intro}</p>
      </div>
      <article style="padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);">
        <h3 style="font-size: 18px; margin-bottom: 10px;"><a href="/${NW.slug}">${NW.name}</a> · ${NW.areaLabel}</h3>
        <p style="margin: 0 0 14px; line-height: 1.65;">Free pickup and delivery, no minimum order. Open ${NW.hoursShort} daily · <a href="tel:${NW.phone}">${NW.phoneDisplay}</a></p>
        <ul class="area-chips" aria-label="Sectors New Way picks up from">${chips}</ul>
        <p style="margin: 16px 0 0; line-height: 1.65;"><a href="${PICKUP_AREAS_PATH}">See every pickup area and how to check your street</a></p>
      </article>
      <p style="margin-top:18px; font-size:15px; line-height:1.65;">${sisterShopLineHtml()}</p>
    </div>
  </section>`;
}

const sentenceCase = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * "Related services" block for the landing pages: the two most related landing pages
 * (from LANDING_PAGES) plus the New Way shop page and the pickup areas page.
 */
export function relatedLinksHtml(path) {
  const page = getLandingPage(path);
  if (!page) throw new Error(`No landing page registered for ${path}`);
  const related = page.related.map((p) => getLandingPage(p));
  const items = related
    .map((r) => `<li><a href="${r.path}">${sentenceCase(r.anchor)}</a>: ${r.summary}</li>`)
    .join('\n        ');

  return `
  <section class="section" id="related" aria-labelledby="related-heading" style="background: var(--blue-50);">
    <div class="container blog-prose">
      <h2 id="related-heading">Related services and your nearest shop</h2>
      <ul class="seo-checklist">
        ${items}
        <li>Your shop: <a href="/${NW.slug}">${NW.name} in ${NW.areaLabel}</a> picks up from ${NW.pickupAreas}. Full list on the <a href="${PICKUP_AREAS_PATH}">pickup areas page</a>.</li>
        <li>Prices: see the <a href="/services#prices">dry cleaning and laundry price list for Islamabad</a>.</li>
      </ul>
    </div>
  </section>`;
}
