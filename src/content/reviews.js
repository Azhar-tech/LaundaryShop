/**
 * Real Google reviews for New Way Dry Cleaners (F-10), shown in the "What customers say" section.
 *
 * Rules:
 * - Paste real reviews only, word for word, with the reviewer's Google display name.
 * - An entry is shown only when `author` and `text` are both filled in and `rating` is 1-5.
 *   The placeholders below render nothing, and the section disappears while none are filled.
 * - `date` is optional (ISO, e.g. '2026-10-02'). Do not invent one.
 * - No Review/AggregateRating markup is generated from this file.
 */

/** @typedef {{ author: string, rating: number, text: string, date?: string }} GoogleReview */

/** @type {GoogleReview[]} */
export const GOOGLE_REVIEWS = [
  // TODO(owner): paste real Google review #1 (author, rating, text, optional date)
  { author: '', rating: 5, text: '', date: '' },
  // TODO(owner): paste real Google review #2
  { author: '', rating: 5, text: '', date: '' },
  // TODO(owner): paste real Google review #3
  { author: '', rating: 5, text: '', date: '' },
];

/** Reviews that are actually filled in. */
export function getPublishedReviews(reviews = GOOGLE_REVIEWS) {
  return reviews.filter(
    (r) =>
      r &&
      String(r.author || '').trim() &&
      String(r.text || '').trim() &&
      Number.isInteger(r.rating) &&
      r.rating >= 1 &&
      r.rating <= 5,
  );
}
