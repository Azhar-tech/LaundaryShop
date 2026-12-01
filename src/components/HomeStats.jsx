import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, getGoogleRating } from '../seo/constants.js';
import { formatPkr, getPriceRange } from '../content/prices.js';

const NW = LOCATIONS.newWay;
const DURATION_MS = 1600;

/** Renders the final value on the server; counts up to it the first time it scrolls into view. */
function CountUp({ value, from = 0, decimals = 0, format = (n) => n }) {
  const ref = useRef(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const tick = (now) => {
        start = start || now;
        const t = Math.min((now - start) / DURATION_MS, 1);
        setCurrent(from + (value - from) * (1 - (1 - t) ** 3));
        if (t < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [value, from]);

  return <span ref={ref}>{format(current.toFixed(decimals))}</span>;
}

export function HomeStats() {
  const rating = getGoogleRating(NW);
  const { min } = getPriceRange();

  return (
    <section className="stats-band" aria-label="LaundryCare.pk at a glance">
      <div className="container stats-grid">
        <div className="stat-card">
          <div className="stat-num">
            <CountUp value={NW.sinceYear} from={NW.sinceYear - 60} />
          </div>
          <p>The year New Way was founded</p>
        </div>
        <div className="stat-card">
          <div className="stat-num">
            <CountUp value={Object.keys(LOCATIONS).length} />
          </div>
          <p>Shops in Islamabad, F-10 and G-15</p>
        </div>
        {rating ? (
          <div className="stat-card">
            <div className="stat-num">
              <CountUp value={Number(rating.ratingValue)} decimals={1} />
              <span className="stat-star">★</span>
            </div>
            <p>{`From ${rating.reviewCount} Google reviews of New Way`}</p>
          </div>
        ) : null}
        <Link className="stat-card" to="/services#prices">
          <div className="stat-num">
            <CountUp value={min} from={400} format={formatPkr} />
          </div>
          <p>Lowest standard rate on the New Way list →</p>
        </Link>
      </div>
    </section>
  );
}
