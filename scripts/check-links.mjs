// Checks every internal link, asset and #anchor in dist/. Run after `npm run build`.
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const origin = 'https://ntu-aicore-symposium.github.io';
const pages = new Map(globSync('dist/**/*.html').map((f) => [f, readFileSync(f, 'utf8')]));
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const problems = [];
let checked = 0;

for (const [file, html] of pages) {
  const base = new URL(file.replace(/^dist/, '').replace(/index\.html$/, ''), origin);
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const sets = [...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const ref of [...refs, ...sets]) {
    const url = new URL(ref.replaceAll('&amp;', '&'), base);
    if (url.origin !== origin) continue;
    checked++;
    let target = join('dist', decodeURIComponent(url.pathname));
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) problems.push(`${file}: ${ref} does not exist`);
    else if (url.hash && !ids(pages.get(target) ?? '').has(decodeURIComponent(url.hash.slice(1)))) problems.push(`${file}: ${ref} has no such anchor`);
  }
}
if (!pages.size) problems.push('dist/ has no pages. Run `npm run build` first.');
console.log(problems.length ? problems.join('\n') : `${checked} internal links OK on ${pages.size} pages`);
process.exit(problems.length ? 1 : 0);
