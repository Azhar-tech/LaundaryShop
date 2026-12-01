import { BLOG_SLUGS } from '../content/blog/slugs.js';

/** Canonical pathnames (no trailing slash except home). */
export const STATIC_PATHS = [
  '/',
  '/about',
  '/blog',
  '/contact',
  '/services',
  '/new-way-dry-cleaners-f10',
  '/pak-way-dry-cleaners-g15',
  '/pickup-areas',
  '/dry-cleaning-islamabad',
  '/laundry-service-islamabad',
  '/ironing-service-islamabad',
  '/sofa-cleaning-islamabad',
  '/carpet-cleaning-islamabad',
  '/blanket-quilt-cleaning-islamabad',
  '/laundry-near-me-islamabad',
  '/dry-cleaners-near-me-islamabad',
];

export function getPrerenderPaths() {
  return [...STATIC_PATHS, ...BLOG_SLUGS.map((slug) => `/blog/${slug}`)];
}
