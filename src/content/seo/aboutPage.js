import {
  LOCATIONS,
  getGoogleRating,
  getLocationMapsDirectionsUrl,
  hoursToWords,
} from '../../seo/constants.js';
import { areasHtml, lastUpdatedHtml } from '../../seo/landingHtml.js';
import { formatLongDate, formatMonthYear, PRICES_UPDATED } from '../prices.js';
import { getOwnerProfile } from '../team.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function ownerSectionHtml() {
  const owner = getOwnerProfile();
  if (!owner) return '';
  return `
  <section class="section">
    <div class="container blog-prose">
      <h2>Who runs the shops</h2>
      <p><strong>${esc(owner.name)}</strong>${owner.role ? `, ${esc(owner.role)}` : ''}</p>
      <p>${esc(owner.bio)}</p>
    </div>
  </section>`;
}

/** Full /about markup: 700+ words built only from constants.js and the site's published process copy. */
export function buildAboutMarkup() {
  const rating = getGoogleRating(NW);
  const ratingCard = rating
    ? `
        <article style="padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Google rating</h3>
          <p style="margin: 0; line-height: 1.65;">${rating.ratingValue}&#9733; from ${rating.reviewCount} Google reviews<br/><a href="${NW.gbpUrl}" target="_blank" rel="noopener">See New Way on Google Maps</a></p>
        </article>`
    : '';

  return `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow" style="margin-bottom:14px">Our story</span>
      <h1>A family-run cleaner, one careful order at a time.</h1>
      ${lastUpdatedHtml()}
      <p class="lede">
        LaundryCare.pk is the home of ${NW.name}, serving F-10 Idrees Market since ${NW.sinceYear}, and ${PW.name} at G-15 Century Mall Plaza. We dry clean, wash and fold, steam press, and collect and deliver across Islamabad for free.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="seo-cards-grid">
        <article style="padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Since ${NW.sinceYear}</h3>
          <p style="margin: 0; line-height: 1.65;">${NW.name} opened on ${formatLongDate(NW.foundingDate)} at ${NW.addressLine1}, ${NW.areaLabel}.</p>
        </article>
        <article style="padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);">
          <h3 style="font-size: 18px; margin-bottom: 10px;">Two shops</h3>
          <p style="margin: 0; line-height: 1.65;"><a href="/${NW.slug}">${NW.name}</a> in F-10 and <a href="/${PW.slug}">${PW.name}</a> in G-15, open every day.</p>
        </article>${ratingCard}
      </div>
    </div>
  </section>

  <section class="section" style="background: var(--blue-50);">
    <div class="container blog-prose">
      <h2>Our history: F-10 since ${NW.sinceYear}</h2>
      <p>
        ${NW.name} opened its doors on ${formatLongDate(NW.foundingDate)} at F10/2 Idrees Market, Street 8, in F-10, Islamabad. On Google Maps the shop is listed as ${NW.gbpName}. The counter has been in the same market since ${NW.sinceYear}, which is why so many of our customers are neighbours who have brought us their suits, kameez and bedding for years.
      </p>
      <p>
        The rule behind the business is simple: treat every kameez, every coat and every saree the way you would treat your own family's clothes. That is what family-run means here. The people who take your order at the counter are the people responsible for how it comes back.
      </p>
      <p>
        The same approach runs at our second shop. ${PW.name} works from Shop 16 in the basement of Century Mall Plaza at G15 Markaz, and follows the same care steps as the F-10 shop. Both shops now trade together under the LaundryCare.pk name, so you can book either one from the same website and the same WhatsApp habit.
      </p>

      <h2>What our shops do</h2>
      <p>Both shops are dry cleaners and laundries. Between them they handle:</p>
      <ul class="seo-checklist">
        <li><a href="/dry-cleaning-islamabad">Dry cleaning</a> for suits, blazers, coats, silk, sarees, lehengas and bridal wear</li>
        <li><a href="/laundry-service-islamabad">Wash and fold</a> for everyday clothes, bed sheets, towels and blankets</li>
        <li><a href="/ironing-service-islamabad">Ironing and steam press</a> for office shirts, kameez, uniforms and clothes you already washed at home</li>
        <li>Sofa and carpet care, quoted from a photo on WhatsApp</li>
        <li>Free pickup and delivery in covered areas, with no minimum order</li>
      </ul>
      <p>
        ${NW.name} is open ${hoursToWords(NW)}, every day. ${PW.name} is open ${hoursToWords(PW)}, every day. You can walk in, call, or message on WhatsApp and let a rider collect your order from your door.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container blog-prose">
      <h2>How an order moves through the shop</h2>
      <p>
        Every order, whether it is one shirt or a full wardrobe, follows the same five stages. Nothing is outsourced: the sorting, cleaning and pressing happen in our own shops.
      </p>
      <h3>1. Pickup</h3>
      <p>
        You book on WhatsApp or by phone and choose a 30-minute slot. Our rider arrives in a uniform and gives you a receipt. If you would rather bring your clothes in yourself, the counter is open during shop hours.
      </p>
      <h3>2. Sorting</h3>
      <p>
        Back at the shop, your pieces are sorted by colour and fabric. This is where we decide what goes into a wash cycle, what needs solvent dry cleaning and what only needs pressing. Silk, wool and bridal pieces are never washed with everyday tees.
      </p>
      <h3>3. Cleaning</h3>
      <p>
        Each garment is hand-checked and spot-treated before it is cleaned. Suits, sarees, coats and embroidered pieces go through a solvent cycle. Cotton clothes and bedding are washed and dried. If a care label is unclear, we would rather ask you or look at a photo than guess.
      </p>
      <h3>4. Pressing</h3>
      <p>
        Finished pieces go to commercial presses. Trousers get their crease, jackets keep their shape and collars and cuffs are finished by hand. Press-only orders skip the cleaning and go straight here.
      </p>
      <h3>5. Delivery</h3>
      <p>
        Your order comes back on hangers in protective covers, or folded, usually within about 24 hours. Delivery is free. Bridal and heavily embellished pieces can take longer, and we tell you the realistic window when you book rather than promise a rushed one.
      </p>

      <h2>How we look after your clothes</h2>
      <p>
        Quality care is mostly habit. Every piece is checked when it arrives and again before it leaves, and anything delicate is handled separately from the rest of the load. We keep the process the same on a quiet Tuesday and on the Saturday before a wedding.
      </p>
      <p>
        We also try to be straightforward about money. The <a href="/services#prices">price list on our services page</a> shows the official ${NW.name} prices for the F-10 shop, last updated ${formatMonthYear(PRICES_UPDATED)}. A shalwar kameez wash and press, a shirt, a pant coat and a blanket all have a printed rate. ${PW.name} prices may differ, call to confirm. Sofa and carpet jobs are quoted separately because they depend on what you send us.
      </p>
    </div>
  </section>

  ${ownerSectionHtml()}

  ${areasHtml({
    heading: 'Where we collect and deliver',
    intro: `Free pickup and delivery with no minimum order. ${NW.name} riders cover ${NW.pickupAreas}. ${PW.name} riders cover ${PW.pickupAreas}.`,
  })}

  <section class="section">
    <div class="container blog-prose">
      <h2>Visit or book</h2>
      <p>
        ${NW.name} is at ${NW.fullAddress}. ${PW.name} is at ${PW.fullAddress}. For pickup, message the shop closest to you on the <a href="/contact#book">contact page</a>, or read how it works on our <a href="/services">services and prices</a> page. If you are not sure which counter covers your sector, the <a href="/blog/laundry-pickup-areas-islamabad-f10-g15">pickup areas guide</a> explains the split.
      </p>
      <p><a href="${NW.gbpUrl}" target="_blank" rel="noopener">See our Google reviews</a></p>
      <p>
        <a href="${getLocationMapsDirectionsUrl(NW)}" target="_blank" rel="noopener">Directions to ${NW.name}</a> ·
        <a href="${getLocationMapsDirectionsUrl(PW)}" target="_blank" rel="noopener">Directions to ${PW.name}</a>
      </p>
    </div>
  </section>

  <section style="padding: 0 0 96px;">
    <div class="container">
      <div class="cta">
        <div>
          <h2 style="margin-top:6px">Come say hi.</h2>
          <p style="margin-top:14px">We are at ${NW.addressLine1}, every day ${hoursToWords(NW)}. Walk in or send us your order and we will take care of the rest.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-primary btn-lg" href="/${NW.slug}">Find us</a>
          <a class="btn btn-ghost btn-lg" href="/contact#book">Book pickup</a>
        </div>
      </div>
    </div>
  </section>
`;
}
