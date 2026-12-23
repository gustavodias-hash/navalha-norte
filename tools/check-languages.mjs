// Checks that the Portuguese and the English pages stay the same page: same elements in the same order,
// same photos and durations, links to each other and nothing left untranslated. Each page has its own currency:
// every price on the board must also be in the structured data, and no price can use the currency of the other page.
// Usage: node tools/check-languages.mjs (from any folder; no dependencies)
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, PUBLIC } from './pages.mjs';

const SITE = 'https://navalha-norte.gustavoabreudias86.workers.dev/';
// Names that keep their accents in the English page
const NAMES = /Português|, versão em português/g;
const errors = [];
const read = (file) => readFileSync(join(PUBLIC, file), 'utf8').replace(/\r\n?/g, '\n');
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const matches = (html, pattern) => [...html.matchAll(pattern)].map((match) => match[1] ?? match[0]);

// The language switch is the only part that changes places between the pages
const body = (html) => html
  .replace(/^[\s\S]*?<body/, '<body')
  .replace(/<div class="lang"[\s\S]*?<\/div>/, '');

// Tag, class, data attributes without their values, and files: what must be equal in both pages
const skeleton = (html) => matches(body(html), /<\/?[a-z][^>]*>/g).map((tag) => {
  const name = tag.match(/^<\/?[a-z0-9]+/)[0];
  const data = matches(tag, /\s(data-[a-z-]+)/g).join(' ');
  return [`${name}>`, attribute(tag, 'class'), data, attribute(tag, 'src'), attribute(tag, 'srcset')].filter(Boolean).join(' ');
});

const compare = (label, pt, en, page) => {
  const at = pt.findIndex((value, i) => value !== en[i]);
  if (at !== -1 || pt.length !== en.length) {
    const i = at === -1 ? pt.length : at;
    errors.push(`${page}: ${label} ${i + 1} differs: "${pt[i] ?? '(nothing)'}" in Portuguese, "${en[i] ?? '(nothing)'}" in English`);
  }
};

for (const { pt: ptFile, en: enFile } of PAGES) {
  const pt = read(ptFile);
  const en = read(enFile);
  if (!pt.includes('<html lang="pt-BR">')) errors.push(`${ptFile}: lang must be pt-BR`);
  if (!en.includes('<html lang="en">')) errors.push(`${enFile}: lang must be en`);

  compare('element', skeleton(pt), skeleton(en), enFile);
  // Prices on the board ("R$ 40" or "$35") and in the structured data ("price": "40.00", "priceCurrency": "BRL")
  for (const [file, html, board, currency, foreign] of [
    [ptFile, pt, /<span class="sr-only">R\$ (\d+)<\/span>/g, 'BRL', /US\$|USD|[^R]\$\d/],
    [enFile, en, /<span class="sr-only">\$(\d+)<\/span>/g, 'USD', /R\$|BRL/],
  ]) {
    const prices = matches(html, board);
    const offers = matches(html, new RegExp(`"price": "(\\d+)\\.00", "priceCurrency": "${currency}"`, 'g'));
    if (prices.join() !== offers.join()) errors.push(`${file}: prices on the board (${prices}) and in the structured data (${offers}) differ`);
    if (foreign.test(html)) errors.push(`${file}: "${html.match(foreign)[0]}" is the currency of the other page`);
  }
  compare('duration', matches(pt, /(\d+) minutos/g), matches(en, /(\d+) minutes/g), enFile);
  compare('id', matches(pt, /data-alt-id="([^"]+)"/g), matches(en, /<section[^>]*\sid="([^"]+)" data-alt-id/g), enFile);
  compare('id', matches(pt, /<section[^>]*\sid="([^"]+)" data-alt-id/g), matches(en, /data-alt-id="([^"]+)"/g), enFile);

  for (const [file, html] of [[ptFile, pt], [enFile, en]]) {
    const ids = new Set(matches(html, /\sid="([^"]+)"/g));
    const used = [
      ...matches(html, /href="#([^"]+)"/g),
      ...matches(html, /aria-(?:controls|labelledby)="([^"]+)"/g),
    ];
    for (const id of used) if (!ids.has(id)) errors.push(`${file}: no element has the id "${id}"`);
    if (file.endsWith('index.html')) {
      for (const [language, path] of [['pt-BR', ''], ['en', 'en/'], ['x-default', 'en/']]) {
        if (!html.includes(`<link rel="alternate" hreflang="${language}" href="${SITE}${path}">`)) {
          errors.push(`${file}: the alternate link for ${language} is missing`);
        }
      }
    }
  }

  const visible = en.replace(/<style>[\s\S]*?<\/style>/g, '').replace(NAMES, '');
  for (const word of new Set(matches(visible, /[^\s<>"]*[à-öø-ÿÀ-ÖØ-Þ][^\s<>"]*/g))) {
    errors.push(`${enFile}: "${word}" looks like Portuguese`);
  }
}

if (errors.length) {
  for (const error of errors) console.error(`Error: ${error}`);
  process.exit(1);
}
console.log(`Languages OK: ${PAGES.length} pages, the same in Portuguese and English.`);
