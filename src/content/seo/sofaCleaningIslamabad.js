import {
  areasHtml,
  breadcrumbHtml,
  landingImg,
  processSectionHtml,
  quoteCtaHtml,
  relatedLinksHtml,
} from '../../seo/landingHtml.js';
import { LOCATIONS, getWhatsAppUrl } from '../../seo/constants.js';
import { formatPkr, getPriceItem } from '../prices.js';

const NW = LOCATIONS.newWay;
const price = (itemId) => formatPkr(getPriceItem('sofa', itemId).price);
const SOFA_WA = getWhatsAppUrl(NW, "Hi, I'd like to book sofa cleaning at home. My area is: ");
const P = 'style="margin-top:14px; font-size:16.5px; line-height:1.7;"';

const sofaImg = landingImg({
  src: '/sofaCleaning.webp',
  alt: 'Fabric sofa being cleaned at home with a steam extraction tool in Islamabad',
  width: 1536,
  height: 1024,
});

/** /sofa-cleaning-islamabad — sofa cleaning done at the customer's home. */
export const SOFA_MARKUP = `
  <section class="page-hero">
    <div class="container">
      ${breadcrumbHtml('Sofa cleaning')}
      <span class="eyebrow" style="margin-bottom:14px">Sofa cleaning Islamabad</span>
      <h1>Sofa cleaning in Islamabad — done at your home</h1>
      <p class="lede">
        Our team comes to your home with a steam and shampoo extraction machine and cleans the sofa where it stands. From ${price('per-seat')} a seat (minimum 4 seats), a 5-seater set ${price('five-seater')}. Send a photo on WhatsApp and we confirm the price before we come.
      </p>
      <div style="display:flex; gap:10px; margin-top:24px; flex-wrap:wrap">
        <a class="btn btn-primary" href="${SOFA_WA}" target="_blank" rel="noopener">Book sofa cleaning on WhatsApp</a>
        <a class="btn btn-ghost" href="#prices">See sofa prices</a>
      </div>
    </div>
  </section>

  <!--slot:prices-->

  <section class="section">
    <div class="container">
      <div style="display:grid; grid-template-columns: 1fr 1.1fr; gap:48px; align-items:center;">
        <div class="svc-visual-card">${sofaImg}</div>
        <div>
          <span class="eyebrow">At your home</span>
          <h2 style="margin-top:14px">What happens when we clean your sofa</h2>
          <p style="margin-top:18px; font-size:16.5px; line-height:1.7;">
            A fabric sofa holds more than it shows: dust, sweat, food crumbs, pet hair and the grey film that builds up on the arms and the front of the seats. Vacuuming lifts the surface; it does not reach what has soaked into the foam. Extraction does.
          </p>
          <p ${P}>
            We start by vacuuming every seat, back and cushion. Marks such as tea, food and everyday grime are pre-treated by hand. Then the machine sprays a hot cleaning solution into the fabric and pulls it straight back out, with the dirt, in the same pass. Where a seat is very soiled we go over it again with shampoo and a soft brush before the final rinse-and-extract.
          </p>
          <p ${P}>
            Because the water is pulled back out, the fabric is left damp, not wet. Nothing leaves your house and there is no week without a sofa.
          </p>
        </div>
      </div>
    </div>
  </section>

  ${processSectionHtml({
    eyebrow: 'How it works',
    heading: 'Photo, home visit, then let it dry',
    lede: 'No minimum beyond 4 seats. The price is confirmed before we arrive.',
    steps: [
      {
        title: 'Send a photo',
        text: `WhatsApp ${NW.phoneDisplay} a photo of the sofa, the number of seats and your sector. We confirm the price and a time.`,
      },
      {
        title: 'We come to you',
        text: 'Our team arrives with the extraction machine, vacuums, treats marks, then steam-cleans and extracts every seat.',
      },
      {
        title: 'Let it dry',
        text: 'Keep a fan on and a window open. Sit on it once the fabric is dry to the touch, so it dries flat and even.',
      },
    ],
  })}

  <section class="section" style="background: var(--blue-50);">
    <div class="container blog-prose">
      <h2>What we clean</h2>
      <ul class="seo-checklist">
        <li>Fabric sofas: single seaters, 3+2+1 sets, 5-seaters, 7-seaters and L-shapes</li>
        <li>Dewans and sofa-cum-beds</li>
        <li>Loose seat and back cushions, including the zipped covers</li>
        <li>Dining chairs and mattresses — ask on WhatsApp for a price</li>
      </ul>
      <h2>Leather and stain-heavy sofas</h2>
      <p>
        Leather needs a different cleaner and a conditioner, not water extraction, and very stained fabric needs extra time on each seat. Both are quoted separately. Send a clear photo of the worst seat in daylight and we will tell you what we can do and what it costs before we book.
      </p>
      <h2>Before we arrive</h2>
      <ul class="seo-checklist">
        <li>Clear small things off and around the sofa so the team can reach every side</li>
        <li>Keep a power socket free near the sofa for the machine</li>
        <li>Tell us about any stain you have already treated at home, and with what</li>
        <li>Keep children and pets away from the damp fabric until it dries</li>
      </ul>
      <h2>Stains: what to expect</h2>
      <p>
        Most food, tea, sweat and everyday dirt come out. Old ink, dye that has run from a cushion cover, and burns may only fade, because they have changed the fibre itself. We would rather tell you that from the photo than promise it and disappoint you. If you have spilled something fresh, blot it with a dry white cloth and do not rub — rubbing pushes it deeper.
      </p>
      <p>
        Washing curtains or a carpet at the same time? Carpets go to our <a href="/carpet-cleaning-islamabad">carpet washing</a> service, which is picked up from your home and washed at the shop. Clothes and bedding can go with the same rider on a <a href="/laundry-service-islamabad">wash and fold</a> pickup.
      </p>
    </div>
  </section>

  ${areasHtml({
    heading: 'Where we clean sofas at home',
    intro: 'The team travels to the same sectors our pickup riders cover.',
  })}

  __FAQ__

  ${relatedLinksHtml('/sofa-cleaning-islamabad')}

  ${quoteCtaHtml({
    heading: 'Send a sofa photo. Get a price.',
    text: `WhatsApp ${NW.phoneDisplay} with the photo, seat count and your sector.`,
  })}
`;
