import { PageContent } from '../PageContent.jsx';
import { PageSeo } from '../seo/PageSeo.jsx';
import { PriceSection } from '../components/PriceTable.jsx';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { buildFaqSectionHtml } from '../seo/faqMarkup.js';
import { getServicePageJsonLd } from '../seo/servicePageJsonLd.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';
import { getPageMeta } from '../seo/pageMeta.js';

/**
 * Shared shell for the service landing pages added in Dec 2026 (sofa, carpet, blanket, pickup areas):
 * SEO head, BreadcrumbList + FAQPage + Service + WebPage JSON-LD, visible FAQ and the price table slot.
 * The FAQ schema is built from the same array as the visible FAQ, so they cannot drift apart.
 *
 * @param {object} props
 * @param {string} props.path
 * @param {string} props.name breadcrumb + Service name
 * @param {string} props.markup page HTML with `<!--slot:prices-->` and `__FAQ__` markers
 * @param {{ q: string, a: string }[]} props.faqs
 * @param {string} props.faqHeading
 * @param {object} props.prices PriceSection props
 * @param {boolean} [props.service] emit Service JSON-LD (default true)
 */
export function ServiceLandingPage({ path, name, markup, faqs, faqHeading, prices, service = true }) {
  const meta = getPageMeta(path);
  const id = path.replace(/^\//, '');
  const ld = getServicePageJsonLd({ path, name, description: meta.description, faqs });
  const html = markup.replace('__FAQ__', buildFaqSectionHtml(faqs, { heading: faqHeading, id: `faq-${id}` }));

  return (
    <>
      <PageSeo path={path} />
      <JsonLdScript id={`ld-crumb-${id}`} json={ld.breadcrumb} />
      <JsonLdScript id={`ld-faq-${id}`} json={ld.faq} />
      {service ? <JsonLdScript id={`ld-service-${id}`} json={ld.service} /> : null}
      <JsonLdScript
        id={`ld-webpage-${id}`}
        json={getWebPageJsonLd({ path, name: meta.exactTitle, description: meta.description })}
      />
      <PageContent html={html} slots={{ prices: <PriceSection {...prices} /> }} />
    </>
  );
}
