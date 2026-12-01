import { useState } from 'react';

/**
 * A map placeholder that loads the Google Maps iframe only after a tap. Keeps the map's
 * third-party JavaScript off the initial page load (mobile LCP / TBT).
 *
 * In HTML-string pages, write:
 *   <div class="map-frame" data-map-embed="URL" data-map-title="…" data-map-address="…"></div>
 * and PageContent swaps it for this component.
 */
export function MapOnTap({ embed, title, address, className = 'map-frame', style }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className} style={style}>
      {open ? (
        <iframe title={title} src={embed} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <button type="button" className="map-tap" onClick={() => setOpen(true)} aria-label={`Show map: ${title}`}>
          <svg className="map-tap-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <span className="map-tap-addr">{address}</span>
          <span className="btn btn-primary">Show map</span>
        </button>
      )}
    </div>
  );
}
