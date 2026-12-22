// Versions CSS and JS by content hash (?v=...) in every page, so the long cache in _headers
// never serves a stale file. Run it after editing CSS or JS.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FILES, PUBLIC } from './pages.mjs';

const hash = (file) => createHash('sha256').update(readFileSync(join(PUBLIC, file))).digest('hex').slice(0, 10);
const assets = ['/css/style.css', '/js/main.js'];

for (const page of FILES) {
  const file = join(PUBLIC, page);
  let html = readFileSync(file, 'utf8');
  for (const asset of assets) {
    const re = new RegExp(`${asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\?v=[a-f0-9]+)?"`, 'g');
    html = html.replace(re, `${asset}?v=${hash(asset)}"`);
  }
  writeFileSync(file, html);
}
console.log(assets.map((a) => `${a}?v=${hash(a)}`).join('\n'));
