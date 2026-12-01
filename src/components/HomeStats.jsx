import { Link } from 'react-router-dom';
import { LOCATIONS, getGoogleRating } from '../seo/constants.js';
import { formatPkr, getPriceRange } from '../content/prices.js';

const NW = LOCATIONS.newWay;
export function HomeStats() {
  const rating = getGoogleRating(NW);
  const { min } = getPriceRange();

  return (
    <section className="stats-band" aria-label="LaundryCare.pk at a glance">
      <div className="container stats-grid">
        <div className="stat-card">
          <div className="stat-num">
            {NW.sinceYear}
          </div>
          <p>The year New Way was founded</p>
        </div>
        <div className="stat-card">
          <div className="stat-num">
            {Object.keys(LOCATIONS).length}
          </div>
          <p>Shops in Islamabad, F-10 and G-15</p>
        </div>
        {rating ? (
          <div className="stat-card">
            <div className="stat-num">
              {rating.ratingValue}
              <span className="stat-star">★</span>
            </div>
            <p>{`From ${rating.reviewCount} Google reviews of New Way`}</p>
          </div>
        ) : null}
        <Link className="stat-card" to="/services#prices">
          <div className="stat-num">
            {formatPkr(min)}
          </div>
          <p>Lowest standard rate on the New Way list →</p>
        </Link>
      </div>
    </section>
  );
}
