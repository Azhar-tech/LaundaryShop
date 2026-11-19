import { PageContent } from '../PageContent.jsx';
import { PageSeo } from '../seo/PageSeo.jsx';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { buildAboutMarkup } from '../content/seo/aboutPage.js';
import { getOrganizationNode } from '../seo/localBusinessJsonLd.js';
import { getPageMeta } from '../seo/pageMeta.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';
import { SITE_URL } from '../seo/constants.js';

const PATH = '/about';
const MARKUP = buildAboutMarkup();
const meta = getPageMeta(PATH);

/** AboutPage and the Organization it describes, in one graph so the @id links resolve. */
const ABOUT_LD = (() => {
  const { '@context': context, ...aboutPage } = getWebPageJsonLd({
    path: PATH,
    name: meta.exactTitle,
    description: meta.description,
    type: 'AboutPage',
    extra: { about: { '@id': `${SITE_URL}/#organization` }, mainEntity: { '@id': `${SITE_URL}/#organization` } },
  });
  return { '@context': context, '@graph': [aboutPage, getOrganizationNode()] };
})();

export default function About() {
  return (
    <>
      <PageSeo path={PATH} />
      <JsonLdScript id="ld-about" json={ABOUT_LD} />
      <PageContent html={MARKUP} />
    </>
  );
}
