import { ServiceLandingPage } from './ServiceLandingPage.jsx';
import { BLANKET_MARKUP } from '../content/seo/blanketQuiltCleaningIslamabad.js';
import { PRICE_CATEGORY_IDS, formatPkr, getPriceItem } from '../content/prices.js';
import { BLANKET_FAQ } from '../seo/faqData.js';

export default function BlanketQuiltCleaningIslamabad() {
  return (
    <ServiceLandingPage
      path="/blanket-quilt-cleaning-islamabad"
      name="Blanket & quilt cleaning"
      markup={BLANKET_MARKUP}
      faqs={BLANKET_FAQ}
      faqHeading="Blankets and razais — common questions"
      prices={{
        categoryIds: PRICE_CATEGORY_IDS.blanketQuilt,
        heading: 'Blanket and razai cleaning prices',
        intro: `Blankets ${formatPkr(getPriceItem('blanket-quilt', 'blanket').price)} each, 5th free. Razais and quilts priced on WhatsApp after a photo.`,
        linkToFullList: true,
      }}
    />
  );
}
