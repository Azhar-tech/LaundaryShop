import { PageContent } from '../PageContent.jsx';
import { MARKUP as MARKUP_RAW } from '../content/seo/dryCleanersNearMeIslamabad.js';
import { PageSeo } from '../seo/PageSeo.jsx';
import { PriceSection } from '../components/PriceTable.jsx';
import { PRICE_CATEGORY_IDS } from '../content/prices.js';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { DRY_CLEANERS_NEAR_ME_FAQ } from '../seo/faqData.js';
import { buildFaqSectionHtml } from '../seo/faqMarkup.js';
import { getServicePageJsonLd } from '../seo/servicePageJsonLd.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';
import { getPageMeta } from '../seo/pageMeta.js';

const PATH = '/dry-cleaners-near-me-islamabad';
const meta = getPageMeta(PATH);
const ld = getServicePageJsonLd({
  path: PATH,
  name: 'Dry cleaners near me',
  description: meta.description,
  faqs: DRY_CLEANERS_NEAR_ME_FAQ,
});

const MARKUP = MARKUP_RAW.replace(
  '__FAQ__',
  buildFaqSectionHtml(DRY_CLEANERS_NEAR_ME_FAQ, {
    heading: 'Dry cleaners near me — common questions',
    id: 'faq-dry-cleaners-near-me',
  }),
);

export default function DryCleanersNearMeIslamabad() {
  return (
    <>
      <PageSeo path={PATH} />
      <JsonLdScript id="ld-crumb-dry-cleaners-near-me" json={ld.breadcrumb} />
      <JsonLdScript id="ld-faq-dry-cleaners-near-me" json={ld.faq} />
      <JsonLdScript id="ld-service-dry-cleaners-near-me" json={ld.service} />
      <JsonLdScript id="ld-webpage-dry-cleaners-near-me" json={getWebPageJsonLd({ path: PATH, name: meta.exactTitle, description: meta.description })} />
      <PageContent
        html={MARKUP}
        slots={{
          prices: (
            <PriceSection
              categoryIds={PRICE_CATEGORY_IDS.dryCleanersNearMe}
              heading="Dry cleaning prices near you in Islamabad"
              intro="Official prices from our F-10 shop for kameez, suits and winter wear."
              linkToFullList
            />
          ),
        }}
      />
    </>
  );
}
