// Changes the WhatsApp number everywhere on the site, at once.
// Usage (from the project root or tools/):  npm run phone -- 5564999990000
//   format: 55 + area code (2 digits) + number (8 or 9 digits); spaces, +, () and - are ignored.
// Updates, in both languages: the wa.me links, the number in the footer and the JSON-LD "telephone";
// and the WHATSAPP constant in main.js. Then runs stamp (the JS hash changes).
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
if (!/^55\d{10,11}$/.test(next)) {
  fail('pass 55 + area code + number, for example: npm run phone -- 5564999990000');
}

const js = readFileSync(script, 'utf8');
const current = js.match(/const WHATSAPP = '(\d+)';/)?.[1];
if (!current) fail('WHATSAPP constant not found in public/js/main.js');
if (current === next) {
  console.log(`Nothing to do: the number is already ${next}.`);
  process.exit(0);
}

// (DD) 00000-0000 for mobile (9 digits) or (DD) 0000-0000 for landline (8 digits); +55 DD ... in English
const formatPhone = (n, language) => {
  const areaCode = n.slice(2, 4);
  const rest = n.slice(4);
  const cut = rest.length - 4;
  const local = `${rest.slice(0, cut)}-${rest.slice(cut)}`;
  return language === 'pt' ? `(${areaCode}) ${local}` : `+55 ${areaCode} ${local}`;
};

// Every replacement must happen at least once; if anything is missing, no file is written.
const replaceAll = (text, from, to, where) => {
  const parts = text.split(from);
  if (parts.length < 2) fail(`"${from}" not found in ${where}`);
  return { text: parts.join(to), count: parts.length - 1 };
};

const report = ['main.js: WHATSAPP constant'];
const output = new Map([
  [script, replaceAll(js, `const WHATSAPP = '${current}';`, `const WHATSAPP = '${next}';`, 'main.js').text],
]);

for (const [language, page] of PAGES.flatMap((pair) => Object.entries(pair))) {
  let html = readFileSync(join(PUBLIC, page), 'utf8');
  let r = replaceAll(html, `https://wa.me/${current}?`, `https://wa.me/${next}?`, page);
  html = r.text;
  report.push(`${page}: ${r.count} wa.me link${r.count === 1 ? '' : 's'}`);
  if (page.endsWith('index.html')) {
    r = replaceAll(html, `"telephone": "+${current}"`, `"telephone": "+${next}"`, `${page} (JSON-LD)`);
    r = replaceAll(r.text, `WhatsApp ${formatPhone(current, language)}<`, `WhatsApp ${formatPhone(next, language)}<`, `${page} (footer)`);
    html = r.text;
    report.push(`${page}: JSON-LD telephone and footer "WhatsApp ${formatPhone(next, language)}"`);
  }
  output.set(join(PUBLIC, page), html);
}

for (const [file, text] of output) writeFileSync(file, text);

console.log(`WhatsApp: ${current} -> ${next}`);
for (const line of report) console.log(`  - ${line}`);

// main.js changed: refresh the ?v=<hash> so the long cache never serves the old number.
execFileSync(process.execPath, ['stamp.mjs'], { cwd: tools, stdio: 'inherit' });
console.log('Done. Deploy with: npm run deploy (from the project root).');
