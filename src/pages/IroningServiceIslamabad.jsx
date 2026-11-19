import { PageContent } from '../PageContent.jsx';
import { MARKUP as MARKUP_RAW } from '../content/seo/ironingServiceIslamabad.js';
import { PageSeo } from '../seo/PageSeo.jsx';
import { PriceSection } from '../components/PriceTable.jsx';
import { PRICE_CATEGORY_IDS } from '../content/prices.js';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { IRONING_FAQ } from '../seo/faqData.js';
import { buildFaqSectionHtml } from '../seo/faqMarkup.js';
import { getServicePageJsonLd } from '../seo/servicePageJsonLd.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';
import { getPageMeta } from '../seo/pageMeta.js';

const PATH = '/ironing-service-islamabad';
const meta = getPageMeta(PATH);
const ld = getServicePageJsonLd({
  path: PATH,
  name: 'Ironing & steam press',
  description: meta.description,
  faqs: IRONING_FAQ,
});

const MARKUP = MARKUP_RAW.replace(
  '__FAQ__',
  buildFaqSectionHtml(IRONING_FAQ, {
    heading: 'Ironing & steam press — questions we hear most',
    id: 'faq-ironing',
  }),
);

export default function IroningServiceIslamabad() {
  return (
    <>
      <PageSeo path={PATH} />
      <JsonLdScript id="ld-crumb-ironing" json={ld.breadcrumb} />
      <JsonLdScript id="ld-faq-ironing" json={ld.faq} />
      <JsonLdScript id="ld-service-ironing" json={ld.service} />
      <JsonLdScript id="ld-webpage-ironing" json={getWebPageJsonLd({ path: PATH, name: meta.exactTitle, description: meta.description })} />
      <PageContent
        html={MARKUP}
        slots={{
          prices: (
            <PriceSection
              categoryIds={PRICE_CATEGORY_IDS.ironing}
              heading="Ironing and steam press prices in Islamabad"
              intro="Official prices from our F-10 shop for shalwar kameez, shirts and pants."
              note="This list has no separate press-only line. Wash & Press includes pressing, and press-only jobs are quoted on WhatsApp."
              linkToFullList
            />
          ),
        }}
      />
    </>
  );
}
