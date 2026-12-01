import { PageContent } from '../PageContent.jsx';
import { PAKWAY_MARKUP } from '../content/seo/pakwayPage.js';
import { PageSeo } from '../seo/PageSeo.jsx';
import { PriceSection } from '../components/PriceTable.jsx';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { getLocationBreadcrumbJsonLd, getLocationJsonLd } from '../seo/localBusinessJsonLd.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';
import { getPageMeta } from '../seo/pageMeta.js';
import { LOCATIONS, getLocationPageUrl } from '../seo/constants.js';
import { PAKWAY_FAQ, getFaqJsonLd } from '../seo/faqData.js';
import { buildFaqSectionHtml } from '../seo/faqMarkup.js';

const loc = LOCATIONS.pakway;
const PATH = `/${loc.slug}`;
const meta = getPageMeta(PATH);

const MARKUP = PAKWAY_MARKUP.replace(
  '__FAQ__',
  buildFaqSectionHtml(PAKWAY_FAQ, {
    heading: 'Pakway G-15 — questions we hear at the counter',
    id: 'faq-pakway',
  }),
);

export default function PakwayLocation() {
  return (
    <>
      <PageSeo path={PATH} />
      <JsonLdScript id="ld-json-pakway" json={getLocationJsonLd('pakway')} />
      <JsonLdScript id="ld-faq-pakway" json={getFaqJsonLd(PAKWAY_FAQ)} />
      <JsonLdScript id="ld-crumb-pakway" json={getLocationBreadcrumbJsonLd('pakway')} />
      <JsonLdScript
        id="ld-webpage-pakway"
        json={getWebPageJsonLd({
          path: PATH,
          name: meta.exactTitle,
          description: meta.description,
          extra: { mainEntity: { '@id': `${getLocationPageUrl(loc)}#localbusiness` } },
        })}
      />
      <PageContent
        html={MARKUP}
        slots={{
          // Owner confirmed Pakway charges the New Way prices. Price schema stays New Way only
          // (see localBusinessJsonLd.js) unless the owner asks for it on this page too.
          prices: (
            <PriceSection
              heading="Pakway prices — same prices as New Way"
              intro="Same prices as New Way. Sofas, carpets and special pieces are confirmed on WhatsApp after a photo."
              captionSuffix={`${loc.name} (G-15) standard rates, PKR`}
              quoteShop={loc}
              note="Same prices as New Way."
            />
          ),
        }}
      />
    </>
  );
}
