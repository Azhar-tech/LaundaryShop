import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');

const { LOCATIONS, SOCIAL_LINKS, getBookingUrl, googleRatingText } = await import(
  pathToFileURL(path.join(root, 'src/seo/constants.js')).href
);

const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

function fileForPath(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  if (routePath === '/404') return path.join(distDir, '404.html');
  return path.join(distDir, routePath.replace(/^\//, ''), 'index.html');
}

function read(routePath) {
  const file = fileForPath(routePath);
  if (!fs.existsSync(file)) {
    throw new Error(`Missing prerender ${file}`);
  }
  return fs.readFileSync(file, 'utf8');
}

function mustInclude(html, route, snippets) {
  const missing = snippets.filter((s) => !html.includes(s));
  if (missing.length) {
    throw new Error(`${route} missing: ${missing.join(' | ')}`);
  }
}

function mustNotInclude(html, route, snippets) {
  const found = snippets.filter((s) => html.includes(s));
  if (found.length) {
    throw new Error(`${route} still contains: ${found.join(' | ')}`);
  }
}

const forbiddenLegacy = ['2001', '33.693', '73.0135'];

// Text React writes into HTML: & becomes &amp; and ' becomes &#x27;.
const enc = (s) => String(s).replace(/&/g, '&amp;').replace(/'/g, '&#x27;');
const ratingText = googleRatingText(NW);
const booking = enc(getBookingUrl());
const sisterLine = 'Live in G-13 to G-16? Our sister shop';

const nwPage = read('/new-way-dry-cleaners-f10');
mustInclude(nwPage, '/new-way-dry-cleaners-f10', [
  String(NW.sinceYear),
  String(NW.latitude),
  String(NW.longitude),
  NW.gbpName,
  NW.fullAddress,
  NW.phoneDisplay,
  NW.phone,
  NW.opens,
  NW.closes,
  NW.foundingDate,
  NW.hoursShort,
  ratingText,
  SOCIAL_LINKS.facebook,
]);
mustNotInclude(nwPage, '/new-way-dry-cleaners-f10', [...forbiddenLegacy, PW.phoneDisplay]);

const pwPage = read('/pak-way-dry-cleaners-g15');
mustInclude(pwPage, '/pak-way-dry-cleaners-g15', [
  'Pakway Dry Cleaners – G-15 Markaz, Islamabad',
  PW.fullAddress,
  PW.phoneDisplay,
  PW.phone,
  PW.opens,
  PW.closes,
  PW.hoursShort,
  'Same prices as New Way',
]);
mustNotInclude(pwPage, '/pak-way-dry-cleaners-g15', [...forbiddenLegacy, 'hasMap', '"priceRange"']);

// Homepage, header and contact: New Way only, Pakway as the one-line sister-shop link.
const home = read('/');
mustInclude(home, '/', [NW.hoursShort, NW.phoneDisplay, ratingText, booking, sisterLine]);
mustNotInclude(home, '/', [...forbiddenLegacy, PW.phoneDisplay, 'choose your shop']);

const about = read('/about');
mustInclude(about, '/about', [String(NW.sinceYear), ratingText]);
mustNotInclude(about, '/about', [...forbiddenLegacy, PW.phoneDisplay]);

const contact = read('/contact');
mustInclude(contact, '/contact', [NW.phoneDisplay, NW.fullAddress, sisterLine]);
mustNotInclude(contact, '/contact', [...forbiddenLegacy, PW.phoneDisplay]);

const areas = read('/pickup-areas');
mustInclude(areas, '/pickup-areas', [sisterLine, ...NW.pickupAreaList, ...PW.pickupAreaList]);

function walkHtmlFiles(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walkHtmlFiles(full, acc);
    else if (name === 'index.html' || name === '404.html') acc.push(full);
  }
  return acc;
}

function allowedPhoneDigits() {
  const set = new Set();
  for (const loc of Object.values(LOCATIONS)) {
    for (const raw of [loc.phone, loc.phoneDisplay]) {
      const d = String(raw || '').replace(/\D/g, '');
      if (!d) continue;
      set.add(d);
      if (d.startsWith('92') && d.length > 2) set.add(`0${d.slice(2)}`);
      if (d.startsWith('0') && d.length > 1) set.add(`92${d.slice(1)}`);
    }
  }
  return set;
}

const allowed = allowedPhoneDigits();
const telRe = /href=["']tel:([^"']+)["']/gi;
const waRe = /href=["']https?:\/\/wa\.me\/(\d+)/gi;
let linkFailed = false;

for (const file of walkHtmlFiles(distDir)) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  for (const re of [telRe, waRe]) {
    re.lastIndex = 0;
    let match;
    while ((match = re.exec(html))) {
      const d = match[1].replace(/\D/g, '');
      if (!d || allowed.has(d)) continue;
      console.error(`${rel}: ${match[0]} is not a LOCATIONS number`);
      linkFailed = true;
    }
  }
}

if (linkFailed) {
  throw new Error('verify-gbp-html: tel:/wa.me link used a number not in constants.js');
}

for (const file of walkHtmlFiles(distDir)) {
  const html = fs.readFileSync(file, 'utf8');
  const header = html.slice(html.indexOf('<header'), html.indexOf('</header>'));
  if (!header.includes(booking)) {
    throw new Error(`${path.relative(root, file)}: header Book pickup does not open WhatsApp`);
  }
  if (header.includes(PW.phoneDisplay) || header.includes(PW.phone)) {
    throw new Error(`${path.relative(root, file)}: header shows a Pakway number`);
  }
}

const notFoundHtml = read('/404');
if (notFoundHtml.includes('sticky-contact-bar')) {
  throw new Error('/404 must not render the sticky contact bar');
}

const nwHasBar = nwPage.includes('sticky-contact-bar');
if (!nwHasBar) {
  throw new Error('/new-way-dry-cleaners-f10 must render the sticky contact bar');
}

console.log('verify-gbp-html: ok');
