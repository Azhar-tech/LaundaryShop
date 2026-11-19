import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const imp = (rel) => import(pathToFileURL(path.join(root, rel)).href);

const c = await imp('src/seo/constants.js');
const prices = await imp('src/content/prices.js');
const { LANDING_PAGES } = await imp('src/content/landingPages.js');

const { LOCATIONS, SITE_NAME, SITE_URL, SOCIAL_LINKS, getGoogleRating, getLocationPageUrl } = c;
const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;

/** Everything in llms.txt comes from constants.js, prices.js and landingPages.js. Edit those, not this. */
export function buildLlmsTxt() {
  const lines = [];
  const add = (...l) => lines.push(...l);

  add(`# ${SITE_NAME} (${NW.name} and ${PW.name})`, '');
  add(
    `> Dry cleaning, wash-and-fold laundry and steam press in Islamabad, Pakistan, with free pickup and delivery. Two shops: ${NW.name} in ${NW.areaLabel}${NW.sinceYear ? ` (serving customers since ${NW.sinceYear})` : ''} and ${PW.name} at ${PW.areaLabel}.`,
    '',
  );

  add('## Locations', '');
  for (const loc of [NW, PW]) {
    const rating = getGoogleRating(loc);
    add(`### ${loc.name} (${loc.areaLabel})`);
    add(`- Address: ${loc.fullAddress}`);
    add(`- Phone and WhatsApp: ${loc.phoneDisplay} (${loc.phone})`);
    if (loc.phoneSecondary) add(`- Second phone: ${loc.phoneSecondaryDisplay} (${loc.phoneSecondary})`);
    add(`- Hours: ${loc.hoursLabel}`);
    if (loc.sinceYear) add(`- Since: ${loc.sinceYear}${loc.foundingDate ? ` (opened ${prices.formatLongDate(loc.foundingDate)})` : ''}`);
    if (rating) add(`- Google rating: ${rating.ratingValue} from ${rating.reviewCount} Google reviews`);
    add(`- Free pickup and delivery areas: ${loc.pickupAreas}`);
    add(`- Shop page: ${getLocationPageUrl(loc)}`);
    add('');
  }

  add('## Services', '');
  for (const page of LANDING_PAGES) add(`- [${page.label}](${SITE_URL}${page.path}): ${page.summary}`);
  add(`- [All services and prices](${SITE_URL}/services): dry cleaning, wash and fold, steam press, sofa and carpet care.`);
  add('');

  add(`## Prices (${NW.name}, ${NW.areaLabel}, ${prices.PRICE_CURRENCY}, updated ${prices.PRICES_UPDATED_LABEL})`, '');
  for (const category of prices.PRICE_CATEGORIES) {
    add(`- ${category.name}: ${category.items.map((i) => `${i.name} ${prices.formatPkr(i.price)}`).join('; ')}`);
  }
  add('- Pickup and delivery are free.');
  add(`- Pak Way prices may differ, call to confirm: ${PW.phoneDisplay}.`);
  add(`- Full list: ${SITE_URL}/services#prices`);
  add('');

  add('## Service areas', '');
  add(`- ${NW.name} pickup: ${NW.pickupAreas}`);
  add(`- ${PW.name} pickup: ${PW.pickupAreas}`);
  add('- Free pickup and delivery in covered areas, with no minimum order.');
  add('');

  add('## Key pages', '');
  add(
    `- [Home](${SITE_URL}/)`,
    `- [Services and prices](${SITE_URL}/services)`,
    `- [About](${SITE_URL}/about)`,
    `- [Contact and booking](${SITE_URL}/contact)`,
    `- [${NW.name}](${getLocationPageUrl(NW)})`,
    `- [${PW.name}](${getLocationPageUrl(PW)})`,
    ...LANDING_PAGES.map((page) => `- [${page.label}](${SITE_URL}${page.path})`),
    `- [Blog](${SITE_URL}/blog)`,
  );

  const profiles = [NW.gbpUrl, SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram].filter(Boolean);
  if (profiles.length) {
    add('', '## Profiles', '');
    profiles.forEach((url) => add(`- ${url}`));
  }

  return `${lines.join('\n')}\n`;
}

export function writeLlmsTxt() {
  const dest = path.join(root, 'public', 'llms.txt');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buildLlmsTxt());
  console.log(`llms.txt -> ${path.relative(root, dest)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeLlmsTxt();
}
