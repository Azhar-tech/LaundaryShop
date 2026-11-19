import { blogBookCtaHtml, blogMetaHtml, blogServiceLinksHtml } from './blogCta.js';
import { CONTENT_UPDATED, LOCATIONS } from '../../seo/constants.js';
import { formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

const item = (categoryId, itemId) => getPriceItem(categoryId, itemId).price;
const rs = (amount) => formatPkr(amount);
const money = (amount) => `Rs. ${amount.toLocaleString('en-US')}`;

const PANT_COAT = item('winter-wear', 'pant-coat');
const PANT_DC = item('shirts-pants', 'pant-dry-clean');
const KAMEEZ_DC = item('shalwar-kameez', 'dry-clean');
const SHIRT = item('shirts-pants', 'shirt');
const SWEATER = item('winter-wear', 'jersey-sweater');

// Cost per wear when a pant coat is cleaned every 5 wears.
const PER_WEAR_AT_5 = PANT_COAT / 5;
const OUTFIT = PANT_COAT + SHIRT * 2;

const PUBLISHED = '2026-03-10';
const READ_MINUTES = 6;

export const post = {
  slug: 'how-often-dry-clean-suits-islamabad',
  title: 'How often should you dry clean suits in Islamabad?',
  seoTitle: 'How Often to Dry Clean Suits | LaundryCare.pk',
  description:
    'Office wear in Islamabad’s dust and heat: when to dry clean suits and blazers, spot care between visits, and where to get reliable dry cleaning in F10.',
  keywords:
    'dry cleaning Islamabad, dry clean suit frequency, dry cleaners near me Islamabad, New Way F10 dry cleaners',
  publishedAt: PUBLISHED,
  updatedAt: CONTENT_UPDATED,
  readMinutes: READ_MINUTES,
  excerpt:
    'You do not need to dry clean every suit after every wear. Here is a practical schedule for Islamabad’s climate and daily commutes.',
  priceCategories: ['winter-wear', 'shirts-pants', 'shalwar-kameez'],
  priceHeading: 'Dry cleaning prices for suits, shirts and kameez',
  priceIntro: 'Official New Way prices from the F-10 shop for suit pieces, shirts and formal kameez.',
  html: `
  <section class="page-hero">
    <div class="container">
      <p class="blog-breadcrumb"><a href="/">Home</a> · <a href="/blog">Blog</a> · Dry cleaning suits</p>
      <span class="eyebrow" style="margin-bottom:14px">Dry cleaning</span>
      <h1>How often should you dry clean suits in Islamabad?</h1>
      ${blogMetaHtml({ publishedAt: PUBLISHED, updatedAt: CONTENT_UPDATED, readMinutes: READ_MINUTES })}
      <p class="lede">
        <strong>Dry clean a suit about every 4–6 wears, or sooner after a spill, a sweaty day or a dusty event.</strong> Cleaning after every wear wears the fabric out faster than it helps. At ${NW.name} in F-10 a pant coat is ${rs(PANT_COAT)} and a pant dry clean is ${rs(PANT_DC)}, with free pickup and delivery.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container blog-prose">
      <p>
        Dust on Margalla breeze days, AC in the office, and wedding season all affect how fast formal wear picks up odour or marks. Dry cleaning too often wears fabric; too rarely and collars look tired. This guide is for anyone searching <strong>dry cleaners near me in Islamabad</strong> who wants a simple routine.
      </p>

      <h2>General rule: not after every wear</h2>
      <p>
        Unless you spilled chai or rode in heavy traffic with windows down, most wool or wool-blend suits only need <strong>dry cleaning every 4–6 wears</strong>. Between visits, hang the suit on a shaped hanger in a ventilated cupboard — never cram it into a plastic dry-clean bag long term.
      </p>

      <h2>What it costs, and why not to over-clean</h2>
      <p>
        The price list for our F-10 shop shows a pant coat at ${rs(PANT_COAT)}. If you clean it every five wears, that is ${rs(PER_WEAR_AT_5)} per wear. Clean it after every wear and each outing costs the full ${rs(PANT_COAT)}, with more solvent cycles on the fabric and no better result. Trousers on their own are ${rs(PANT_DC)} for a dry clean, which is useful when only the trousers need attention, and a shirt is ${rs(SHIRT)}. A pant coat with two shirts comes to ${money(OUTFIT)}.
      </p>

      <h2>Islamabad-specific factors</h2>
      <p>
        Construction dust, pollen, and dry summer air mean lapels and shoulders can look dull faster than in coastal cities. Brush suits lightly after outdoor events, and air them near a fan before storing. For heavy commutes on Murree Road or expressways, rotate two jackets so each rests between wears.
      </p>

      <h2>Signs a suit is ready for the cleaner</h2>
      <ul class="seo-checklist">
        <li>A visible mark or stain that has not lifted with gentle dabbing</li>
        <li>A stale or smoky smell that airing overnight does not clear</li>
        <li>Collars, cuffs or underarms that look tired or discoloured</li>
        <li>Lapels and shoulders that look dull even after brushing</li>
        <li>Four to six wears since the last clean, even if nothing looks wrong</li>
      </ul>
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container blog-prose">
      <h2>Shirts, kameez, and blended formals</h2>
      <p>
        Cotton office shirts often suit <a href="/ironing-service-islamabad">steam press or wash-and-press</a> more than full solvent cleaning. Structured kameez with heavy embroidery or silk blends should go to professional <a href="/dry-cleaning-islamabad">dry cleaning in Islamabad</a> — home washing can shrink lining or dull threadwork. A shalwar kameez dry clean is ${rs(KAMEEZ_DC)} at New Way, while a wash and press is ${rs(item('shalwar-kameez', 'wash-press'))}.
      </p>

      <h2>Coats and winter wear</h2>
      <p>
        Heavier layers need the same care as suits, just less often. A jersey or sweater is ${rs(SWEATER)} and a hoodie dry clean is ${rs(item('winter-wear', 'hoodie-dry-clean'))}. Clean winter pieces before you store them for the season and again when you bring them out if they have been packed away for months, so that dust and moisture do not set into the fibres.
      </p>

      <h2>Spot cleaning between full cleans</h2>
      <p>
        Dab (do not rub) fresh stains with a clean cloth. Bring the garment in sooner rather than later — set stains need more cycles. Photo the mark on WhatsApp when you book; we can tell you if it needs full dry clean or spot work only.
      </p>

      <h2>Before a wedding, interview or big meeting</h2>
      <p>
        Plan the clean a few days ahead rather than the night before. Standard dry cleaning takes about 24 hours, and same-day is available for many everyday items if you ask when you book. Bridal and heavily embellished pieces may take longer, so tell us the date of the function and we will confirm a realistic window rather than promise a rushed one.
      </p>

      <h2>How pickup works for suits</h2>
      <p>
        Message the shop on WhatsApp with your sector and a time window, and choose a 30-minute slot. The rider collects your suits, each garment is hand-checked, spot-treated, solvent-cleaned and pressed, and it comes back on a hanger in a protective cover. Pickup and delivery are free in covered areas with no minimum order. ${PW.name} prices may differ from the New Way list, call to confirm.
      </p>

      <h2>Where to dry clean in Islamabad</h2>
      <p>
        <a href="/new-way-dry-cleaners-f10">New Way Dry Cleaners</a> at F10/2 Idrees Market has handled suits, bridal wear, and coats since ${NW.sinceYear}, with free pickup across F sectors, E-11, Bahria, and DHA. For G-13 to G-16, <a href="/dry-cleaners-near-me-islamabad">Pak Way G15</a> is often closer — same quality bar, different doorstep routes. See <a href="/services#prices">every price on our services page</a> before you book.
      </p>
    </div>
  </section>

  ${blogServiceLinksHtml({
    lead: 'To get a suit cleaned or pressed, read about',
    paths: ['/dry-cleaning-islamabad', '/ironing-service-islamabad', '/dry-cleaners-near-me-islamabad'],
  })}
  ${blogBookCtaHtml({ highlight: 'newWay' })}
`,
};
