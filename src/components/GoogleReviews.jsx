import { LOCATIONS, REVIEW_URL } from '../seo/constants.js';
import { formatLongDate } from '../content/prices.js';
import { getPublishedReviews } from '../content/reviews.js';

const NW = LOCATIONS.newWay;

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function ReviewButton({ className = 'btn btn-primary' }) {
  if (!REVIEW_URL) return null;
  return (
    <a className={className} href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
      Review us on Google
    </a>
  );
}

/**
 * "What customers say": real Google reviews from src/content/reviews.js only.
 * Renders nothing when no review is filled in and REVIEW_URL is unset.
 * With a REVIEW_URL but no reviews it shows only the invitation, never a heading
 * that implies there are reviews to read.
 */
export function GoogleReviews({ id = 'reviews' }) {
  const reviews = getPublishedReviews();

  if (!reviews.length) {
    if (!REVIEW_URL) return null;
    return (
      <section className="section" id={id}>
        <div className="container">
          <div className="cta review-invite">
            <div>
              <h2 style={{ marginTop: 6 }}>Used {NW.name}? Tell others on Google.</h2>
              <p style={{ marginTop: 14 }}>Your Google review helps neighbours find a careful dry cleaner in Islamabad.</p>
            </div>
            <div className="cta-actions">
              <ReviewButton className="btn btn-primary btn-lg" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id={id} aria-labelledby={`${id}-heading`} style={{ background: 'var(--blue-50)' }}>
      <div className="container">
        <div className="section-head">
          <div className="h-left">
            <span className="eyebrow">Google reviews</span>
            <h2 id={`${id}-heading`}>What customers say</h2>
          </div>
          <ReviewButton />
        </div>
        <div className="testi-grid">
          {reviews.map((review) => (
            <figure className="testi" key={`${review.author}-${review.date || review.text.slice(0, 24)}`}>
              <div className="stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }, () => '★').join(' ')}
              </div>
              <blockquote style={{ margin: 0 }}>
                <q>{review.text}</q>
              </blockquote>
              <figcaption className="who">
                <div className="avatar" aria-hidden="true">
                  {initials(review.author)}
                </div>
                <div>
                  <div className="nm">{review.author}</div>
                  <div className="role">
                    Google review{review.date ? ` · ${formatLongDate(review.date)}` : ''}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
