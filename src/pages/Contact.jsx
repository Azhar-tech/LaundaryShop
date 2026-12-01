import { PageContent } from '../PageContent.jsx';
import { PageSeo } from '../seo/PageSeo.jsx';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { buildContactShopPanel } from '../content/seo/shopSections.js';
import { buildContactGuideHtml } from '../content/seo/contactGuide.js';
import { LOCATIONS, getLocationPageUrl } from '../seo/constants.js';
import { sisterShopLineHtml } from '../seo/landingHtml.js';
import { getPageMeta } from '../seo/pageMeta.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';

const PATH = '/contact';
const nwPanel = buildContactShopPanel(LOCATIONS.newWay, 'new-way');
const meta = getPageMeta(PATH);

/** ContactPage pointing at New Way's DryCleaningOrLaundry node (defined on the shop page). */
const CONTACT_LD = getWebPageJsonLd({
  path: PATH,
  name: meta.exactTitle,
  description: meta.description,
  type: 'ContactPage',
  extra: {
    mainEntity: { '@id': `${getLocationPageUrl(LOCATIONS.newWay)}#localbusiness` },
  },
});

const MARKUP = `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow" style="margin-bottom:14px">Get in touch</span>
      <h1>Contact New Way Dry Cleaners</h1>
      <p class="lede">WhatsApp, call, or walk in at Idrees Market, F-10. Free pickup across our pickup areas with no minimum order.</p>
      <p class="lede" style="margin-top:12px;font-size:16px;max-width:52ch"><a href="/#faq">Read quick answers</a> on the homepage, or message us directly below.</p>
    </div>
  </section>

  <section class="section" id="book">
    <div class="container">
      ${nwPanel}
      <p class="lede" style="margin-top:32px;font-size:16px">${sisterShopLineHtml()}</p>
    </div>
  </section>
  ${buildContactGuideHtml()}
`;

export default function Contact() {
  return (
    <>
      <PageSeo path={PATH} />
      <JsonLdScript id="ld-contact" json={CONTACT_LD} />
      <PageContent html={MARKUP} />
    </>
  );
}
