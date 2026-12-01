import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LOCATIONS,
  getBookingUrl,
  getGoogleRating,
  getLocationPagePath,
  googleRatingText,
} from '../seo/constants.js';
import { PICKUP_AREAS_PATH } from '../content/landingPages.js';
import { HeroBackdrop } from './HeroBackdrop.jsx';

const NW = LOCATIONS.newWay;
const BOOKING_URL = getBookingUrl();

/** The H1, one array of words per line. */
const TITLE_LINES = [
  ['Dry', 'Cleaning,'],
  ['Laundry', '&', 'Steam', 'Press'],
  ['in', 'Islamabad'],
  ['–', 'Free', 'Pickup'],
];

/** Shown right under the H1 so they sit on the first mobile screen. */
const HERO_FACTS = [
  `Since ${NW.sinceYear} in F-10`,
  'Free pickup, no minimum',
  'Ready in about 24 hours',
];

/** `focus` is where the crop anchors; `mirrored` flips a photo so its subject clears the copy. */
const SLIDES = [
  {
    src: '/SteamPress.webp',
    label: 'Steam press',
    focus: [0.6, 0.52],
    mirrored: false,
    alt: 'Steam iron pressing a navy garment beside a rail of pressed shirts',
  },
  {
    src: '/sofaCleaning.webp',
    label: 'Sofa cleaning',
    focus: [0.62, 0.4],
    mirrored: true,
    alt: 'Fabric sofa being deep cleaned with an extraction tool',
  },
  {
    src: '/carpetCleaning.webp',
    label: 'Carpet cleaning',
    focus: [0.62, 0.58],
    mirrored: true,
    alt: 'Carpet being shampoo cleaned with an extraction wand',
  },
];

function Arrow() {
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

function Title() {
  let index = 0;
  return (
    <h1 id="hero-title">
      {TITLE_LINES.map((words, line) => (
        <span key={words.join(' ')} className="hx-line">
          {words.map((word) => (
            <span key={word}>
              <span className="hx-word">
                <span style={{ '--i': index++ }}>{word}</span>
              </span>{' '}
            </span>
          ))}
          {line === TITLE_LINES.length - 1 ? (
            <svg className="hx-scribble" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 17C70 6 150 3 214 9c52 5 108 9 182-4" pathLength="1" />
            </svg>
          ) : null}
        </span>
      ))}
    </h1>
  );
}

/** Spinning "free pickup" seal. */
function Badge() {
  return (
    <a
      className="hx-badge"
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book free pickup and delivery on WhatsApp"
      data-cursor="Book"
      data-magnetic
    >
      <svg className="hx-badge-ring" viewBox="0 0 160 160" aria-hidden="true">
        <path id="hx-badge-path" d="M80 80m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0" fill="none" />
        <text>
          <textPath href="#hx-badge-path" textLength="386">
            FREE PICKUP ✦ FREE DELIVERY ✦
          </textPath>
        </text>
      </svg>
      <span className="hx-badge-core">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 17h6V8.5L17 5h-3" />
          <rect x="3" y="5" width="11" height="12" rx="1" />
          <circle cx="7" cy="19" r="2" />
          <circle cx="17" cy="19" r="2" />
        </svg>
      </span>
    </a>
  );
}

function DockCard({ to, eyebrow, title, lines, cta }) {
  return (
    <Link to={to} className="dock-card" data-tilt data-cursor="Visit">
      <div className="dock-body">
        <span className="dock-area">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{lines[0]}</p>
        <p className="dock-meta">{lines[1]}</p>
      </div>
      <span className="dock-go">
        <span className="dock-go-label">{cta}</span>
        <span className="dock-go-circle">
          <Arrow />
        </span>
      </span>
    </Link>
  );
}

export function HomeHero() {
  const rating = getGoogleRating(NW);
  // The active tab's progress bar is the timer: each completed run advances the slide.
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <div className="hero-wrap">
      <section className={`hx${paused ? ' is-paused' : ''}`} aria-labelledby="hero-title">
        <div className="hx-stage">
          <HeroBackdrop slides={SLIDES} active={active} paused={paused} />

          <div className="container hx-inner">
            <div className="hx-copy">
              <p className="hx-kicker">
                <i aria-hidden="true" />
                New Way Dry Cleaners · Free pickup &amp; delivery
              </p>

              <Title />

              <ul className="hx-facts" aria-label="Why New Way">
                {HERO_FACTS.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>

              <p className="hx-text">
                <strong>{NW.gbpName}</strong>, {NW.areaLabel}. Dry cleaning, wash &amp; fold, steam press, sofa and
                carpet cleaning — we collect from your door and bring it back.
              </p>

              <div className="hx-cta">
                <a className="btn btn-lg hx-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-magnetic>
                  Book pickup
                  <Arrow />
                </a>
                <Link className="hx-link" to="/services">
                  <span>View services &amp; prices</span>
                  <i aria-hidden="true">
                    <Arrow />
                  </i>
                </Link>
              </div>

              {rating ? (
                <a className="hx-rating" href={NW.gbpUrl} target="_blank" rel="noopener noreferrer">
                  <span className="hx-stars" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <b key={n} style={{ '--n': n }}>★</b>
                    ))}
                  </span>
                  <span className="hx-rating-text">{googleRatingText(NW)}</span>
                </a>
              ) : null}
            </div>

            <Badge />

            <div className="hx-controls">
              <div className="hx-tabs" role="group" aria-label="Choose a photo">
                {SLIDES.map((slide, i) => (
                  <button
                    key={slide.src}
                    type="button"
                    className={i === active ? 'is-active' : undefined}
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                  >
                    <small aria-hidden="true">{`0${i + 1}`}</small>
                    <span>{slide.label}</span>
                    <i
                      aria-hidden="true"
                      onAnimationIteration={() => setActive((current) => (current + 1) % SLIDES.length)}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="hx-pause"
                aria-label={paused ? 'Play animation' : 'Pause animation'}
                onClick={() => setPaused((value) => !value)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {paused ? <path d="M8 5l12 7-12 7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container shop-dock">
        <DockCard
          to={getLocationPagePath(NW)}
          eyebrow={NW.areaLabel}
          title={NW.name}
          lines={[NW.addressLine1, `${NW.phoneDisplay} · ${NW.hoursShort}`]}
          cta="Visit shop page"
        />
        <DockCard
          to={PICKUP_AREAS_PATH}
          eyebrow="Free pickup"
          title="Pickup areas"
          lines={['F-6 to F-11, E-11, G-9, G-10', 'Bahria Town & DHA · no minimum']}
          cta="See all areas"
        />
      </div>
    </div>
  );
}
