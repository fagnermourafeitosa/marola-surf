// build-page.mjs — writes the page in both languages into dist/, with everything it shows.
//
// Does:      node build-page.mjs. English lies at /, Portuguese at /pt/. Stops when a file that the page names is missing.
// Used by:   .github/workflows/publish-page.yml, and whoever looks at the page: node build-page.mjs && python3 -m http.server 4173 -d dist
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { pageMarkup } from './page/page-markup.mjs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/pt', { recursive: true });
cpSync('assets', 'dist/assets', { recursive: true });
for (const file of ['page-style.css', 'page-behaviour.js', 'page-visits.js']) cpSync(`page/${file}`, `dist/${file}`);

const missing = new Set();
for (const [lang, folder] of [['en', 'dist/'], ['pt', 'dist/pt/']]) {
  const html = pageMarkup(lang);
  writeFileSync(`${folder}index.html`, html);
  for (const [, path, oneCut] of html.matchAll(/(assets\/[\w./-]+)("? data-one-cut)?/g))
    // a film is named without its end: it is there wide and square, each with its still picture. One that has only one cut has no square
    for (const file of /\.\w+$/.test(path) ? [path] : ['.mp4', '.webp', ...(oneCut ? [] : ['-square.mp4', '-square.webp'])].map(end => path + end)) if (!existsSync(`dist/${file}`)) missing.add(file);
}
if (missing.size) {
  console.error(`The page names files that are not there:\n  ${[...missing].join('\n  ')}`);
  process.exit(1);
}
console.log('dist/ is ready: English at /, Portuguese at /pt/');
