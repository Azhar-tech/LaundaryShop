import { ServiceLandingPage } from './ServiceLandingPage.jsx';
import { CARPET_EXAMPLE_TEXT, CARPET_MARKUP } from '../content/seo/carpetCleaningIslamabad.js';
import { PRICE_CATEGORY_IDS } from '../content/prices.js';
import { CARPET_FAQ } from '../seo/faqData.js';

export default function CarpetCleaningIslamabad() {
  return (
    <ServiceLandingPage
      path="/carpet-cleaning-islamabad"
      name="Carpet cleaning"
      markup={CARPET_MARKUP}
      faqs={CARPET_FAQ}
      faqHeading="Carpet washing — common questions"
      prices={{
        categoryIds: PRICE_CATEGORY_IDS.carpet,
        heading: 'Carpet washing prices in Islamabad',
        intro: CARPET_EXAMPLE_TEXT,
        linkToFullList: true,
      }}
    />
  );
}
