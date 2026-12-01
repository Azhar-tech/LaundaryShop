import { ServiceLandingPage } from './ServiceLandingPage.jsx';
import { PICKUP_AREAS_MARKUP } from '../content/seo/pickupAreasPage.js';
import { PICKUP_AREAS_FAQ } from '../seo/faqData.js';

export default function PickupAreas() {
  return (
    <ServiceLandingPage
      path="/pickup-areas"
      name="Pickup areas"
      markup={PICKUP_AREAS_MARKUP}
      faqs={PICKUP_AREAS_FAQ}
      faqHeading="Pickup — common questions"
      service={false}
      prices={{
        categoryIds: ['shalwar-kameez', 'shirts-pants'],
        heading: 'Same prices in every area',
        intro: 'Popular items from the New Way price list. Pickup and delivery are free on top.',
        linkToFullList: true,
      }}
    />
  );
}
