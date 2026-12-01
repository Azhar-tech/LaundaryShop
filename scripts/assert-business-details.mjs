import fs from 'node:fs';
import path from 'node:path';

/**
 * Old business details must never come back. Google Business Profile is the source of truth:
 *   - New Way is on Street 11A (the old "Street 8" address was wrong)
 *   - 0345 4810410 is not on the GBP listing
 *   - the sister shop is "Pakway" (one word), never "Pak Way"
 *   - "Book pickup" opens WhatsApp; the old /contact#book link had no form behind it
 *   - prices are "standard rates"; the site never talks about bargaining over them
 *
 * Usage: node scripts/assert-business-details.mjs        (source: src, public, index.html, vercel.json)
 *        node scripts/assert-business-details.mjs dist   (built HTML, sitemap and llms.txt)
 */

const root = process.cwd();
const mode = process.argv[2] === 'dist' ? 'dist' : 'source';

// Patterns are assembled from parts so this file does not match itself.
const CHECKS = [
  { name: 'old address "Street 8"', re: new RegExp(['Street', '\\s*8\\b'].join(''), 'i') },
  { name: 'removed number 0345 4810410', re: new RegExp(['(?:\\+?92|0)\\s*-?3', '45[\\s-]*481[\\s-]*0410'].join('')) },
  { name: '"Pak Way" (must be "Pakway")', re: new RegExp(['Pak', '[\\s\\u00a0]+', 'Way'].join(''), 'i') },
  { name: 'dead /contact#book booking link', re: new RegExp(['/contact', '#book'].join('')) },
  { name: 'wording the owner banned for prices ("negoti...")', re: new RegExp(['nego', 'ti(a|ab)'].join(''), 'i') },
];

const TARGETS =
  mode === 'dist'
    ? [path.join(root, 'dist')]
    : ['src', 'public', 'index.html', 'vercel.json'].map((p) => path.join(root, p));

const EXT = /\.(js|jsx|mjs|css|html|json|txt|xml|md)$/;

function walk(target, acc = []) {
  if (!fs.existsSync(target)) return acc;
  const stat = fs.statSync(target);
  if (stat.isFile()) {
    if (EXT.test(target)) acc.push(target);
    return acc;
  }
  for (const name of fs.readdirSync(target)) walk(path.join(target, name), acc);
  return acc;
}

let failed = false;
let scanned = 0;
for (const file of TARGETS.flatMap((t) => walk(t))) {
  scanned += 1;
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const { name, re } of CHECKS) {
      if (re.test(line)) {
        failed = true;
        console.error(`${path.relative(root, file)}:${i + 1}: ${name}`);
      }
    }
  });
}

if (failed) {
  console.error(`assert-business-details (${mode}): fix the lines above. Business details live in src/seo/constants.js.`);
  process.exit(1);
}
console.log(`assert-business-details (${mode}): ok (${scanned} files scanned)`);
