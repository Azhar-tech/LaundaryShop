import { ServiceLandingPage } from './ServiceLandingPage.jsx';
import { SOFA_MARKUP } from '../content/seo/sofaCleaningIslamabad.js';
import { PRICE_CATEGORY_IDS } from '../content/prices.js';
import { SOFA_FAQ } from '../seo/faqData.js';

export default function SofaCleaningIslamabad() {
  return (
    <ServiceLandingPage
      path="/sofa-cleaning-islamabad"
      name="Sofa cleaning"
      markup={SOFA_MARKUP}
      faqs={SOFA_FAQ}
      faqHeading="Sofa cleaning — common questions"
      prices={{
        categoryIds: PRICE_CATEGORY_IDS.sofa,
        heading: 'Sofa cleaning prices in Islamabad',
        intro: 'Cleaned at your home by the New Way team. Final price after a photo on WhatsApp.',
        linkToFullList: true,
      }}
    />
  );
}
