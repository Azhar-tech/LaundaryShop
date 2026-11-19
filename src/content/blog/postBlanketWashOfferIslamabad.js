import { blogBookCtaHtml, blogMetaHtml, blogServiceLinksHtml } from './blogCta.js';
import { CONTENT_UPDATED, LOCATIONS } from '../../seo/constants.js';
import { formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

const item = (categoryId, itemId) => getPriceItem(categoryId, itemId).price;
const rs = (amount) => formatPkr(amount);
const money = (amount) => `Rs. ${amount.toLocaleString('en-US')}`;

const BLANKET = item('winter-wear', 'blanket');
const FIVE_PAID = BLANKET * 4;
const FIVE_FULL = BLANKET * 5;
const BEDDING_LOAD =
  BLANKET +
  item('bedding', 'bed-sheet-double') +
  item('bedding', 'quilt-cover') +
  item('bedding', 'pillow-cover') * 2;

const PUBLISHED = '2026-10-14';
const READ_MINUTES = 5;

export const post = {
  slug: 'blanket-wash-offer-5th-free-islamabad',
  title: 'Blanket wash offer — Rs 800 each, 5th blanket free in Islamabad',
  seoTitle: 'Blanket Wash Offer Islamabad | LaundryCare.pk',
  description:
    'Wash blankets for Rs 800 each at LaundryCare.pk. Book five blankets in one order and the 5th wash is free — Rs 3,200 total. New Way F10 & Pak Way G15.',
  keywords:
    'blanket wash Islamabad, laundry offer Islamabad, wash blankets Rs 800, New Way F10, Pak Way G15, LaundryCare.pk',
  publishedAt: PUBLISHED,
  updatedAt: CONTENT_UPDATED,
  readMinutes: READ_MINUTES,
  excerpt:
    'Rs 800 per blanket wash — bring or book five together and the 5th blanket is completely free (Rs 3,200 for five). Valid at both our Islamabad shops.',
  priceCategories: ['winter-wear', 'bedding'],
  priceHeading: 'Winter wear and bedding prices in Islamabad',
  priceIntro: 'Official New Way prices from the F-10 shop for blankets, bedding and winter clothes.',
  html: `
  <section class="page-hero">
    <div class="container">
      <p class="blog-breadcrumb"><a href="/">Home</a> · <a href="/blog">Blog</a> · Blanket wash offer</p>
      <span class="eyebrow" style="margin-bottom:14px">Special offer</span>
      <h1>Blanket wash offer — Rs 800 each, 5th blanket free</h1>
      ${blogMetaHtml({ publishedAt: PUBLISHED, updatedAt: CONTENT_UPDATED, readMinutes: READ_MINUTES })}
      <p class="lede">
        <strong>A blanket wash costs ${rs(BLANKET)} at ${NW.name} in F-10, and when you send five blankets in one order the fifth wash is free, so five blankets cost ${money(FIVE_PAID)}.</strong> Pickup and delivery are free, with no minimum order. The offer is ongoing at both our Islamabad shops.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container blog-prose">
      <p>
        Winter is blanket season in Islamabad. At LaundryCare.pk we wash standard household blankets for <strong>${rs(BLANKET)} each</strong>, and with our <strong>ongoing offer</strong>, when you send <strong>five blankets in one order</strong>, the <strong>fifth wash is completely free</strong>.
      </p>

      <div class="blog-promo-box" role="region" aria-label="Blanket wash pricing">
        <p class="blog-promo-box-title">Blanket wash pricing</p>
        <div class="blog-promo-box-row">
          <span>1 blanket</span>
          <strong>${rs(BLANKET)}</strong>
        </div>
        <div class="blog-promo-box-row blog-promo-box-highlight">
          <span>5 blankets (same order)</span>
          <strong>${money(FIVE_PAID)} <span class="blog-promo-box-note">— 5th free</span></strong>
        </div>
        <p class="blog-promo-box-foot">You pay for four washes at ${rs(BLANKET)} each; we wash the fifth blanket on us.</p>
      </div>

      <h2>How it works</h2>
      <ol class="blog-offer-steps">
        <li>Collect <strong>five blankets</strong> for one pickup or one walk-in drop-off.</li>
        <li>Book on WhatsApp with the shop nearest you (see below).</li>
        <li>Mention <strong>“blanket offer — 5th free”</strong> so we apply ${money(FIVE_PAID)} for all five.</li>
        <li>We wash, dry, and return (or hand back at the counter) — usually within about 24 hours.</li>
      </ol>

      <h2>What the offer saves you</h2>
      <p>
        Without the offer, five blankets at ${rs(BLANKET)} each would come to ${money(FIVE_FULL)}. With the offer you pay ${money(FIVE_PAID)}, which saves ${rs(BLANKET)} and works out to ${rs((FIVE_PAID / 5))} per blanket on average. The more useful way to read it is by quantity:
      </p>
      <ul class="seo-checklist">
        <li>1 blanket: ${rs(BLANKET)}</li>
        <li>2 blankets: ${money(BLANKET * 2)}</li>
        <li>3 blankets: ${money(BLANKET * 3)}</li>
        <li>4 blankets: ${money(BLANKET * 4)}</li>
        <li>5 blankets in one order: ${money(FIVE_PAID)}, the same as four, because the fifth is free</li>
      </ul>
      <p>
        If you have four blankets, it may be worth checking whether a fifth standard household blanket can join the same order.
      </p>

      <h2>Available at both shops</h2>
      <p>
        This offer runs at <a href="/new-way-dry-cleaners-f10">New Way Dry Cleaners, F10 Idrees Market</a> (${NW.phoneDisplay}) and <a href="/pak-way-dry-cleaners-g15">Pak Way Dry Cleaners, G15 Century Mall Plaza</a> (${PW.phoneDisplay}). Same quality wash at either location, so pick the shop closer to your door or your route to work. The other prices on this page are New Way (F-10) prices; Pak Way prices may differ, call to confirm.
      </p>

      <h2>Simple terms</h2>
      <ul class="seo-checklist">
        <li>Applies to <strong>blanket wash</strong> only (not dry cleaning unless quoted separately).</li>
        <li>All <strong>five blankets must be on the same order</strong> — one pickup or one visit.</li>
        <li>Standard household blankets; very heavy comforters or oversized quilts may need a quick WhatsApp quote first.</li>
        <li>Offer is ongoing at both shops until we update this page.</li>
      </ul>
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container blog-prose">
      <h2>Build a whole winter wash around the offer</h2>
      <p>
        Blankets are rarely the only thing that needs washing when the cold sets in. Here is what a typical winter bedding load costs at New Way in F-10: one blanket (${rs(BLANKET)}), one double bed sheet (${rs(item('bedding', 'bed-sheet-double'))}), one quilt cover (${rs(item('bedding', 'quilt-cover'))}) and two pillow covers (${rs(item('bedding', 'pillow-cover') * 2)}) come to ${money(BEDDING_LOAD)}, with free pickup and delivery. A single bed sheet is ${rs(item('bedding', 'bed-sheet-single'))} instead of the double’s ${rs(item('bedding', 'bed-sheet-double'))}.
      </p>
      <p>
        The same pickup can carry your winter clothes. A jersey or sweater is ${rs(item('winter-wear', 'jersey-sweater'))}, a hoodie dry clean is ${rs(item('winter-wear', 'hoodie-dry-clean'))} and a pant coat is ${rs(item('winter-wear', 'pant-coat'))}. Pieces that need solvent are handled the way described on our page about <a href="/dry-cleaning-islamabad">dry cleaning for suits, sarees and bridal wear in Islamabad</a>, while blankets and bedding go through the wash cycle covered on <a href="/laundry-service-islamabad">wash and fold laundry pickup in Islamabad</a>.
      </p>

      <h2>Getting blankets ready for pickup</h2>
      <ul class="seo-checklist">
        <li>Gather all five before you book, so they go in one order and the offer applies.</li>
        <li>Check for marks, and mention any stain when you message so we know about it.</li>
        <li>Tell us if a blanket is unusually thick, oversized or delicate, and send a photo if you are unsure.</li>
        <li>Bag blankets together and keep them away from clothes with strong colour.</li>
      </ul>

      <h2>Questions people ask before booking</h2>
      <p>
        <strong>Is pickup really free?</strong> Yes. Pickup and delivery are free in covered areas, with no minimum order. New Way riders cover ${NW.pickupAreas}, and Pak Way riders cover ${PW.pickupAreas}.
      </p>
      <p>
        <strong>How long does it take?</strong> Most orders come back within about 24 hours. If you need them back by a particular night, ask about the window when you book.
      </p>
      <p>
        <strong>Can I add other laundry?</strong> Yes. One pickup can include blankets, bedding and clothes, and you can add steam press for office wear on the same order. See the <a href="/services#prices">full dry cleaning and laundry price list</a> for every item.
      </p>
    </div>
  </section>

  ${blogServiceLinksHtml({
    lead: 'Blankets are only part of winter care. For everyday clothes and bedding, and for pant coats and other pieces that need solvent, read about',
    paths: ['/laundry-service-islamabad', '/dry-cleaning-islamabad'],
  })}
  ${blogBookCtaHtml({ highlight: 'both' })}
`,
};
