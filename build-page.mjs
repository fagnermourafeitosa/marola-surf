// build-page.mjs — writes the page and its open roadmap in both languages into dist/, with everything they show.
//
// Does:      node build-page.mjs. English lies at /, Portuguese at /pt/, and the roadmap at roadmap/ below each. Stops when a file that the page names is missing.
// Used by:   .github/workflows/publish-page.yml, and whoever looks at the page: node build-page.mjs && python3 -m http.server 4173 -d dist
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pageMarkup } from './page/page-markup.mjs';
import { roadmapMarkup } from './page/roadmap-markup.mjs';

rmSync('dist', { recursive: true, force: true });
for (const folder of ['dist/roadmap', 'dist/pt/roadmap']) mkdirSync(folder, { recursive: true });
cpSync('assets', 'dist/assets', { recursive: true });
// A browser keeps a style for ten minutes: who comes back right after a change would see the new page in the old style. So the address of each style and script changes with what stands in it
const addressNow = {};
for (const file of ['page-style.css', 'roadmap-style.css', 'page-behaviour.js', 'page-panels.js', 'page-address.js', 'page-visits.js', 'challenge-to-the-game.js']) {
  cpSync(`page/${file}`, `dist/${file}`);
  addressNow[file] = `${file}?v=${createHash('sha256').update(readFileSync(`page/${file}`)).digest('hex').slice(0, 8)}`;
}

const missing = new Set();
for (const [markup, lang, folder] of [
  [pageMarkup, 'en', 'dist/'],
  [pageMarkup, 'pt', 'dist/pt/'],
  [roadmapMarkup, 'en', 'dist/roadmap/'],
  [roadmapMarkup, 'pt', 'dist/pt/roadmap/'],
]) {
  const html = markup(lang).replace(/(?<=(?:href|src)="[./]*)[\w-]+\.(?:css|js)(?=")/g, file => addressNow[file]);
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
