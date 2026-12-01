import {
  LOCATIONS,
  getLocationMapsDirectionsUrl,
  getLocationMapsSearchUrl,
  getWhatsAppUrl,
  googleRatingText,
  hoursToWords,
} from '../../seo/constants.js';
import { lastUpdatedHtml } from '../../seo/landingHtml.js';

const NW = LOCATIONS.newWay;

function shopDetails(loc) {
  const phones = `<a href="tel:${loc.phone}">${loc.phoneDisplay}</a>`;

  return `
        <article style="padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--line); background: var(--bg);">
          <h3 style="font-size: 18px; margin-bottom: 10px;"><a href="/${loc.slug}">${loc.name}</a> (${loc.areaLabel})</h3>
          <ul style="margin: 0; padding-left: 18px; line-height: 1.8;">
            <li><strong>Address:</strong> ${loc.fullAddress}</li>
            <li><strong>Map:</strong> <a href="${getLocationMapsSearchUrl(loc)}" target="_blank" rel="noopener">Open in Google Maps</a> · <a href="${getLocationMapsDirectionsUrl(loc)}" target="_blank" rel="noopener">Get directions</a></li>
            <li><strong>Hours:</strong> ${loc.hoursLabel}</li>
            <li><strong>Phone:</strong> ${phones}</li>
            <li><strong>WhatsApp:</strong> <a href="${getWhatsAppUrl(loc)}" target="_blank" rel="noopener">Message ${loc.phoneDisplay}</a></li>
            <li><strong>Free pickup areas:</strong> ${loc.pickupAreas} (<a href="/pickup-areas">full list</a>)</li>
          </ul>
        </article>`;
}

/**
 * Written guidance under the shop panel on /contact: details at a glance,
 * how pickup works, what to send, and when to expect a reply. 500+ words in total with the panels.
 */
export function buildContactGuideHtml() {
  return `
  <section class="section" style="background: var(--blue-50);">
    <div class="container">
      <div class="section-head">
        <div class="h-left">
          <span class="eyebrow">Shop details</span>
          <h2>New Way at a glance</h2>
        </div>
        <p class="lede" style="max-width:44ch">Address, map, hours, phone and WhatsApp for New Way, every day of the week.</p>
      </div>
      <div class="seo-cards-grid">${shopDetails(NW)}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container blog-prose">
      ${lastUpdatedHtml()}
      <h2>How pickup works</h2>
      <p>
        Pickup and delivery are free in our pickup areas, with no minimum order. Message New Way on WhatsApp, or call, and tell us your sector, a time window and what you are sending. A photo of the pile helps us confirm the service and the quote before the rider leaves.
      </p>
      <p>
        You choose a 30-minute slot. Our rider arrives in a uniform and gives you a receipt. Your order is sorted, cleaned and pressed in the shop and comes back free of charge, usually within about 24 hours, on hangers in protective covers or folded. The full step-by-step is on our <a href="/services#pickup">pickup and delivery section</a>, and the <a href="/pickup-areas">pickup areas page</a> lists every sector we cover.
      </p>

      <h2>Where do we pick up?</h2>
      <p>
        ${NW.name} riders cover ${NW.pickupAreas}. If your street is on the edge of a sector, send your pin on WhatsApp and we will confirm. Walking in is just as easy: ${NW.name} is open ${hoursToWords(NW)}, every day.
      </p>

      <h2>What to send when you message</h2>
      <ul class="seo-checklist">
        <li>Your sector and a pickup time window</li>
        <li>What you want done: wash and fold, dry cleaning or press only</li>
        <li>A photo of the pile, and a close-up of any care label you are unsure about</li>
        <li>For bridal or occasion wear, the date of the function, so we can confirm a realistic window</li>
        <li>For sofas and carpets, a photo of the piece, so we can confirm the price</li>
      </ul>

      <h2>Reply times and turnaround</h2>
      <p>
        Message the shop during its opening hours and we reply with a quote and a pickup slot. We do not promise a fixed reply time. If your job is urgent, call the shop on the number above instead of waiting for a message. Once your order is with us, most items are ready in about 24 hours, and same-day is available for many everyday items if you ask when you book. Bridal and heavily embellished pieces may take longer.
      </p>

      <p><a href="${NW.gbpUrl}" target="_blank" rel="noopener">${googleRatingText(NW)} — see our Google reviews</a></p>

      <h2>Prices before you book</h2>
      <p>
        You can check what an order will cost before you message. The <a href="/services#prices">price list</a> shows ${NW.name} prices. For the full range of what we do, see <a href="/services">all services</a>, or the pages for <a href="/dry-cleaning-islamabad">dry cleaning</a>, <a href="/laundry-service-islamabad">laundry pickup</a>, <a href="/ironing-service-islamabad">ironing</a>, <a href="/sofa-cleaning-islamabad">sofa cleaning</a> and <a href="/carpet-cleaning-islamabad">carpet washing</a>.
      </p>
    </div>
  </section>
`;
}
