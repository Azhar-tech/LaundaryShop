import { blogBookCtaHtml, blogServiceLinksHtml } from './blogCta.js';
import { LOCATIONS } from '../../seo/constants.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

export const post = {
  slug: 'blanket-wash-offer-5th-free-islamabad',
  title: 'Blanket wash offer — Rs 800 each, 5th blanket free in Islamabad',
  seoTitle: 'Blanket Wash Offer Islamabad | LaundryCare.pk',
  description:
    'Wash blankets for Rs 800 each at LaundryCare.pk. Book five blankets in one order and the 5th wash is free — Rs 3,200 total. New Way F10 & Pak Way G15.',
  keywords:
    'blanket wash Islamabad, laundry offer Islamabad, wash blankets Rs 800, New Way F10, Pak Way G15, LaundryCare.pk',
  publishedAt: '2026-10-14',
  readMinutes: 3,
  excerpt:
    'Rs 800 per blanket wash — bring or book five together and the 5th blanket is completely free (Rs 3,200 for five). Valid at both our Islamabad shops.',
  html: `
  <section class="page-hero">
    <div class="container">
      <p class="blog-breadcrumb"><a href="/">Home</a> · <a href="/blog">Blog</a> · Blanket wash offer</p>
      <span class="eyebrow" style="margin-bottom:14px">Special offer</span>
      <h1>Blanket wash offer — Rs 800 each, 5th blanket free</h1>
      <p class="lede blog-meta">Published 14 October 2026 · 3 min read</p>
      <p class="lede">
        Winter is blanket season in Islamabad. At LaundryCare.pk we wash standard household blankets for <strong>Rs 800 each</strong> — and with our <strong>ongoing offer</strong>, when you send <strong>five blankets in one order</strong>, the <strong>fifth wash is completely free</strong>.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container blog-prose">
      <div class="blog-promo-box" role="region" aria-label="Blanket wash pricing">
        <p class="blog-promo-box-title">Blanket wash pricing</p>
        <div class="blog-promo-box-row">
          <span>1 blanket</span>
          <strong>Rs 800</strong>
        </div>
        <div class="blog-promo-box-row blog-promo-box-highlight">
          <span>5 blankets (same order)</span>
          <strong>Rs 3,200 <span class="blog-promo-box-note">— 5th free</span></strong>
        </div>
        <p class="blog-promo-box-foot">You pay for four washes at Rs 800 each; we wash the fifth blanket on us.</p>
      </div>

      <h2>How it works</h2>
      <ol class="blog-offer-steps">
        <li>Collect <strong>five blankets</strong> for one pickup or one walk-in drop-off.</li>
        <li>Book on WhatsApp with the shop nearest you (see below).</li>
        <li>Mention <strong>“blanket offer — 5th free”</strong> so we apply Rs 3,200 for all five.</li>
        <li>We wash, dry, and return (or hand back at the counter) — usually within about 24 hours.</li>
      </ol>

      <h2>Available at both shops</h2>
      <p>
        This offer runs at <a href="/new-way-dry-cleaners-f10">New Way Dry Cleaners, F10 Idrees Market</a> (${NW.phoneDisplay}) and <a href="/pak-way-dry-cleaners-g15">Pak Way Dry Cleaners, G15 Century Mall Plaza</a> (${PW.phoneDisplay}). Same quality wash at either location — pick the shop closer to you or use <a href="/contact#book">contact &amp; pickup booking</a>.
      </p>

      <h2>Simple terms</h2>
      <ul class="seo-checklist">
        <li>Applies to <strong>blanket wash</strong> only (not dry cleaning unless quoted separately).</li>
        <li>All <strong>five blankets must be on the same order</strong> — one pickup or one visit.</li>
        <li>Standard household blankets; very heavy comforters or oversized quilts may need a quick WhatsApp quote first.</li>
        <li>Offer is ongoing at both shops until we update this page.</li>
      </ul>
      <p>
        Need regular laundry too? See our <a href="/laundry-service-islamabad">laundry pickup service</a> or browse more tips on the <a href="/blog">blog</a>.
      </p>
 
  ${blogServiceLinksHtml({ lead: 'Blankets are only part of winter care. For everyday clothes and bedding, and for pant coats and other pieces that need solvent, read about', paths: ['/laundry-service-islamabad', '/dry-cleaning-islamabad'] })}   </div>
  </section>
  ${blogBookCtaHtml({ highlight: 'both' })}
`,
};
