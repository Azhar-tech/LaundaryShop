/** Shared FAQ entries: visible copy on each page must match its FAQPage schema. */

import { LOCATIONS } from './constants.js';
import { CARPET_EXAMPLE, formatPkr, getPriceItem } from '../content/prices.js';

const { newWay: NW, pakway: PW } = LOCATIONS;

const price = (categoryId, itemId) => formatPkr(getPriceItem(categoryId, itemId).price);

/** Direct-answer price FAQ. Shared by the visible FAQ and FAQPage JSON-LD on home, F-10 and dry cleaning. */
export const PRICE_FAQ = {
  q: 'How much does dry cleaning cost in Islamabad?',
  a: `At ${NW.name} in F-10, standard rates are: a shirt ${price('shirts-pants', 'shirt')}, a shalwar kameez dry clean ${price('shalwar-kameez', 'dry-clean')}, a pant coat ${price('winter-wear', 'pant-coat')} and a blanket ${price('winter-wear', 'blanket')}. Pickup and delivery are free.`,
};

export const HOME_FAQ = [
  PRICE_FAQ,
  {
    q: 'Do you offer laundry pickup in Islamabad?',
    a: `Yes. Pickup and delivery are free across ${NW.pickupAreas}, with no minimum order. WhatsApp ${NW.phoneDisplay} with your sector and a time window.`,
  },
  {
    q: 'Can I book an online laundry service without visiting the shop?',
    a: `Yes. Booking is on WhatsApp: send a photo of what you have, confirm the quote, and our rider collects from your door. You can also walk in at ${NW.areaLabel}, open ${NW.hoursShort} every day.`,
  },
  {
    q: 'How fast is dry cleaning and wash & fold in Islamabad?',
    a: 'Most orders are ready in about 24 hours. Book before 5pm and many everyday items can come back the same day. Bridal and heavily embellished pieces take longer.',
  },
  {
    q: 'Do you provide ironing / steam pressing only?',
    a: 'Yes. Press-only is for clothes you have already washed. We press office wear, uniforms, sarees and kurtas on commercial steam presses. Book a pickup slot on WhatsApp.',
  },
  {
    q: 'Where are you located—as a dry cleaner near me?',
    a: `${NW.gbpName} is at ${NW.fullAddress}. Walk in any day, or book free pickup if the shop is not on your way.`,
  },
  {
    q: 'Is there a minimum order for laundry pickup?',
    a: 'No minimum order. Pickup and delivery stay free in our pickup areas. Sofas and carpets are priced separately.',
  },
  {
    q: 'Do you offer dhobi / laundry pickup near me?',
    a: `Yes. Think of us as a modern dhobi with pickup: we collect, wash, fold or dry-clean, press if needed, and deliver back. Book on WhatsApp at ${NW.phoneDisplay}, with no minimum order.`,
  },
  {
    q: 'Laundromat vs pickup laundry — what\'s the difference in Islamabad?',
    a: 'At a laundromat you carry the bags and wait at the machines. We pick up from home, clean everything at our F-10 shop, and bring it back folded or on hangers, usually within 24 hours, with free delivery.',
  },
];

export const LAUNDRY_SERVICE_FAQ = [
  {
    q: 'What is included in wash-and-fold laundry?',
    a: 'We sort by colour and fabric, wash, dry and fold everyday clothes, bedding and towels. You get stacks ready to put away. Ironing and dry cleaning can be added on the same pickup if you ask.',
  },
  {
    q: 'How do I book laundry pickup in Islamabad?',
    a: `WhatsApp New Way on ${NW.phoneDisplay}. Send your area, a time window, and a photo of the load if you want a quote first. There is no app to download.`,
  },
  {
    q: 'Is there a minimum order for wash and fold?',
    a: 'No minimum order. Pickup and delivery stay free in our pickup areas. Sofas and carpets are priced separately.',
  },
  {
    q: 'How long does wash and fold take?',
    a: 'Most baskets return within 24 hours. Book before 5pm and many everyday loads can come back the same day. Ask when you message the shop.',
  },
  {
    q: 'Do you wash blankets and razais?',
    a: `Yes. Blankets are ${price('blanket-quilt', 'blanket')} each and the 5th blanket is free. Razais and quilts are quoted on WhatsApp because the fill decides the method. Details are on our blanket and quilt cleaning page.`,
  },
  {
    q: 'Can I mix laundry with dry cleaning in one pickup?',
    a: 'Yes. Tell the rider which pieces are wash-and-fold and which need solvent cleaning. We split the load at the shop so silk, wool and bridal pieces are not washed with tees.',
  },
];

export const DRY_CLEANING_FAQ = [
  PRICE_FAQ,
  {
    q: 'Which clothes should be dry cleaned rather than washed?',
    a: 'Suits, blazers, wool coats, silk, beaded sarees, lehengas, structured kameez and anything labelled “dry clean only”. If you are unsure, WhatsApp a photo before pickup.',
  },
  {
    q: 'How does dry cleaning work at New Way?',
    a: 'Each garment is hand-checked and spot-treated, then cleaned with solvent — not a home washer. It is pressed on commercial equipment and returned on a hanger in a protective cover.',
  },
  {
    q: 'Do you offer same-day dry cleaning?',
    a: 'Yes, for shirts, suits and most everyday pieces if we have them before 5pm. Standard turnaround is about 24 hours. Bridal and heavily embellished items need longer; we confirm the time when you book.',
  },
  {
    q: 'Do you dry clean bridal wear and sarees?',
    a: 'Yes. Bridal lehengas, sarees, sherwanis and embroidered pieces are checked for beads, sequins and lining before cleaning. Same-day is not realistic for bridal; tell us the function date and we will give you an honest window.',
  },
  {
    q: 'Can I walk in or do you only pick up?',
    a: `Both. Walk in at ${NW.areaLabel}, open ${NW.hoursShort} every day, or book free pickup on WhatsApp.`,
  },
];

export const IRONING_FAQ = [
  {
    q: 'Can I book steam press without laundry?',
    a: 'Yes. Ironing-only is for clothes you already washed. We pick up, press on commercial steam equipment, and return on hangers. No minimum order in our pickup areas.',
  },
  {
    q: 'Which items do you iron in Islamabad?',
    a: 'Office shirts and trousers, shalwar kameez, kurtas, uniforms, sarees, dupattas, abayas and many school pieces. Heavily beaded bridal is quoted separately so we do not crush embroidery.',
  },
  {
    q: 'Do you pick up for ironing only?',
    a: 'Yes. WhatsApp New Way, say “press only”, and choose a slot. The rider collects on hangers or in a bag and brings the same pieces back pressed.',
  },
  {
    q: 'Is same-day ironing available?',
    a: 'Same-day steam press is often available for office shirts and everyday sets if you book in the morning. Ask when you message — we will not promise a slot we cannot keep.',
  },
  {
    q: 'Will you press clothes I washed at home?',
    a: 'Yes. That is the usual ironing-only flow. Please send them dry and reasonably smooth so we can finish collars and creases properly.',
  },
  {
    q: 'Can I combine ironing with wash and fold or dry cleaning?',
    a: 'Yes. One pickup can include a wash basket, solvent pieces and press-only items. Label or tell the rider which pile is which.',
  },
];

export const LAUNDRY_NEAR_ME_FAQ = [
  {
    q: 'Where can I find laundry near me in Islamabad?',
    a: `New Way is at ${NW.fullAddress}, open ${NW.hoursShort}. Free doorstep pickup covers ${NW.pickupAreas}.`,
  },
  {
    q: 'Which shop should I choose — F-10 or G-15?',
    a: `New Way in F-10 for most of Islamabad. If you live in G-13 to G-16, our sister shop ${PW.name} in ${PW.areaLabel} is closer; WhatsApp it on ${PW.phoneDisplay}.`,
  },
  {
    q: 'Do you replace a laundromat or laundry shop near me?',
    a: 'You can still walk in. Most households skip the laundromat run: book pickup on WhatsApp, we wash and fold, and return the basket — usually within 24 hours, no minimum order.',
  },
  {
    q: 'Is laundry pickup near me free?',
    a: 'Pickup and delivery are free in our pickup areas with no minimum order. Message your pin on WhatsApp so we confirm the route before the rider leaves.',
  },
  {
    q: 'What are the hours for laundry near me?',
    a: `New Way in F-10 is open ${NW.hoursShort}, every day including Sundays, for walk-ins and for arranging pickup.`,
  },
  {
    q: 'How fast is laundry service near me?',
    a: 'Most wash-and-fold baskets return within 24 hours. Book before 5pm and many everyday loads can come back the same day.',
  },
];

export const DRY_CLEANERS_NEAR_ME_FAQ = [
  {
    q: 'Where are dry cleaners near me in Islamabad?',
    a: `${NW.gbpName} is at ${NW.fullAddress}. Map and directions are on the shop page. Free pickup if visiting is not convenient.`,
  },
  {
    q: 'What are the opening hours?',
    a: `New Way in F-10 is open ${NW.hoursShort}, every day including Sundays, for walk-ins and pickup bookings.`,
  },
  {
    q: 'Can dry cleaners near me pick up suits and sarees?',
    a: 'Yes. We collect suits, sarees, bridal wear, coats and delicate fabrics from your door, dry-clean them, and return them on hangers in protective covers.',
  },
  {
    q: 'How fast are dry cleaners near me?',
    a: 'Standard dry cleaning is about 24 hours for most garments, and same-day if we have them before 5pm. Bridal and heavily embellished pieces may take longer — we confirm timing when you book.',
  },
  {
    q: 'Do I need an appointment to walk in?',
    a: 'No appointment for drop-off. Walk in at Idrees Market, F-10 during open hours. Pickup needs a WhatsApp slot so the rider is not guessing your time.',
  },
  {
    q: 'Which shop covers my sector for pickup?',
    a: `New Way riders cover ${NW.pickupAreas}. For G-13 to G-16, our sister shop ${PW.name} in ${PW.areaLabel} picks up.`,
  },
];

export const NEW_WAY_FAQ = [
  PRICE_FAQ,
  {
    q: 'Where is New Way Dry Cleaners in F-10?',
    a: `${NW.gbpName} is at ${NW.fullAddress}. Use plus code ${NW.plusCode} in Google Maps, or open directions from this shop page.`,
  },
  {
    q: 'What are New Way’s opening hours?',
    a: `The F-10 shop is open ${NW.hoursShort}, Monday to Sunday. Walk in during those hours, or WhatsApp ${NW.phoneDisplay} to book free pickup.`,
  },
  {
    q: 'Which areas does New Way pick up from?',
    a: `Free pickup and delivery from New Way covers ${NW.pickupAreas}. There is no minimum order. The full list is on our pickup areas page.`,
  },
  {
    q: 'What services does the F-10 shop handle?',
    a: 'Dry cleaning, wash and fold, steam press, blanket and razai washing, carpet washing, and sofa cleaning at your home. Prices are on this page.',
  },
  {
    q: 'How do I book New Way on WhatsApp?',
    a: `Message ${NW.phoneDisplay} with your sector, a time window, and a photo if you want a quote. The same number takes calls.`,
  },
];

export const PAKWAY_FAQ = [
  {
    q: 'Where is Pakway Dry Cleaners in G-15?',
    a: `${PW.name} is at ${PW.fullAddress}. Walk in at the basement counter, or WhatsApp ${PW.phoneDisplay} if you want a rider instead.`,
  },
  {
    q: 'What are Pakway’s opening hours?',
    a: `The G-15 shop is open ${PW.hoursShort}, every day, for walk-ins and for arranging pickup.`,
  },
  {
    q: 'Which areas does Pakway pick up from?',
    a: `Pakway riders cover ${PW.pickupAreas}. Pickup is free with no minimum order. Elsewhere in Islamabad, New Way in F-10 picks up.`,
  },
  {
    q: 'Are Pakway prices the same as New Way?',
    a: 'Yes, Pakway uses the same price list as New Way. Sofas, carpets and special pieces are confirmed on WhatsApp after a photo.',
  },
  {
    q: 'How do I book Pakway on WhatsApp?',
    a: `WhatsApp ${PW.phoneDisplay} with your sector, a time window, and a photo for a quote. Pickup and delivery are free in G-13 to G-16.`,
  },
];

export const SOFA_FAQ = [
  {
    q: 'How much does sofa cleaning cost in Islamabad?',
    a: `From ${price('sofa', 'per-seat')} per seat, with a minimum of 4 seats. A 5-seater set is ${price('sofa', 'five-seater')} and a 7-seater ${price('sofa', 'seven-seater')}. The final price is confirmed after you send a photo on WhatsApp.`,
  },
  {
    q: 'Do you clean the sofa at my home?',
    a: 'Yes. Our team comes to your home with the extraction machine and cleans the sofa where it stands. Nothing has to be carried out of the house.',
  },
  {
    q: 'How long does the sofa take to dry?',
    // TODO(owner): add a typical drying time in hours once confirmed.
    a: 'It depends on the fabric, the cushion thickness and the weather. Keep a fan on and a window open, and do not sit on damp fabric so it dries flat. We tell you what to expect on the day.',
  },
  {
    q: 'Can you remove every stain?',
    a: 'Most food, tea and everyday dirt lift out. Old ink, dye transfer and burns may only fade. We tell you what to expect when we see the photo, before we start.',
  },
  {
    q: 'Do you clean leather sofas?',
    a: 'Leather and very stain-heavy sofas are quoted separately, because they need different products and more time. Send a photo on WhatsApp for a price.',
  },
];

const carpetExampleSqFt = CARPET_EXAMPLE.widthFt * CARPET_EXAMPLE.lengthFt;
const carpetExamplePrice = formatPkr(carpetExampleSqFt * getPriceItem('carpet', 'per-sq-ft').price);

export const CARPET_FAQ = [
  {
    q: 'How much does carpet washing cost in Islamabad?',
    a: `From ${price('carpet', 'per-sq-ft')} per sq ft. A ${CARPET_EXAMPLE.widthFt} × ${CARPET_EXAMPLE.lengthFt} ft rug (${carpetExampleSqFt} sq ft) is about ${carpetExamplePrice}. Wool, silk and hand-knotted rugs are quoted after inspection.`,
  },
  {
    q: 'Do you clean carpets at home or at the shop?',
    a: 'At the shop. We pick the carpet up, shampoo it, dry it in the sun, and deliver it back. A proper wash and a full dry are not possible on a living room floor.',
  },
  {
    q: 'How long does carpet washing take?',
    a: 'We return carpets the same week, depending on size, thickness and the weather. Drying fully matters more than speed, so we do not send a carpet back damp.',
  },
  {
    q: 'Is pickup and delivery free for carpets?',
    a: 'Yes, in our pickup areas. Tell us the size when you book so we send a rider who can carry it.',
  },
  {
    q: 'Can you wash silk or hand-knotted rugs?',
    a: 'We look at them first. Silk, wool and hand-knotted rugs can bleed or shrink, so we check the dyes and the backing and quote after inspection.',
  },
];

export const BLANKET_FAQ = [
  {
    q: 'How much is blanket washing in Islamabad?',
    a: `${price('blanket-quilt', 'blanket')} per blanket, and the 5th blanket is free. Pickup and delivery are free in our pickup areas.`,
  },
  {
    q: 'How much does razai or quilt cleaning cost?',
    a: 'Razais and quilts are priced on WhatsApp, because cotton, polyester and wool fills need different treatment. Send a photo and the size.',
  },
  {
    q: 'How long do blankets take?',
    // TODO(owner): add a typical turnaround in days once confirmed.
    a: 'Heavy blankets need a full dry before they are folded, so they take longer than clothes. We give you a return date when we pick them up, and it can stretch in the rainy season.',
  },
  {
    q: 'Will my blanket shrink or lose its softness?',
    a: 'We check the label and the fabric before washing and use a gentle cycle and the right temperature. Blankets come back dry, soft and folded.',
  },
  {
    q: 'Can I send blankets with my regular laundry?',
    a: 'Yes. Add them to the same pickup and tell the rider how many there are. They are washed separately from your clothes.',
  },
];

export const PICKUP_AREAS_FAQ = [
  {
    q: 'Is pickup really free?',
    a: 'Yes. Pickup and delivery are free in every area on this page, and there is no minimum order.',
  },
  {
    q: 'My sector is not on the list. Can you still pick up?',
    a: 'Send your pin on WhatsApp. If a rider passes near you, we will tell you. If not, you can walk in at the shop.',
  },
  {
    q: 'What time does the rider come?',
    a: 'You choose a time window when you book. The rider confirms on WhatsApp before setting out.',
  },
  {
    q: 'How do I book a pickup?',
    a: `Tap any Book pickup button, or WhatsApp ${NW.phoneDisplay} with your sector and a time window.`,
  },
];

/** FAQPage structured data derived from FAQ entries. */
export function getFaqJsonLd(faqEntries = HOME_FAQ) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqEntries.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  };
}
