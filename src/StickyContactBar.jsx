import { useLocation } from 'react-router-dom';
import { LOCATIONS, getBookingUrl, getLocationPagePath, getWhatsAppUrl } from './seo/constants.js';
import { getPrerenderPaths } from './seo/prerenderRoutes.js';

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;
const PW_PATH = getLocationPagePath(PW);
const KNOWN_PATHS = new Set(getPrerenderPaths());

function BarLink({ href, label, ariaLabel, kind, external }) {
  return (
    <a
      className={`sticky-contact-bar-link sticky-contact-bar-link-${kind}`}
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
    </a>
  );
}

/** @param {{ hidden?: boolean }} props hidden while the homepage hero button is on screen */
export function StickyContactBar({ hidden = false }) {
  const { pathname } = useLocation();
  if (pathname === '/404' || !KNOWN_PATHS.has(pathname)) return null;

  // New Way everywhere; Pakway's own number only on its own page.
  const shop = pathname === PW_PATH ? PW : NW;
  const links = (
    <>
      <BarLink href={`tel:${shop.phone}`} label="Call" ariaLabel={`Call ${shop.name} ${shop.phoneDisplay}`} kind="call" />
      <BarLink
        href={pathname === PW_PATH ? getWhatsAppUrl(PW) : getBookingUrl()}
        label={pathname === PW_PATH ? 'WhatsApp' : 'Book on WhatsApp'}
        // Starts with the visible label, so voice control users can say what they see.
        ariaLabel={pathname === PW_PATH ? `WhatsApp ${PW.name}` : `Book on WhatsApp: ${NW.name}`}
        kind="wa"
        external
      />
    </>
  );

  return (
    <nav className={`sticky-contact-bar${hidden ? ' is-hidden' : ''}`} aria-label="Quick contact">
      {links}
    </nav>
  );
}
