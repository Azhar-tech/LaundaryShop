import { LOCATIONS, getGoogleRating, googleRatingText } from '../seo/constants.js';
import { REVIEWS, REVIEWS_URL } from '../content/reviews.js';

const NW = LOCATIONS.newWay;

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

/**
 * Real Google reviews for New Way, from src/content/reviews.js. Renders nothing when REVIEWS is empty.
 * The overall score is LOCATIONS.newWay.googleRating, shown as text only (never schema). The button is hidden while REVIEWS_URL is empty.
 */
export function ReviewsSection({ id = 'reviews' }) {
  if (!REVIEWS.length) return null;
  const rating = getGoogleRating(NW);

  return (
    <section className="section" id={id} aria-labelledby={`${id}-heading`} style={{ background: 'var(--blue-50)' }}>
      <div className="container">
        <div className="section-head">
          <div className="h-left">
            <span className="eyebrow">Google reviews</span>
            <h2 id={`${id}-heading`}>{`What customers say about ${NW.name}`}</h2>
            {rating ? (
              <p className="lede" style={{ margin: 0 }}>
                <a href={NW.gbpUrl} target="_blank" rel="noopener noreferrer">
                  <strong>{googleRatingText(NW)}</strong>
                </a>
              </p>
            ) : null}
          </div>
          {REVIEWS_URL ? (
            <a className="btn btn-primary" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">
              Review us on Google
            </a>
          ) : null}
        </div>
        <div className="testi-grid">
          {REVIEWS.map((review) => (
            <figure className="testi" key={`${review.author}-${review.text.slice(0, 24)}`}>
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
                  <div className="role">{`${review.source} review · ${review.relativeDate}`}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
