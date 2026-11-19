import { CONTENT_UPDATED, LOCATIONS, getWhatsAppUrl } from './constants.js';
import { formatLongDate } from '../content/prices.js';
import { getLandingPage } from '../content/landingPages.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

export const PRIMARY_WHATSAPP_HREF = getWhatsAppUrl(NW);

/** Visible "Last updated" line. The date is CONTENT_UPDATED, bumped by hand in constants.js. */
export function lastUpdatedHtml() {
  return `<p class="last-updated">Last updated: <time datetime="${CONTENT_UPDATED}">${formatLongDate(CONTENT_UPDATED)}</time></p>`;
}

/** Breadcrumb for the five landing pages, followed by their "Last updated" line. */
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
          <a class="btn btn-ghost btn-lg" href="/contact#book">Book pickup</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function areasHtml({ heading, intro }) {
  return `  <section class="section" style="background: var(--blue-50);">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Areas served</span>
          <h2>${heading}</h2>
        </div>
        <p class="lede" style="max-width:46ch">${intro}</p>
      </div>
      <div class="seo-cards-grid">
        <article style="padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);">
          <h3 style="font-size: 18px; margin-bottom: 10px;"><a href="/new-way-dry-cleaners-f10">${NW.name}</a></h3>
          <p style="margin: 0; line-height: 1.65;">${NW.areaLabel} · ${NW.phoneDisplay}<br/>Pickup: ${NW.pickupAreas}. Open ${NW.hoursShort} daily.</p>
        </article>
        <article style="padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);">
          <h3 style="font-size: 18px; margin-bottom: 10px;"><a href="/pak-way-dry-cleaners-g15">${PW.name}</a></h3>
          <p style="margin: 0; line-height: 1.65;">${PW.areaLabel} · ${PW.phoneDisplay}<br/>Pickup: ${PW.pickupAreas}. Open ${PW.hoursShort} daily.</p>
        </article>
      </div>
    </div>
  </section>`;
}

const sentenceCase = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * "Related services and your nearest shop" block for the five landing pages: the two most
 * related landing pages (from LANDING_PAGES) plus the shop page that covers the reader's sector.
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
        <li>Nearest shop: <a href="/${NW.slug}">${NW.name} in ${NW.areaLabel}</a> covers ${NW.pickupAreas}. <a href="/${PW.slug}">${PW.name} in ${PW.areaLabel}</a> covers ${PW.pickupAreas}.</li>
        <li>Prices: see the <a href="/services#prices">dry cleaning and laundry price list for Islamabad</a>.</li>
      </ul>
    </div>
  </section>`;
}
