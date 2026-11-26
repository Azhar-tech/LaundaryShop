import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, getGoogleRating, getLocationPagePath } from '../seo/constants.js';
import { BubbleField } from './BubbleField.jsx';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

/** The H1 copy, split so each word can rise into place. `glow` words get the gradient. */
const TITLE = [
  { word: 'Laundry' },
  { word: '&' },
  { word: 'dry', glow: true },
  { word: 'cleaning', glow: true },
  { word: 'in' },
  { word: 'Islamabad' },
  { word: '—' },
  { word: 'choose' },
  { word: 'your' },
  { word: 'shop' },
];

const CARE_FOR = ['suits', 'sarees', 'bridal wear', 'blankets', 'sofas'];

const SLIDES = [
  {
    src: '/SteamPress.webp',
    label: 'Steam press',
    alt: 'Steam iron pressing a navy garment beside a rail of pressed shirts',
  },
  {
    src: '/sofaCleaning.webp',
    label: 'Sofa cleaning',
    alt: 'Fabric sofa being deep cleaned with an extraction tool',
  },
  {
    src: '/carpetCleaning.webp',
    label: 'Carpet cleaning',
    alt: 'Carpet being shampoo cleaned with an extraction wand',
  },
];

const SLIDE_MS = 4800;

function Arrow() {
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function ShopCard({ shop }) {
  return (
    <Link to={getLocationPagePath(shop)} className="hx-shop">
      <span className="hx-shop-area">{shop.areaLabel}</span>
      <h2 className="hx-shop-name">{shop.name}</h2>
      <p className="hx-shop-addr">{shop.addressLine1}</p>
      <div className="hx-shop-foot">
        <p className="hx-shop-phone">{shop.phoneDisplay}</p>
        <span className="hx-shop-cta">
          Visit shop page
          <Arrow />
        </span>
      </div>
    </Link>
  );
}

/** Washing-machine porthole that cycles through service photos. */
function Drum() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  return (
    <div className="hx-drum" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <span className="hx-halo" aria-hidden="true" />
      <span className="hx-ring" aria-hidden="true" />
      <div className="hx-porthole">
        {SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width="1536"
            height="1024"
            className={i === active ? 'is-active' : undefined}
            aria-hidden={i !== active}
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
        <svg className="hx-water" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="w1" d="M0 60 Q50 30 100 60 T200 60 T300 60 T400 60 T500 60 T600 60 T700 60 T800 60 V120 H0 Z" />
          <path className="w2" d="M0 74 Q50 52 100 74 T200 74 T300 74 T400 74 T500 74 T600 74 T700 74 T800 74 V120 H0 Z" />
        </svg>
        <span className="hx-steam" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="hx-gloss" aria-hidden="true" />
      </div>
      <div className="hx-dots" role="group" aria-label="Choose a photo">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className={i === active ? 'is-active' : undefined}
            aria-pressed={i === active}
            aria-label={`Show ${slide.label}`}
            onClick={() => setActive(i)}
          >
            <span>{slide.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function HomeHero() {
  const rating = getGoogleRating(NW);

  return (
    <section className="hx" aria-labelledby="hx-title">
      <div className="hx-bg" aria-hidden="true">
        <span className="hx-aurora a1" />
        <span className="hx-aurora a2" />
        <span className="hx-aurora a3" />
        <span className="hx-mesh" />
        <span className="hx-spot" />
        <BubbleField />
      </div>

      <div className="container hx-inner">
        <div className="hx-copy">
          <span className="hx-pill">
            <span className="hx-live" aria-hidden="true" />
            LaundryCare.pk · Free pickup &amp; delivery
          </span>

          <h1 id="hx-title">
            {TITLE.map(({ word, glow }, i) => (
              <span key={word}>
                <span className="hx-w" style={{ '--i': i }}>
                  <span className={glow ? 'glow' : undefined}>{word}</span>
                </span>
                {i < TITLE.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>

          <p className="hx-rotator">
            <span className="hx-sr">{`Gentle care for your ${CARE_FOR.join(', ')}.`}</span>
            <span aria-hidden="true">Gentle care for your</span>
            <span className="hx-words" aria-hidden="true">
              {CARE_FOR.map((item, i) => (
                <span key={item} style={{ '--i': i }}>
                  {item}
                </span>
              ))}
            </span>
          </p>

          <p className="hx-lede">
            Two trusted locations: <strong>New Way</strong> at F-10 Idrees Market and <strong>Pak Way</strong> at
            G-15 Century Mall Plaza. Same quality — dry cleaning, wash &amp; fold, steam press and free pickup.
          </p>

          <div className="hx-shops">
            <ShopCard shop={NW} />
            <ShopCard shop={PW} />
          </div>

          <div className="hx-actions">
            <Link className="btn btn-lg hx-btn-solid" to="/contact#book">
              Book pickup
              <Arrow />
            </Link>
            <Link className="btn btn-lg hx-btn-glass" to="/services">
              See all services
            </Link>
          </div>
        </div>

        <div className="hx-stage">
          <Drum />
          {rating ? (
            <a className="hx-chip c1" href="#reviews">
              <span className="hx-chip-ico gold" aria-hidden="true">★</span>
              <span>
                <b>{`${rating.ratingValue} on Google`}</b>
                <small>{`${rating.reviewCount} reviews · New Way`}</small>
              </span>
            </a>
          ) : null}
          <div className="hx-chip c2">
            <span className="hx-chip-ico" aria-hidden="true">
              <svg className="hx-truck" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 17h6V8.5L17 5h-3" />
                <rect x="3" y="5" width="11" height="12" rx="1" />
                <circle cx="7" cy="19" r="2" />
                <circle cx="17" cy="19" r="2" />
              </svg>
            </span>
            <span>
              <b>Free pickup &amp; drop</b>
              <small>No minimum order</small>
            </span>
          </div>
          <div className="hx-chip c3">
            <span className="hx-chip-ico" aria-hidden="true">
              <svg className="hx-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path className="hand" d="M12 12V7" />
                <path d="M12 12l3 2" />
              </svg>
            </span>
            <span>
              <b>24h standard</b>
              <small>Same-day available</small>
            </span>
          </div>
        </div>
      </div>

      <svg className="hx-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path className="back" d="M0 45 Q180 5 360 45 T720 45 T1080 45 T1440 45 T1800 45 T2160 45 T2520 45 T2880 45 V90 H0 Z" />
        <path className="front" d="M0 62 Q180 30 360 62 T720 62 T1080 62 T1440 62 T1800 62 T2160 62 T2520 62 T2880 62 V90 H0 Z" />
      </svg>
    </section>
  );
}
