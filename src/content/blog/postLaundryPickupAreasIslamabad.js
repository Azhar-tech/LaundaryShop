import { blogBookCtaHtml, blogServiceLinksHtml } from './blogCta.js';
import { LOCATIONS } from '../../seo/constants.js';
import { formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

const rs = (categoryId, itemId) => formatPkr(getPriceItem(categoryId, itemId).price);

// TODO(owner): this guide lists only the pickup areas held in constants.js and existing site copy.
// Per-sector pickup days and time windows are not recorded anywhere yet. Send them to add a
// real timetable (and sector pages) instead of guessing here.

export const post = {
  slug: 'laundry-pickup-areas-islamabad-f10-g15',
  title: 'Laundry pickup areas in Islamabad — F10, G15 & twin cities',
  seoTitle: 'Laundry Pickup Areas Islamabad | LaundryCare.pk',
  description:
    'Which Islamabad and Rawalpindi neighbourhoods get free laundry pickup from LaundryCare.pk — New Way F10, Pak Way G15, Bahria, DHA, and nearby sectors.',
  keywords:
    'laundry pickup Islamabad, laundry delivery F10, G15 laundry, Bahria laundry pickup, LaundryCare.pk areas',
  publishedAt: '2026-03-05',
  updatedAt: '2026-11-19',
  readMinutes: 6,
  excerpt:
    'Two shops, one umbrella brand — here is how we split pickup routes between New Way (F10) and Pak Way (G15), and how to book the shop nearest you.',
  html: `
  <section class="page-hero">
    <div class="container">
      <p class="blog-breadcrumb"><a href="/">Home</a> · <a href="/blog">Blog</a> · Pickup areas</p>
      <span class="eyebrow" style="margin-bottom:14px">Service areas</span>
      <h1>Laundry pickup areas in Islamabad — F10, G15 &amp; twin cities</h1>
      <p class="lede blog-meta">Published 5 March 2026 · Updated 19 November 2026 · ${6} min read</p>
      <p class="lede">
        <strong>Laundry pickup in Islamabad</strong> should not mean guessing whether a rider will reach your sector. LaundryCare.pk runs two shops — <strong>New Way</strong> and <strong>Pak Way</strong> — with routes built around where each storefront already serves walk-in customers.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container blog-prose">
      <h2>New Way F10 — central &amp; west Islamabad</h2>
      <p>
        From <a href="/new-way-dry-cleaners-f10">New Way at F10/2 Idrees Market</a>, free pickup typically covers F-6 through F-11, E-11, G-9, G-10, and many addresses toward Bahria Town and DHA Islamabad. Riders leave from a shop that processes everything on site — no sending your clothes to an unknown third party.
      </p>

      <h2>Pak Way G15 — G sectors &amp; west growth corridor</h2>
      <p>
        <a href="/pak-way-dry-cleaners-g15">Pak Way Dry Cleaners</a> sits in Century Mall Plaza, G15 Markaz — ideal if you live in G-13, G-14, G-15, G-16, or nearby housing schemes west of the city. WhatsApp <strong>${PW.phoneDisplay}</strong> for G-sector slots; the team shares the same wash, dry-clean, and press standards as New Way.
      </p>

      <h2>Rawalpindi &amp; “twin city” bookings</h2>
      <p>
        Parts of Rawalpindi and connecting areas are covered depending on distance and slot availability. Send your pin or society name on WhatsApp before booking — we confirm yes/no the same day rather than leaving you waiting at the window.
      </p>

      <h2>Which shop covers your sector</h2>
      <p>
        The simplest way to read the map is by sector. <strong>${NW.name}</strong> riders cover ${NW.pickupAreas}. <strong>${PW.name}</strong> riders cover ${PW.pickupAreas}. The F sectors, E-11, G-9 and G-10 run from the F-10 counter, while G-13 to G-16 run from the G-15 counter. If you live between the two, send your pin on WhatsApp to either shop and we route the order to the closer one rather than asking you to guess.
      </p>
      <p>
        Both shops also take walk-ins every day, ${NW.name} ${NW.hoursShort} and ${PW.name} ${PW.hoursShort}, so you are never forced to wait for a rider. The <a href="/laundry-near-me-islamabad">laundry near me page</a> and the <a href="/dry-cleaners-near-me-islamabad">dry cleaners near me page</a> show both counters, their maps and their phone numbers side by side.
      </p>

      <h2>How booking a pickup works</h2>
      <ol class="blog-offer-steps">
        <li>Message the shop that covers your sector on WhatsApp, or call it.</li>
        <li>Tell us your sector or society, a time window, and what you are sending. A photo of the pile helps us confirm the service and the quote.</li>
        <li>Choose a 30-minute slot. The rider arrives in a uniform and gives you a receipt.</li>
        <li>Your order is sorted, cleaned and pressed in our own shop.</li>
        <li>It comes back free of charge, usually within about 24 hours, on hangers in protective covers or folded.</li>
      </ol>
      <p>
        The same steps are set out on our <a href="/services#pickup">pickup and delivery section</a>, and the <a href="/contact#book">contact page</a> has both shops' WhatsApp links. We confirm your pickup time when you book, because slots depend on the route that day.
      </p>

      <h2>What you can send with the rider</h2>
      <p>
        A pickup can carry a wash basket, dry-clean pieces and press-only items at the same time. Everyday clothes and bedding go to <a href="/laundry-service-islamabad">wash and fold laundry pickup in Islamabad</a>. Suits, sarees, coats and bridal wear go to <a href="/dry-cleaning-islamabad">dry cleaning for suits, sarees and bridal wear in Islamabad</a>. Shirts and kameez you already washed can be steam pressed, as described on <a href="/ironing-service-islamabad">ironing and steam press with free pickup</a>. Sofa and carpet jobs are quoted separately from a photo on WhatsApp.
      </p>

      <h2>What pickup costs</h2>
      <p>
        Pickup and delivery are free in the covered areas, with no minimum order. You pay only for the cleaning. At ${NW.name} in F-10 a shirt is ${rs('shirts-pants', 'shirt')}, a shalwar kameez wash and press is ${rs('shalwar-kameez', 'wash-press')}, a single bed sheet is ${rs('bedding', 'bed-sheet-single')} and a pant coat is ${rs('winter-wear', 'pant-coat')}. The whole list is on our <a href="/services#prices">price page</a>. Pak Way prices may differ, call to confirm on ${PW.phoneDisplay}.
      </p>

      <h2>Tips for a smooth first pickup</h2>
      <ul class="seo-checklist">
        <li>Send your sector or society name with the booking, not only a street number.</li>
        <li>Keep the pile bagged and ready before the slot begins.</li>
        <li>Separate dry-clean pieces from the wash basket and tell the rider which pile is which.</li>
        <li>Mention any urgent item when you book, and ask whether same-day is possible for it.</li>
        <li>Check the receipt the rider gives you and keep it until your order is back.</li>
      </ul>

      <h2>What pickup includes</h2>
      <ul class="seo-checklist">
        <li>Wash &amp; fold, dry cleaning, steam press — or a mixed bag</li>
        <li>Return delivery in the slot you choose</li>
        <li>No minimum order in covered zones</li>
        <li>Walk-in option: New Way ${NW.hoursShort}, Pak Way ${PW.hoursShort}, daily at either shop</li>
      </ul>
      <p>
        For service details see our <a href="/laundry-service-islamabad">laundry service page</a> and <a href="/contact">contact &amp; maps</a>. Not sure which shop is closer? Use <a href="/laundry-near-me-islamabad">laundry near me</a> tips or message both numbers — we will point you to the right rider.
      </p>
    </div>
  </section>
  ${blogServiceLinksHtml({ lead: 'Once you know which shop covers your sector, find your counter with', paths: ['/laundry-near-me-islamabad', '/dry-cleaners-near-me-islamabad', '/laundry-service-islamabad'] })}   </div>
  ${blogBookCtaHtml({ highlight: 'both' })}
`,
};
