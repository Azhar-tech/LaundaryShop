import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const LD_RE = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;

function walkHtmlFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) {
    throw new Error(`Missing ${dir}`);
  }
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      walkHtmlFiles(full, acc);
    } else if (name === 'index.html' || name === '404.html') {
      acc.push(full);
    }
  }
  return acc;
}

function decodeEntities(raw) {
  return raw
    .replace(/&quot;/g, '"')
    .replace(/&#34;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function collectTypes(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((item) => collectTypes(item, acc));
    return acc;
  }
  if (node['@type']) {
    const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
    acc.push(...types);
  }
  if (node['@graph']) collectTypes(node['@graph'], acc);
  return acc;
}

function collectAggregateRatings(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((item) => collectAggregateRatings(item, acc));
    return acc;
  }
  const types = node['@type']
    ? Array.isArray(node['@type'])
      ? node['@type']
      : [node['@type']]
    : [];
  if (types.includes('AggregateRating') || node.aggregateRating) {
    const rating = types.includes('AggregateRating') ? node : node.aggregateRating;
    if (rating?.ratingValue && rating?.reviewCount) acc.push(rating);
  }
  for (const value of Object.values(node)) {
    if (value && typeof value === 'object') collectAggregateRatings(value, acc);
  }
  return acc;
}

function findReviews(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((n) => findReviews(n, acc));
    return acc;
  }
  if (node['@type'] === 'Review') acc.push(node);
  Object.values(node).forEach((v) => findReviews(v, acc));
  return acc;
}

const files = walkHtmlFiles(distDir);
let failed = false;
let blocks = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(process.cwd(), file);
  let match;
  const re = new RegExp(LD_RE.source, 'gi');
  const seenIds = new Set();
  let pageRatings = 0;
  const headEnd = html.indexOf('</head>');
  while ((match = re.exec(html))) {
    blocks += 1;
    // React keeps JSON-LD where the component renders it. A copy in <head>
    // would be duplicated in <body> once the page hydrates.
    if (match.index < headEnd) {
      console.error(`FAIL ${rel} has JSON-LD in <head>; it must stay inside #root`);
      failed = true;
    }
    const id = /\bid=["']([^"']+)["']/.exec(match[0].slice(0, match[0].indexOf('>')))?.[1];
    if (id) {
      if (seenIds.has(id)) {
        console.error(`FAIL ${rel} has duplicate JSON-LD id "${id}"`);
        failed = true;
      }
      seenIds.add(id);
    }
    const raw = decodeEntities(match[1].trim());
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.error(`FAIL parse ${rel}: ${err.message}`);
      failed = true;
      continue;
    }
    const types = collectTypes(parsed);
    if (types.includes('Review')) {
      // Review markup is allowed only on the New Way shop page, and only for reviews shown on it.
      if (!/new-way-dry-cleaners-f10/.test(rel)) {
        console.error(`FAIL ${rel} emits Review schema`);
        failed = true;
      } else {
        for (const review of findReviews(parsed)) {
          if (!html.includes(review.reviewBody)) {
            console.error(`FAIL ${rel} Review text not visible: ${review.reviewBody.slice(0, 40)}`);
            failed = true;
          }
          if (!html.includes(review.author?.name)) {
            console.error(`FAIL ${rel} Review author not visible: ${review.author?.name}`);
            failed = true;
          }
        }
      }
    }
    // The collector reaches a rating both via its parent and directly; count each object once.
    for (const rating of new Set(collectAggregateRatings(parsed))) {
      pageRatings += 1;
      const visible = `${rating.reviewCount} Google reviews`;
      if (!html.includes(String(rating.ratingValue)) || !html.includes(visible)) {
        console.error(
          `FAIL ${rel} AggregateRating ${rating.ratingValue}/${rating.reviewCount} is not shown as "${visible}"`,
        );
        failed = true;
      }
    }
  }
  if (pageRatings > 1) {
    console.error(`FAIL ${rel} has ${pageRatings} aggregateRating blocks; expected at most 1`);
    failed = true;
  }
}

console.log(`verify-jsonld: ${blocks} blocks in ${files.length} files`);
if (failed) process.exit(1);
console.log('verify-jsonld: ok');
