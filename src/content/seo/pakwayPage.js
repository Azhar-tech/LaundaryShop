import {
  LOCATIONS,
  getLocationMapsDirectionsUrl,
  getLocationMapsEmbedUrl,
  getWhatsAppUrl,
} from '../../seo/constants.js';
import { lastUpdatedHtml, mapOnTapHtml } from '../../seo/landingHtml.js';

const PW = LOCATIONS.pakway;
const NW = LOCATIONS.newWay;

const CARD = 'padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);';
const WA = getWhatsAppUrl(PW);
const DIRECTIONS = getLocationMapsDirectionsUrl(PW);

/**
 * The single page for Pakway Dry Cleaners (G-15). Everything about Pakway lives here; other pages
 * only carry the one-line "Live in G-13 to G-16?" link to it.
 */
export const PAKWAY_MARKUP = `
  <section class="page-hero">
    <div class="container">
      <nav class="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> → <span>${PW.name}</span></nav>
      ${lastUpdatedHtml()}
      <span class="eyebrow" style="margin-bottom:14px">${PW.areaLabel}</span>
      <h1>Pakway Dry Cleaners – G-15 Markaz, Islamabad</h1>
      <p class="lede">
        ${PW.name} is the sister shop of <a href="/${NW.slug}">New Way Dry Cleaners</a>, in the basement of Century Mall Plaza, G-15 Markaz.
        Dry cleaning, wash &amp; fold and steam press, with free pickup across G-13, G-14, G-15 and G-16.
        Open ${PW.hoursShort}, every day.
      </p>
      <div style="display:flex; gap:10px; margin-top:24px; flex-wrap:wrap">
        <a class="btn btn-primary" href="${WA}" target="_blank" rel="noopener">WhatsApp ${PW.phoneDisplay}
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
        <a class="btn btn-ghost" href="tel:${PW.phone}">Call ${PW.phoneDisplay}</a>
        <a class="btn btn-ghost" href="${DIRECTIONS}" target="_blank" rel="noopener">Get directions</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="seo-cards-grid">
        <article style="${CARD}">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Address</h3>
          <p style="margin: 0; line-height: 1.65;">${PW.addressLine1}<br/>${PW.addressLine2}</p>
        </article>
        <article style="${CARD}">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Hours</h3>
          <p style="margin: 0; line-height: 1.65;">${PW.hoursCard}<br/>Monday to Sunday</p>
        </article>
        <article style="${CARD}">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Phone &amp; WhatsApp</h3>
          <p style="margin: 0; line-height: 1.65;"><a href="tel:${PW.phone}">${PW.phoneDisplay}</a><br/><a href="${WA}" target="_blank" rel="noopener">Message on WhatsApp</a></p>
        </article>
      </div>
    </div>
  </section>

  <section class="section" style="background: var(--blue-50);">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Services</span>
          <h2>What Pakway handles</h2>
        </div>
      </div>
      <ul class="seo-checklist">
        <li>Dry cleaning — suits, coats, sarees, bridal and occasion wear</li>
        <li>Wash &amp; fold — everyday clothes, bedding and towels</li>
        <li>Steam press — office shirts, kameez and uniforms you have already washed</li>
        <li>Blankets, razais and quilts</li>
        <li>Sofa cleaning at home and carpet washing, priced after a photo on WhatsApp</li>
      </ul>
      <div class="blog-prose" style="margin-top:36px; max-width:72ch;">
        <h2>How to find Pakway at Century Mall Plaza</h2>
        <p>
          Shop No. 16 is in the basement of Century Mall Plaza, in G-15 Markaz. Walk in any day between ${PW.hoursShort},
          or WhatsApp <a href="tel:${PW.phone}">${PW.phoneDisplay}</a> and a rider will collect from your door.
          If you are coming from outside the Markaz, send a message first and we will confirm the shop is open.
        </p>
        <p>
          Pakway works to the same care steps as New Way: every piece is checked when it comes in,
          stains are treated by hand, solvent work is kept away from the washers, and finished pieces
          come back on hangers or folded.
        </p>
      </div>
    </div>
  </section>

  <section class="section" id="areas">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Pickup areas</span>
          <h2>Free pickup in G-13, G-14, G-15 and G-16</h2>
        </div>
        <p class="lede" style="max-width:46ch">No minimum order. Send your sector and a time window on WhatsApp.</p>
      </div>
      <ul class="area-chips" aria-label="Sectors Pakway picks up from">${PW.pickupAreaList.map((a) => `<li>${a}</li>`).join('')}</ul>
      <p style="margin-top:18px; font-size:15px; line-height:1.65;">
        Elsewhere in Islamabad, <a href="/${NW.slug}">New Way in F-10</a> picks up. See all <a href="/pickup-areas">pickup areas</a>.
      </p>
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container">
      <div class="map-block">
        <div class="map-info">
          <span class="eyebrow">Find us</span>
          <h2>${PW.addressLine1}</h2>
          <p>${PW.addressLine2}. Walk-ins welcome — or book free pickup from your doorstep.</p>
          <div style="display:flex; gap:10px; margin-top:6px; flex-wrap:wrap;">
            <a class="btn btn-primary" href="${WA}" target="_blank" rel="noopener">WhatsApp Pakway</a>
            <a class="btn btn-ghost" href="${DIRECTIONS}" target="_blank" rel="noopener">Get directions</a>
          </div>
        </div>
        ${mapOnTapHtml({ embed: getLocationMapsEmbedUrl(PW), title: `Map to ${PW.name}, ${PW.areaLabel} Islamabad`, address: PW.fullAddress })}
      </div>
    </div>
  </section>

  __FAQ__

  <section style="padding: 0 0 96px;">
    <div class="container">
      <div class="cta">
        <div>
          <h2 style="margin-top:6px">Book Pakway on WhatsApp</h2>
          <p style="margin-top:14px">${PW.phoneDisplay} · free pickup in ${PW.pickupAreas} · open ${PW.hoursShort}</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-primary btn-lg" href="${WA}" target="_blank" rel="noopener">WhatsApp ${PW.phoneDisplay}</a>
          <a class="btn btn-ghost btn-lg" href="tel:${PW.phone}">Call shop</a>
        </div>
      </div>
    </div>
  </section>
`;
