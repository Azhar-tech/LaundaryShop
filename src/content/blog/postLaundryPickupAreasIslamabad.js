import { blogBookCtaHtml, blogServiceLinksHtml } from './blogCta.js';
import { LOCATIONS } from '../../seo/constants.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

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
  readMinutes: 4,
  excerpt:
    'Two shops, one umbrella brand — here is how we split pickup routes between New Way (F10) and Pak Way (G15), and how to book the shop nearest you.',
  html: `
  <section class="page-hero">
    <div class="container">
      <p class="blog-breadcrumb"><a href="/">Home</a> · <a href="/blog">Blog</a> · Pickup areas</p>
      <span class="eyebrow" style="margin-bottom:14px">Service areas</span>
      <h1>Laundry pickup areas in Islamabad — F10, G15 &amp; twin cities</h1>
      <p class="lede blog-meta">Published 5 March 2026 · Updated 19 November 2026 · ${4} min read</p>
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
