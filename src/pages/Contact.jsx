import { PageContent } from '../PageContent.jsx';
import { PageSeo } from '../seo/PageSeo.jsx';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { buildContactShopPanel } from '../content/seo/shopSections.js';
import { buildContactGuideHtml } from '../content/seo/contactGuide.js';
import { LOCATIONS, getLocationPageUrl } from '../seo/constants.js';
import { getPageMeta } from '../seo/pageMeta.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';

const PATH = '/contact';
const nwPanel = buildContactShopPanel(LOCATIONS.newWay, 'new-way');
const pwPanel = buildContactShopPanel(LOCATIONS.pakway, 'pakway');
const meta = getPageMeta(PATH);

/** ContactPage pointing at both LocalBusiness nodes defined on the shop pages. */
const CONTACT_LD = getWebPageJsonLd({
  path: PATH,
  name: meta.exactTitle,
  description: meta.description,
  type: 'ContactPage',
  extra: {
    mainEntity: Object.values(LOCATIONS).map((loc) => ({ '@id': `${getLocationPageUrl(loc)}#localbusiness` })),
  },
});

const MARKUP = `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow" style="margin-bottom:14px">Get in touch</span>
      <h1>Contact New Way or Pak Way</h1>
      <p class="lede">Two shops under LaundryCare.pk — pick the one nearest you. WhatsApp, call, or walk in. Free pickup across Islamabad with no minimum order.</p>
      <p class="lede" style="margin-top:12px;font-size:16px;max-width:52ch"><a href="/#faq">Read quick answers</a> on the homepage, then message your shop directly below.</p>
    </div>
  </section>

  <section class="section" id="book">
    <div class="container">
      ${nwPanel}
      <div style="height:48px" aria-hidden="true"></div>
      ${pwPanel}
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
