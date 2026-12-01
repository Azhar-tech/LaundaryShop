import { useRef } from 'react';
import { PageContent } from '../PageContent.jsx';
import { HomeHero } from '../components/HomeHero.jsx';
import { HomeStats } from '../components/HomeStats.jsx';
import { HomeRibbons } from '../components/HomeRibbons.jsx';
import { useHomeMotion } from '../motion/useHomeMotion.js';
import { PageSeo } from '../seo/PageSeo.jsx';
import { ReviewsSection } from '../components/ReviewsSection.jsx';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { getFaqJsonLd } from '../seo/faqData.js';
import { buildFaqSectionHtml } from '../seo/faqMarkup.js';
import { DUAL_SHOPS_SECTION } from '../content/seo/shopSections.js';
import { getOrganizationJsonLd } from '../seo/localBusinessJsonLd.js';
import { PRICE_TEASER_HTML, SERVICE_LINKS_HTML } from '../content/seo/homeSections.js';
import { buildPickupSectionHtml } from '../content/seo/pickupSection.js';
import { getPickupHowToJsonLd } from '../seo/howToJsonLd.js';
import { LOCATIONS } from '../seo/constants.js';
import { formatPkr, getPriceItem } from '../content/prices.js';
import { BOOKING_ATTRS } from '../seo/landingHtml.js';

const NW = LOCATIONS.newWay;
const SOFA_FROM = formatPkr(getPriceItem('sofa', 'per-seat').price);

/** Keyword link at the foot of each service card. */
const more = (href, text, extra = '') => `<a class="svc-more" href="${href}"${extra}>${text} →</a>`;

const MARKUP_RAW = `<!--slot:ribbons-->
  <!--slot:stats-->

  <!-- Trust strip -->
  <section class="trust-strip" aria-label="Trust and quality highlights">
    <div class="container">
      <span class="item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg> Hand-checked garments</span>
      <span class="item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l3-3 3 3 6-6 6 6"/></svg> Pet-safe, eco solvents</span>
      <span class="item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> 24h standard, same-day available</span>
      <span class="item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 20l8.84-7.61a5.5 5.5 0 0 0 0-7.78z"/></svg> Loved by F10, F11, E11 &amp; G9</span>
    </div>
  </section>

  <!-- SERVICES -->\n  <section class="section">\n    <div class="container">\n      <div class="section-head">\n        <div class="h-left">\n          <span class="eyebrow">What we do</span>\n          <h2>Care for every fibre, from a silk dupatta to your sofa.</h2>\n        </div>\n        <p class="lede" style="max-width:460px">\n          Everything is cleaned at our own shop in F-10 Idrees Market — spot-treated by hand, pressed on commercial equipment. See <a href="/services">all services and prices</a>, or check the <a href="/pickup-areas">free pickup areas</a>.\n        </p>\n      </div>\n\n      <div class="services-grid">\n        <article class="svc-card">\n          <div class="svc-icon">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12l-1 3H7L6 4z"/><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M12 11v7"/><circle cx="12" cy="11" r="1.4"/></svg>\n          </div>\n          <h3>Dry Cleaning</h3>\n          <p>Suits, sarees, kameez, coats, bridal — gentle solvents and hand finishing for fabrics that can't take water.</p>
          ${more('/dry-cleaning-islamabad', 'Dry cleaning in Islamabad')}\n        </article>\n\n        <article class="svc-card">\n          <div class="svc-icon">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="6"/><circle cx="12" cy="13" r="2.4"/><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="7.5" cy="6.5" r=".8"/><circle cx="10.5" cy="6.5" r=".8"/></svg>\n          </div>\n          <h3>Wash &amp; Fold</h3>\n          <p>Everyday laundry washed, dried and folded with care. Sorted by colour, fabric-softened, ready to put away.</p>
          ${more('/laundry-service-islamabad', 'Wash &amp; fold laundry pickup')}\n        </article>\n\n        <article class="svc-card">\n          <div class="svc-icon">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14l4-9 7 1-2 9z"/><path d="M6 14l9 1 3 5H4z"/><path d="M9 19c0 1.5 1 2 2 2M13 19c0 1.5 1 2 2 2"/></svg>\n          </div>\n          <h3>Steam Press</h3>\n          <p>Crisp creases, no scorch marks. Industrial steam press for shirts, trousers, kameez and uniforms.</p>
          ${more('/ironing-service-islamabad', 'Ironing &amp; steam press service')}\n        </article>\n\n        <article class="svc-card">\n          <div class="svc-icon">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M5 14V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5"/><path d="M3 14h18"/><path d="M8 9v5M16 9v5"/></svg>\n          </div>\n          <h3>Sofa Cleaning</h3>\n          <p>Steam and shampoo extraction at your home. Lifts stains, dust and odours from fabric sofas, from ${SOFA_FROM} a seat.</p>
          ${more('/sofa-cleaning-islamabad', 'Sofa cleaning at home in Islamabad')}\n        </article>\n\n        <article class="svc-card">\n          <div class="svc-icon">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="1"/><path d="M3 9h18M3 12h18M3 15h18"/><path d="M7 6V4M17 6V4M7 20v-2M17 20v-2"/></svg>\n          </div>\n          <h3>Carpet Cleaning</h3>\n          <p>Pickup, shampoo, sun-dry and back to your floor — looking and smelling fresh, never re-wetting overnight.</p>
          ${more('/carpet-cleaning-islamabad', 'Carpet washing in Islamabad')}\n        </article>\n\n        <article class="svc-card svc-card-pickup" style="background: linear-gradient(160deg, var(--blue-700), var(--blue-800)); color: white; border-color: transparent;">\n          <div class="svc-icon" style="background: rgba(255,255,255,.14); color: white;">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 17h6V8.5L17 5h-3"/><rect x="3" y="5" width="11" height="12" rx="1"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="19" r="2"/></svg>\n          </div>\n          <h3 style="color:white">Free pickup &amp; drop</h3>\n          <p style="color:rgba(255,255,255,.85)">Across F-6 to F-11, E-11, G-9, G-10, Bahria Town &amp; DHA. Tap a button — our rider is on the way.</p>\n          <div style="margin-top: 22px; padding-top: 18px; border-top: 1px dashed rgba(255,255,255,.18); display:flex; justify-content:space-between; align-items:center;">\n            <span style="font-size:12.5px; color:rgba(255,255,255,.7);">No minimum order</span>\n            <a ${BOOKING_ATTRS} style="color:white; font-weight:600; font-size:14px; text-decoration:underline; text-underline-offset:4px;">Book now →</a>\n          </div>\n        </article>\n      </div>\n    </div>\n  </section>\n\n${SERVICE_LINKS_HTML}\n\n${PRICE_TEASER_HTML}\n\n  <!-- WHY CHOOSE US -->\n  <section class="section why">\n    <div class="container">\n      <div class="section-head">\n        <div class="h-left">\n          <span class="eyebrow">Why LaundryCare.pk</span>\n          <h2>Careful enough for your bridal lehenga. Quick enough for Monday's shirts.</h2>\n        </div>\n      </div>\n\n      <div class="features-grid">\n        <div class="feat">\n          <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg></div>\n          <h3>Hand-checked twice</h3>\n          <p>Every garment is inspected when it arrives and again before it goes back in your hands.</p>\n        </div>\n        <div class="feat">\n          <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 12l7-9 7 9"/></svg></div>\n          <h3>Gentle on fabric</h3>\n          <p>Modern solvents and low-heat finishing keep colours bright and fibres strong — wear after wear.</p>\n        </div>\n        <div class="feat">\n          <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M8 4v4M16 4v4"/></svg></div>\n          <h3>On-time, every time</h3>\n          <p>Pickup and delivery in the slot you choose. We text you when your order is ready.</p>\n        </div>\n        <div class="feat">\n          <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg></div>\n          <h3>Honest pricing</h3>\n          <p>We publish our standard rates and confirm your final price on WhatsApp before we start, so there are no surprise charges afterwards. <a href="/services#prices">See the price list</a>.</p>\n        </div>\n      </div>\n    </div>\n  </section>\n\n${buildPickupSectionHtml()}\n\n  __FAQ__\n\n  <!--slot:reviews-->\n\n  __DUAL_SHOPS__

  <!-- CTA -->\n  <section style="padding: 0 0 96px;">\n    <div class="container">\n      <div class="cta">\n        <div>\n          <h2 style="margin-top:6px">Got a pile waiting? We'll come pick it up.</h2>\n          <p style="margin-top:14px">Book before 5pm for same-day pickup. No minimum order, no delivery charge, anywhere in our pickup areas.</p>\n        </div>\n        <div class="cta-actions">\n          <a class="btn btn-primary btn-lg" ${BOOKING_ATTRS}>Book pickup\n            <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>\n          </a>\n          <a class="btn btn-ghost btn-lg" href="/pickup-areas">See pickup areas</a>\n        </div>\n      </div>\n    </div>\n  </section>`;

/** Wraps each word of the plain-text section headings so they can rise in one after another. */
function splitHeadings(html) {
  return html.replace(/<h2((?:(?!shop-picker-name)[^>])*)>([^<]+)<\/h2>/g, (_, attrs, text) => {
    const words = text
      .trim()
      .split(/\s+/)
      .map((word, i) => `<span class="w"><span style="--w:${i}">${word}</span></span>`)
      .join(' ');
    return `<h2${attrs}>${words}</h2>`;
  });
}

const MARKUP_FILLED = MARKUP_RAW.replace('__DUAL_SHOPS__', DUAL_SHOPS_SECTION)
  .replace(
  '__FAQ__',
  buildFaqSectionHtml(undefined, {
    footerHtml:
      `<p class="lede" style="margin-top:24px; max-width:56ch; font-size:15px;">Visit <a href="/new-way-dry-cleaners-f10">New Way in F-10</a> or WhatsApp ${NW.phoneDisplay}. Explore <a href="/dry-cleaning-islamabad">dry cleaning</a>, <a href="/laundry-service-islamabad">laundry</a>, <a href="/ironing-service-islamabad">ironing</a>, <a href="/sofa-cleaning-islamabad">sofa cleaning</a> &amp; <a href="/carpet-cleaning-islamabad">carpet washing</a>. Tips on our <a href="/blog">blog</a>.</p>`,
  }),
);

const MARKUP = splitHeadings(MARKUP_FILLED);

export default function Home() {
  const rootRef = useRef(null);
  useHomeMotion(rootRef);

  return (
    <>
      <PageSeo path="/" />
      <JsonLdScript id="ld-organization" json={getOrganizationJsonLd()} />
      <JsonLdScript id="ld-faq-home" json={getFaqJsonLd()} />
      <JsonLdScript id="ld-howto-pickup-home" json={getPickupHowToJsonLd('/')} />
      <div className="home" ref={rootRef}>
        <HomeHero />
        <PageContent html={MARKUP} slots={{ ribbons: <HomeRibbons />, stats: <HomeStats />, reviews: <ReviewsSection /> }} />
      </div>
    </>
  );
}
