import { LOCATIONS, getBookingUrl, getWhatsAppUrl } from '../../seo/constants.js';
import { getLandingPage } from '../landingPages.js';
import { formatLongDate } from '../prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

/** Shared end-of-post CTA for blog articles. */
export function blogBookCtaHtml({ highlight = 'newWay' } = {}) {
  const nwWa = getWhatsAppUrl(NW);
  const pwWa = getWhatsAppUrl(PW);
  const book = `href="${getBookingUrl()}" target="_blank" rel="noopener"`;

  // New Way always leads; 'both' adds the one-line Pakway mention for G-13 to G-16 readers.
  const shopLines = [
    `<p style="margin-top:14px;font-size:15px;">WhatsApp <a href="${nwWa}" target="_blank" rel="noopener">${NW.phoneDisplay}</a> (New Way F-10) or <a ${book}>book pickup on WhatsApp</a>.</p>`,
    highlight === 'both'
      ? `<p style="margin-top:8px;font-size:15px;">Live in G-13 to G-16? WhatsApp our sister shop <a href="${pwWa}" target="_blank" rel="noopener">${PW.name}</a> on ${PW.phoneDisplay}.</p>`
      : '',
  ].join('');

  return `
  <section class="section" style="padding-top:0;">
    <div class="container">
      <div class="cta" style="margin-top:32px;">
        <div>
          <h2 style="margin-top:6px">Ready to book pickup?</h2>
          <p style="margin-top:14px">Free collection across our <a href="/pickup-areas">Islamabad pickup areas</a> — no minimum order.</p>
          ${shopLines}
        </div>
        <div class="cta-actions">
          <a class="btn btn-primary btn-lg" ${book}>Book pickup</a>
          <a class="btn btn-ghost btn-lg" href="/services">See services</a>
        </div>
      </div>
    </div>
  </section>`;
}

/**
 * Contextual links from a blog post to the landing pages it relates to.
 * Anchor text comes from LANDING_PAGES so every link is descriptive.
 *
 * @param {{ lead: string, paths: string[] }} opts
 */
export function blogServiceLinksHtml({ lead, paths }) {
  const links = paths.map((path) => {
    const page = getLandingPage(path);
    if (!page) throw new Error(`No landing page registered for ${path}`);
    return `<a href="${page.path}">${page.anchor}</a>`;
  });
  const list =
    links.length > 2 ? `${links.slice(0, -1).join(', ')} and ${links[links.length - 1]}` : links.join(' and ');

  return `
  <section class="section" style="padding-top:0;">
    <div class="container blog-prose">
      <h2>Related services</h2>
      <p>${lead} ${list}.</p>
    </div>
  </section>`;
}

/** Visible post dates: "Published 14 October 2026 · Updated 19 November 2026 · 5 min read". */
export function blogMetaHtml({ publishedAt, updatedAt, readMinutes }) {
  const published = `Published <time datetime="${publishedAt}">${formatLongDate(publishedAt)}</time>`;
  const updated =
    updatedAt && updatedAt !== publishedAt
      ? ` · Updated <time datetime="${updatedAt}">${formatLongDate(updatedAt)}</time>`
      : '';
  return `<p class="lede blog-meta">${published}${updated} · ${readMinutes} min read</p>`;
}
