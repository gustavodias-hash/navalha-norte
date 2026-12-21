// Versions CSS and JS by content hash (?v=...) in index.html and 404.html,
// so the long cache in _headers never serves a stale file. Run it after editing CSS/JS.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const hash = (file) => createHash('sha256').update(readFileSync(`../public${file}`)).digest('hex').slice(0, 10);
const assets = ['/css/style.css', '/js/main.js'];

for (const page of ['../public/index.html', '../public/404.html']) {
  let html = readFileSync(page, 'utf8');
  for (const asset of assets) {
    const re = new RegExp(`${asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\?v=[a-f0-9]+)?"`, 'g');
    html = html.replace(re, `${asset}?v=${hash(asset)}"`);
  }
  writeFileSync(page, html);
}
console.log(assets.map((a) => `${a}?v=${hash(a)}`).join('\n'));
