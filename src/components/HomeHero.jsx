import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, getBookingUrl, getGoogleRating, googleRatingText } from '../seo/constants.js';
import { useReportHeroCta } from '../heroCta.js';

const NW = LOCATIONS.newWay;
const BOOKING_URL = getBookingUrl();

/** Shown right under the H1 so they sit on the first mobile screen. */
const HERO_FACTS = [
  `Since ${NW.sinceYear} in F-10`,
  'Free pickup, no minimum',
  'Ready in about 24 hours',
];

/** Text left and photo right on wide screens; photo above the text on phones. */
export function HomeHero() {
  const rating = getGoogleRating(NW);
  const bookRef = useRef(null);
  useReportHeroCta(bookRef);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">Dry Cleaning, Laundry &amp; Steam Press in Islamabad – Free Pickup</h1>

          <ul className="hero-facts" aria-label="Why New Way">
            {HERO_FACTS.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>

          <p className="hero-text">
            <strong>{NW.gbpName}</strong>, {NW.areaLabel}. Dry cleaning, wash &amp; fold, steam press, sofa and
            carpet cleaning — we collect from your door and bring it back.
          </p>

          <div className="hero-actions">
            <a ref={bookRef} className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book pickup
            </a>
            <Link className="text-link" to="/services">
              View services &amp; prices
            </Link>
          </div>

          {rating ? (
            <a className="hero-rating" href={NW.gbpUrl} target="_blank" rel="noopener noreferrer">
              <span className="stars" aria-hidden="true">★★★★★</span>
              <span>{googleRatingText(NW)}</span>
            </a>
          ) : null}
        </div>

        <div className="hero-photo">
          <img
            src="/SteamPress.webp"
            srcSet="/SteamPress-800.webp 800w, /SteamPress.webp 1536w"
            sizes="(max-width: 860px) 100vw, 560px"
            alt="Steam iron pressing a navy garment beside a rail of pressed shirts"
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
