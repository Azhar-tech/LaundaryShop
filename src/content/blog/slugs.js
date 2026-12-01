/**
 * Blog post slugs only, so the route list (sticky bar, prerender, sitemap) does not pull every
 * post's full text into the main JS bundle. posts.js checks this list matches the real posts.
 */
export const BLOG_SLUGS = [
  'wash-and-fold-vs-laundromat-islamabad',
  'how-often-dry-clean-suits-islamabad',
  'laundry-pickup-areas-islamabad-f10-g15',
  'blanket-wash-offer-5th-free-islamabad',
  'dry-cleaning-vs-washing',
];
