// Changes the WhatsApp number everywhere on the site, at once.
// Usage (from the project root or tools/):  npm run phone -- 5564999990000
//   format: 55 + area code (2 digits) + number (8 or 9 digits); spaces, +, () and - are ignored.
// Updates: the wa.me links in index.html and 404.html, the visible footer text "(DD) 00000-0000",
// the JSON-LD "telephone" and the WHATSAPP constant in main.js. Then runs stamp (the JS hash changes).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const tools = dirname(fileURLToPath(import.meta.url));
const pub = join(tools, '..', 'public');
const files = {
  js: join(pub, 'js', 'main.js'),
  index: join(pub, 'index.html'),
  notFound: join(pub, '404.html'),
};

const fail = (msg) => {
  console.error(`Error: ${msg}`);
  process.exit(1);
};

const next = (process.argv[2] ?? '').replace(/[\s+()\-.]/g, '');
if (!/^55\d{10,11}$/.test(next)) {
  fail('pass 55 + area code + number, for example: npm run phone -- 5564999990000');
}

const js = readFileSync(files.js, 'utf8');
const current = js.match(/const WHATSAPP = '(\d+)';/)?.[1];
if (!current) fail('WHATSAPP constant not found in public/js/main.js');
if (current === next) {
  console.log(`Nothing to do: the number is already ${next}.`);
  process.exit(0);
}

// (DD) 00000-0000 for mobile (9 digits) or (DD) 0000-0000 for landline (8 digits)
const formatPhone = (n) => {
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

const report = [];
const output = {};

{
  const r = replaceAll(js, `const WHATSAPP = '${current}';`, `const WHATSAPP = '${next}';`, 'main.js');
  output.js = r.text;
  report.push('main.js: WHATSAPP constant');
}

{
  let html = readFileSync(files.index, 'utf8');
  let r = replaceAll(html, `https://wa.me/${current}?`, `https://wa.me/${next}?`, 'index.html');
  html = r.text;
  report.push(`index.html: ${r.count} wa.me links`);
  r = replaceAll(html, `"telephone": "+${current}"`, `"telephone": "+${next}"`, 'index.html (JSON-LD)');
  html = r.text;
  report.push('index.html: JSON-LD telephone');
  r = replaceAll(html, `WhatsApp ${formatPhone(current)}<`, `WhatsApp ${formatPhone(next)}<`, 'index.html (footer)');
  html = r.text;
  report.push(`index.html: footer "WhatsApp ${formatPhone(next)}"`);
  output.index = html;
}

{
  const r = replaceAll(readFileSync(files.notFound, 'utf8'), `https://wa.me/${current}?`, `https://wa.me/${next}?`, '404.html');
  output.notFound = r.text;
  report.push(`404.html: ${r.count} wa.me link${r.count === 1 ? '' : 's'}`);
}

for (const [key, text] of Object.entries(output)) writeFileSync(files[key], text);

console.log(`WhatsApp: ${current} -> ${next}`);
for (const line of report) console.log(`  - ${line}`);

// main.js changed: refresh the ?v=<hash> so the long cache never serves the old number.
execFileSync(process.execPath, ['stamp.mjs'], { cwd: tools, stdio: 'inherit' });
console.log('Done. Deploy with: npm run deploy (from the project root).');
