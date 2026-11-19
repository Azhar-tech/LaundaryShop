import { PageContent } from '../PageContent.jsx';
import { BLOG_INDEX_MARKUP } from '../content/blog/blogIndexMarkup.js';
import { PageSeo } from '../seo/PageSeo.jsx';
import { JsonLdScript } from '../seo/JsonLdScript.jsx';
import { BLOG_POSTS } from '../content/blog/posts.js';
import { SITE_URL } from '../seo/constants.js';
import { getPageMeta } from '../seo/pageMeta.js';
import { getWebPageJsonLd } from '../seo/webPageJsonLd.js';

const meta = getPageMeta('/blog');

/** CollectionPage whose mainEntity is an ItemList of every post, newest first. */
const BLOG_LD = getWebPageJsonLd({
  path: '/blog',
  name: meta.exactTitle,
  description: meta.description,
  type: 'CollectionPage',
  extra: {
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: BLOG_POSTS.length,
      itemListElement: BLOG_POSTS.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  },
});

export default function Blog() {
  return (
    <>
      <PageSeo path="/blog" />
      <JsonLdScript id="ld-blog-index" json={BLOG_LD} />
      <PageContent html={BLOG_INDEX_MARKUP} />
    </>
  );
}
