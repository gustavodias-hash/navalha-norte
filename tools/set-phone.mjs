// Changes the WhatsApp number of one language everywhere on its pages, at once.
// Usage (from the project root or tools/):  npm run phone -- 5564999990000
//   Portuguese pages: 55 + area code (2 digits) + number (8 or 9 digits)
//   English pages:    1 + area code (3 digits) + number (7 digits)
//   Spaces, +, () and - are ignored.
// Updates the wa.me links, the number in the footer, the JSON-LD "telephone" and the number in main.js.
// Then runs stamp (the JS hash changes).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, PUBLIC } from './pages.mjs';

const tools = dirname(fileURLToPath(import.meta.url));
const script = join(PUBLIC, 'js', 'main.js');

const fail = (msg) => {
  console.error(`Error: ${msg}`);
  process.exit(1);
};

const next = (process.argv[2] ?? '').replace(/[\s+()\-.]/g, '');
const language = /^55\d{10,11}$/.test(next) ? 'pt' : /^1\d{10}$/.test(next) ? 'en' : null;
if (!language) {
  fail('pass a number from Brazil (5564999990000) or from the United States (15125550100)');
}

const js = readFileSync(script, 'utf8');
const constant = (n) => `whatsapp: '${n}',`;
const current = js.match(language === 'pt' ? /whatsapp: '(55\d+)',/ : /whatsapp: '(1\d+)',/)?.[1];
if (!current) fail(`the ${language} number was not found in public/js/main.js`);
if (current === next) {
  console.log(`Nothing to do: the number is already ${next}.`);
  process.exit(0);
}

// (DD) 00000-0000 or (DD) 0000-0000 in Portuguese; +1 (DDD) 000-0000 in English
const formatPhone = (n) => {
  if (language === 'en') return `+1 (${n.slice(1, 4)}) ${n.slice(4, 7)}-${n.slice(7)}`;
  const areaCode = n.slice(2, 4);
  const rest = n.slice(4);
  const cut = rest.length - 4;
  return `(${areaCode}) ${rest.slice(0, cut)}-${rest.slice(cut)}`;
};

// Every replacement must happen at least once; if anything is missing, no file is written.
const replaceAll = (text, from, to, where) => {
  const parts = text.split(from);
  if (parts.length < 2) fail(`"${from}" not found in ${where}`);
  return { text: parts.join(to), count: parts.length - 1 };
};

const report = [`main.js: number of the ${language} pages`];
const output = new Map([
  [script, replaceAll(js, constant(current), constant(next), 'main.js').text],
]);

for (const page of PAGES.map((pair) => pair[language])) {
  let html = readFileSync(join(PUBLIC, page), 'utf8');
  let r = replaceAll(html, `https://wa.me/${current}?`, `https://wa.me/${next}?`, page);
  html = r.text;
  report.push(`${page}: ${r.count} wa.me link${r.count === 1 ? '' : 's'}`);
  if (page.endsWith('index.html')) {
    r = replaceAll(html, `"telephone": "+${current}"`, `"telephone": "+${next}"`, `${page} (JSON-LD)`);
    r = replaceAll(r.text, `WhatsApp ${formatPhone(current)}<`, `WhatsApp ${formatPhone(next)}<`, `${page} (footer)`);
    html = r.text;
    report.push(`${page}: JSON-LD telephone and footer "WhatsApp ${formatPhone(next)}"`);
  }
  output.set(join(PUBLIC, page), html);
}

for (const [file, text] of output) writeFileSync(file, text);

console.log(`WhatsApp: ${current} -> ${next}`);
for (const line of report) console.log(`  - ${line}`);

// main.js changed: refresh the ?v=<hash> so the long cache never serves the old number.
execFileSync(process.execPath, ['stamp.mjs'], { cwd: tools, stdio: 'inherit' });
console.log('Done. Deploy with: npm run deploy (from the project root).');
