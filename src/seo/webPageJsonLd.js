import { CONTENT_UPDATED, SITE_NAME, SITE_URL } from './constants.js';

/**
 * WebPage-family node that carries dateModified (Service and LocalBusiness have no such field).
 * Bump CONTENT_UPDATED in constants.js whenever the page copy changes.
 *
 * @param {object} opts
 * @param {string} opts.path pathname, e.g. `/dry-cleaning-islamabad`
 * @param {string} opts.name
 * @param {string} opts.description
 * @param {'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'} [opts.type]
 * @param {object} [opts.extra] extra properties, e.g. { mainEntity: { '@id': '...' } }
 */
export function getWebPageJsonLd({ path, name, description, type = 'WebPage', extra = {} }) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-PK',
    dateModified: CONTENT_UPDATED,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    ...extra,
  };
}
