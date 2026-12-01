import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Build-time content checks on the prerendered HTML: prices, FAQ/HowTo parity, JSON-LD types,
 * "Last updated" lines, minimum word counts, llms.txt and sitemap lastmod.
 */

const root = process.cwd();
const distDir = path.join(root, 'dist');
const imp = (rel) => import(pathToFileURL(path.join(root, rel)).href);

const c = await imp('src/seo/constants.js');
const prices = await imp('src/content/prices.js');
const { getPrerenderPaths } = await imp('src/seo/prerenderRoutes.js');
const { PICKUP_STEPS, PICKUP_HOWTO_NAME } = await imp('src/content/pickupSteps.js');
const { buildLlmsTxt } = await imp('scripts/write-llms-txt.mjs');
const { LANDING_PAGES } = await imp('src/content/landingPages.js');
const { REVIEWS } = await imp('src/content/reviews.js');

const { CONTENT_UPDATED, LOCATIONS } = c;
const NW = LOCATIONS.newWay;
const PW = LOCATIONS.pakway;
const NEW_PAGES = ['/sofa-cleaning-islamabad', '/carpet-cleaning-islamabad', '/blanket-quilt-cleaning-islamabad', '/pickup-areas'];

function fileFor(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  if (route === '/404') return path.join(distDir, '404.html');
  return path.join(distDir, route.replace(/^\//, ''), 'index.html');
}

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const strip = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();

/** Visible main content: between the header and the footer. */
function mainText(html) {
  const start = html.indexOf('</header>');
  const end = html.indexOf('<footer');
  return strip(html.slice(start >= 0 ? start : 0, end >= 0 ? end : undefined));
}

function jsonLdBlocks(html) {
  const out = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) out.push(JSON.parse(m[1]));
  return out;
}

function typesOf(node, acc = new Set()) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((n) => typesOf(n, acc));
    return acc;
  }
  if (node['@type']) [].concat(node['@type']).forEach((t) => acc.add(t));
  Object.values(node).forEach((v) => typesOf(v, acc));
  return acc;
}

function findAll(node, type, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((n) => findAll(n, type, acc));
    return acc;
  }
  if ([].concat(node['@type'] || []).includes(type)) acc.push(node);
  Object.values(node).forEach((v) => findAll(v, type, acc));
  return acc;
}

let failed = false;
let notedRoutes = 0;
const fail = (msg) => {
  console.error(`FAIL ${msg}`);
  failed = true;
};

const PRICE_PAGES = {
  '/services': prices.PRICE_CATEGORIES.length,
  [`/${NW.slug}`]: prices.PRICE_CATEGORIES.length,
  '/dry-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.dryCleaning.length,
  '/laundry-service-islamabad': prices.PRICE_CATEGORY_IDS.laundry.length,
  '/ironing-service-islamabad': prices.PRICE_CATEGORY_IDS.ironing.length,
  '/laundry-near-me-islamabad': prices.PRICE_CATEGORY_IDS.laundryNearMe.length,
  '/dry-cleaners-near-me-islamabad': prices.PRICE_CATEGORY_IDS.dryCleanersNearMe.length,
  '/sofa-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.sofa.length,
  '/carpet-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.carpet.length,
  '/blanket-quilt-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.blanketQuilt.length,
  '/pickup-areas': 2,
  // Pakway shows the New Way list ("Same prices as New Way"), with no Offer markup.
  [`/${PW.slug}`]: prices.PRICE_CATEGORIES.length,
};
const PAGE_CATEGORY_IDS = {
  '/sofa-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.sofa,
  '/carpet-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.carpet,
  '/blanket-quilt-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.blanketQuilt,
  '/pickup-areas': ['shalwar-kameez', 'shirts-pants'],
  '/dry-cleaning-islamabad': prices.PRICE_CATEGORY_IDS.dryCleaning,
  '/laundry-service-islamabad': prices.PRICE_CATEGORY_IDS.laundry,
  '/ironing-service-islamabad': prices.PRICE_CATEGORY_IDS.ironing,
  '/laundry-near-me-islamabad': prices.PRICE_CATEGORY_IDS.laundryNearMe,
  '/dry-cleaners-near-me-islamabad': prices.PRICE_CATEGORY_IDS.dryCleanersNearMe,
};
const FAQ_PRICE_PAGES = ['/', `/${NW.slug}`, '/dry-cleaning-islamabad'];
const LAST_UPDATED_PAGES = [
  '/laundry-service-islamabad',
  '/dry-cleaning-islamabad',
  '/ironing-service-islamabad',
  '/laundry-near-me-islamabad',
  '/dry-cleaners-near-me-islamabad',
  `/${NW.slug}`,
  `/${LOCATIONS.pakway.slug}`,
  ...NEW_PAGES,
];
const HOWTO_PAGES = ['/', '/services'];
const EXPANDED_POSTS = [
  '/blog/blanket-wash-offer-5th-free-islamabad',
  '/blog/wash-and-fold-vs-laundromat-islamabad',
  '/blog/how-often-dry-clean-suits-islamabad',
];
const MIN_WORDS = {
  '/about': 700,
  '/contact': 500,
  '/services': 900,
  ...Object.fromEntries(EXPANDED_POSTS.map((r) => [r, 1000])),
  // New pages: 600–900 words of real content (the count includes FAQs, steps and price rows).
  ...Object.fromEntries(NEW_PAGES.map((r) => [r, 600])),
};
const REQUIRED_TYPES = {
  '/blog': ['CollectionPage', 'ItemList'],
  '/': ['Organization', 'DryCleaningOrLaundry', 'FAQPage', 'HowTo'],
  '/about': ['AboutPage', 'Organization'],
  '/contact': ['ContactPage'],
  '/services': ['ItemList', 'HowTo', 'Offer'],
  [`/${NW.slug}`]: ['DryCleaningOrLaundry', 'FAQPage', 'WebPage', 'BreadcrumbList'],
  [`/${LOCATIONS.pakway.slug}`]: ['DryCleaningOrLaundry', 'FAQPage', 'WebPage', 'BreadcrumbList'],
  '/sofa-cleaning-islamabad': ['Service', 'FAQPage', 'WebPage', 'BreadcrumbList'],
  '/carpet-cleaning-islamabad': ['Service', 'FAQPage', 'WebPage', 'BreadcrumbList'],
  '/blanket-quilt-cleaning-islamabad': ['Service', 'FAQPage', 'WebPage', 'BreadcrumbList'],
  '/pickup-areas': ['FAQPage', 'WebPage', 'BreadcrumbList'],
  '/laundry-service-islamabad': ['Service', 'FAQPage', 'WebPage'],
  '/dry-cleaning-islamabad': ['Service', 'FAQPage', 'WebPage'],
  '/ironing-service-islamabad': ['Service', 'FAQPage', 'WebPage'],
  '/laundry-near-me-islamabad': ['Service', 'FAQPage', 'WebPage'],
  '/dry-cleaners-near-me-islamabad': ['Service', 'FAQPage', 'WebPage'],
};

/** Internal hrefs (no fragments) found in an HTML fragment. */
function internalHrefs(html) {
  const out = new Set();
  for (const m of html.matchAll(/href=["'](\/[^"'#?]*)/g)) out.add(m[1]);
  return out;
}

const LANDING_PATHS = LANDING_PAGES.map((p) => p.path);

const report = [];

for (const route of getPrerenderPaths()) {
  const html = fs.readFileSync(fileFor(route), 'utf8');
  const blocks = jsonLdBlocks(html);
  const types = typesOf(blocks);
  const text = mainText(html);
  const row = { route, jsonld: [...types].filter((t) => !['ListItem', 'Question', 'Answer', 'HowToStep', 'Thing'].includes(t)).join(','), prices: '', words: text.split(' ').length };

  for (const type of REQUIRED_TYPES[route] || []) {
    if (!types.has(type)) fail(`${route} missing JSON-LD type ${type}`);
  }

  if (route in PRICE_PAGES) {
    const tables = (html.match(/<table\b/g) || []).length;
    const wanted = PRICE_PAGES[route];
    row.prices = `${tables} tables`;
    if (tables !== wanted) fail(`${route} has ${tables} price tables, want ${wanted}`);
    if (!text.includes(`Prices updated ${prices.PRICES_UPDATED_LABEL}. Free pickup & delivery.`)) {
      fail(`${route} missing "Prices updated ${prices.PRICES_UPDATED_LABEL}. Free pickup & delivery."`);
    }
    for (const category of prices.getPriceCategories(PAGE_CATEGORY_IDS[route])) {
      for (const item of category.items) {
        if (!text.includes(`${item.name} ${prices.formatItemPrice(item)}`)) {
          fail(`${route} missing price row "${item.name} ${prices.formatItemPrice(item)}"`);
        }
      }
    }
  }

  // Every price block (tables or the homepage list) carries exactly one standard-rates note and quote link.
  const priceBlocks = /class="price-(table|menu)"/.test(html);
  const notes = (html.match(/class="price-info"/g) || []).length;
  if (priceBlocks) {
    if (notes !== 1) fail(`${route} has ${notes} price notes, want 1`);
    if (!text.includes(c.PRICE_NOTE)) fail(`${route} missing the standard-rates note text`);
    if (!text.includes(c.QUOTE_CTA)) fail(`${route} missing the special-rate quote link text`);
    const quoteShop = route === `/${PW.slug}` ? PW : NW;
    const quoteHref = c.getQuoteUrl(quoteShop).replace(/&/g, '&amp;').replace(/'/g, '&#x27;');
    if (!html.includes(`href="${quoteHref}"`)) fail(`${route} quote link does not go to ${quoteShop.name}`);
    notedRoutes += 1;
  } else if (notes) {
    fail(`${route} shows a price note without prices`);
  }

  // Pakway: same price list shown with a note, but no Offer / price markup until the owner confirms.
  if (route === `/${PW.slug}`) {
    if (findAll(blocks, 'Offer').length) fail(`${route} emits Offer markup`);
    if (blocks.some((b) => JSON.stringify(b).includes('"priceRange"'))) fail(`${route} emits priceRange`);
    if (!text.includes('Same prices as New Way')) fail(`${route} missing "Same prices as New Way"`);
  }
  // Pakway JSON-LD lives on its own page only.
  if (route !== `/${PW.slug}` && blocks.some((b) => JSON.stringify(b).includes(`/${PW.slug}#localbusiness`))) {
    fail(`${route} emits Pakway LocalBusiness markup`);
  }

  if (FAQ_PRICE_PAGES.includes(route)) {
    const faqs = findAll(blocks, 'FAQPage');
    const price = faqs.flatMap((f) => f.mainEntity).find((q) => q.name === 'How much does dry cleaning cost in Islamabad?');
    if (!price) fail(`${route} FAQPage JSON-LD lacks the price question`);
    else if (!text.includes(price.acceptedAnswer.text)) fail(`${route} visible price FAQ answer differs from JSON-LD`);
  }

  // Every FAQPage question and answer must be visible word for word.
  for (const faq of findAll(blocks, 'FAQPage')) {
    for (const q of faq.mainEntity) {
      if (!text.includes(q.name)) fail(`${route} FAQ question not visible: ${q.name}`);
      if (!text.includes(q.acceptedAnswer.text)) fail(`${route} FAQ answer not visible: ${q.name}`);
    }
  }

  if (HOWTO_PAGES.includes(route)) {
    const howTo = findAll(blocks, 'HowTo')[0];
    if (!howTo) fail(`${route} missing HowTo`);
    else {
      if (howTo.name !== PICKUP_HOWTO_NAME || !text.includes(howTo.name)) fail(`${route} HowTo name not visible`);
      if (howTo.step.length !== PICKUP_STEPS.length) fail(`${route} HowTo has ${howTo.step.length} steps`);
      for (const step of howTo.step) {
        if (!text.includes(step.name) || !text.includes(step.text)) fail(`${route} HowTo step not visible: ${step.name}`);
      }
    }
  }

  if (LAST_UPDATED_PAGES.includes(route)) {
    const longDate = prices.formatLongDate(CONTENT_UPDATED);
    if (!text.includes(`Last updated: ${longDate}`)) fail(`${route} missing "Last updated: ${longDate}"`);
    const pages = blocks.flatMap((b) => [b, ...(b['@graph'] || [])]).filter((b) => b.dateModified);
    if (!pages.some((b) => b.dateModified === CONTENT_UPDATED)) fail(`${route} JSON-LD lacks dateModified ${CONTENT_UPDATED}`);
  }

  if (MIN_WORDS[route]) {
    if (row.words < MIN_WORDS[route]) fail(`${route} has ${row.words} words, want ${MIN_WORDS[route]}+`);
  }

  if (EXPANDED_POSTS.includes(route)) {
    const post = findAll(blocks, 'BlogPosting')[0];
    if (!post?.author?.name) fail(`${route} BlogPosting lacks author`);
    if (post?.dateModified !== CONTENT_UPDATED) fail(`${route} BlogPosting dateModified is ${post?.dateModified}`);
    if (!text.includes(`Updated ${prices.formatLongDate(CONTENT_UPDATED)}`)) fail(`${route} missing visible updated date`);
    if (!/Rs\. \d/.test(text)) fail(`${route} shows no price from the price list`);
  }

  // Reviews: visible on home and F-10 (below the FAQ). No review markup anywhere.
  if (route === '/' || route === `/${NW.slug}`) {
    if (REVIEWS.length) {
      if (!text.includes(`What customers say about ${NW.name}`)) fail(`${route} missing reviews heading`);
      if (!text.includes(c.googleRatingText(NW))) fail(`${route} missing "${c.googleRatingText(NW)}"`);
      for (const r of REVIEWS) if (!text.includes(r.text)) fail(`${route} review not visible: ${r.author}`);
      if (html.indexOf('id="reviews"') < html.indexOf('id="faq')) fail(`${route} reviews are above the FAQ`);
    }
  }
  if (['Review', 'AggregateRating', 'Rating'].some((t) => types.has(t))) fail(`${route} emits review/rating markup`);

  // Internal links.
  const mainHtml = html.slice(html.indexOf('</header>'), html.indexOf('<footer'));
  const footerHtml = html.slice(html.indexOf('<footer'));
  const mainLinks = internalHrefs(mainHtml);

  if (route !== '/404') {
    const footerLinks = internalHrefs(footerHtml);
    for (const target of ['/services', '/pickup-areas', ...LANDING_PATHS]) {
      if (!footerLinks.has(target)) fail(`${route} footer does not link to ${target}`);
    }
  }
  if (route === '/') {
    for (const target of ['/ironing-service-islamabad', '/laundry-service-islamabad', '/services']) {
      if (!mainLinks.has(target)) fail(`/ body does not link to ${target}`);
    }
  }
  const landing = LANDING_PAGES.find((p) => p.path === route);
  if (landing) {
    for (const target of [...landing.related, `/${NW.slug}`, '/pickup-areas']) {
      if (!mainLinks.has(target)) fail(`${route} does not link to related page ${target}`);
    }
  }
  if (route.startsWith('/blog/')) {
    const landingLinks = LANDING_PATHS.filter((p) => mainLinks.has(p));
    if (landingLinks.length < 2) fail(`${route} links to ${landingLinks.length} landing pages, want 2+`);
  }

  report.push(row);
}

// The 15 table pages plus the homepage list.
if (notedRoutes < 16) fail(`only ${notedRoutes} pages with prices carry the note, want 16+`);

// llms.txt must match what constants.js generates right now.
const llmsFile = path.join(distDir, 'llms.txt');
if (!fs.existsSync(llmsFile)) fail('dist/llms.txt missing');
else if (fs.readFileSync(llmsFile, 'utf8') !== buildLlmsTxt()) fail('dist/llms.txt differs from constants.js output');

// Sitemap: every URL has a lastmod.
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const urls = sitemap.match(/<url>[\s\S]*?<\/url>/g) || [];
for (const u of urls) {
  if (!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(u)) fail(`sitemap entry without lastmod: ${u.replace(/\s+/g, ' ')}`);
}
if (urls.length !== getPrerenderPaths().length) fail(`sitemap has ${urls.length} urls, want ${getPrerenderPaths().length}`);

console.log('\nroute\twords\tprices\tjson-ld types');
for (const r of report) console.log(`${r.route}\t${r.words}\t${r.prices}\t${r.jsonld}`);

if (failed) process.exit(1);
console.log('\nverify-content: ok');
