/**
 * Real Google reviews for New Way Dry Cleaners (F-10), shown in the ReviewsSection on the
 * homepage and the F-10 page and mirrored as Review JSON-LD on the F-10 page.
 *
 * Each entry: { author, rating (1-5), text, relativeDate, source: 'Google' }.
 * The overall score ("5.0 from 6 Google reviews") comes from LOCATIONS.newWay.aggregateRating.
 */

/** Google "Write a review" link for the New Way profile. The button stays hidden while empty. */
export const REVIEWS_URL = 'https://g.page/r/CRCs08wW5nvIEAE/review';

// TODO(owner): add more real Google reviews with written text. Never invent or edit reviews.
/** @type {{ author: string, rating: number, text: string, relativeDate: string, source: 'Google' }[]} */
export const REVIEWS = [
  {
    author: 'Esi W.',
    rating: 5,
    text: 'Great dry cleaning service! The staff were super friendly and helpful, with very solution-oriented communication. Everything came back clean and smelling fresh.',
    relativeDate: '3 months ago',
    source: 'Google',
  },
];
