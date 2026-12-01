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

const BANNED_TYPES = ['Review', 'AggregateRating', 'Rating'];
const BANNED_KEYS = ['review', 'reviews', 'aggregateRating', 'reviewRating', 'reviewBody'];

/**
 * Self-published review / rating markup anywhere in a JSON-LD block. Google treats it as
 * self-serving, so reviews and the Google score are visible text only.
 */
function findReviewMarkup(node, acc = new Set()) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((item) => findReviewMarkup(item, acc));
    return acc;
  }
  for (const type of [].concat(node['@type'] || [])) {
    if (BANNED_TYPES.includes(type)) acc.add(`@type ${type}`);
  }
  for (const [key, value] of Object.entries(node)) {
    if (BANNED_KEYS.includes(key)) acc.add(`property "${key}"`);
    findReviewMarkup(value, acc);
  }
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
    const banned = findReviewMarkup(parsed);
    if (banned.size) {
      console.error(`FAIL ${rel} emits review/rating markup (${[...banned].join(', ')}); it must never be emitted`);
      failed = true;
    }
  }
}

console.log(`verify-jsonld: ${blocks} blocks in ${files.length} files`);
if (failed) process.exit(1);
console.log('verify-jsonld: ok');
