// Checks the security headers in public/_headers against the HTML files in public/.
// Fails if a header is missing or weakened, if a page has inline executable script or inline
// style attributes, or if a <style> block does not match its hash in the CSP.
// Usage: node tools/check-headers.mjs (from any folder; no dependencies)
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
// Browsers hash the text after turning CRLF into LF
const read = (file) => readFileSync(join(pub, file), 'utf8').replace(/\r\n?/g, '\n');
const errors = [];

/* ---------- _headers: { "/path": Map(header -> value) } ---------- */
const rules = new Map();
let current = null;
for (const line of read('_headers').split('\n')) {
  if (!line.trim() || line.trim().startsWith('#')) continue;
  if (!/^\s/.test(line)) {
    current = rules.get(line.trim()) ?? new Map();
    rules.set(line.trim(), current);
    continue;
  }
  const [, name, value] = line.match(/^\s+(!?\s*[\w-]+)(?::\s*(.*))?$/) ?? [];
  if (!name || !current) {
    errors.push(`_headers: cannot read the line "${line.trim()}"`);
    continue;
  }
  current.set(name.toLowerCase(), (value ?? '').trim());
}

/* ---------- Required headers, for every path ---------- */
const REQUIRED = {
  'content-security-policy': /\S/,
  'strict-transport-security': /^max-age=31536000; includeSubDomains$/,
  'x-content-type-options': /^nosniff$/,
  'referrer-policy': /^strict-origin-when-cross-origin$/,
  'permissions-policy': /\S/,
  'cross-origin-opener-policy': /^same-origin$/,
};
const all = rules.get('/*') ?? new Map();
for (const [name, expected] of Object.entries(REQUIRED)) {
  if (!all.has(name)) errors.push(`_headers: ${name} is missing from /*`);
  else if (!expected.test(all.get(name))) errors.push(`_headers: unexpected ${name}: "${all.get(name)}"`);
  for (const [path, headers] of rules) {
    if (path !== '/*' && [...headers.keys()].some((key) => key.replace(/^!\s*/, '') === name)) {
      errors.push(`_headers: ${path} must not change ${name}`);
    }
  }
}

/* ---------- Content-Security-Policy ---------- */
const csp = new Map(
  (all.get('content-security-policy') ?? '').split(';').map((part) => part.trim().split(/\s+/))
    .filter(([name]) => name).map(([name, ...sources]) => [name, sources]),
);
const CSP_REQUIRED = {
  'default-src': "'self'",
  'script-src': "'self'",
  'object-src': "'none'",
  'base-uri': "'none'",
  'form-action': "'none'",
  'frame-ancestors': "'self'",
};
for (const [name, value] of Object.entries(CSP_REQUIRED)) {
  if (csp.get(name)?.join(' ') !== value) errors.push(`CSP: ${name} must be exactly ${value}`);
}
for (const [name, sources] of csp) {
  if (sources.some((source) => /^'unsafe-|^\*$/.test(source))) errors.push(`CSP: ${name} is too open`);
}

/* ---------- HTML: inline script, inline styles and <style> hashes ---------- */
// Only these types are plain data; anything else inline (including import maps) is covered by script-src
const DATA_TYPES = new Set(['application/ld+json', 'application/json']);
const attribute = (attrs, name) => {
  const match = attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match ? match[1] ?? match[2] ?? match[3] : null;
};
const allowed = new Set((csp.get('style-src') ?? []).filter((source) => /^'sha/.test(source)));
const used = new Set();
const pages = readdirSync(pub, { recursive: true }).map(String).filter((file) => file.endsWith('.html'));
if (!pages.length) errors.push('no HTML files found in public/');

for (const page of pages) {
  // Comments are checked too: browsers also end them at <!--> and --!>, so skipping them could hide live code
  const html = read(page);

  for (const [, attrs] of html.matchAll(/<script\b([^>]*)>/gi)) {
    const type = (attribute(attrs, 'type') ?? '').trim().toLowerCase();
    if (attribute(attrs, 'src') === null && !DATA_TYPES.has(type)) {
      errors.push(`${page}: inline executable script (<script${attrs}>)`);
    }
  }

  for (const [, css] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) {
    const hash = `'sha256-${createHash('sha256').update(css).digest('base64')}'`;
    used.add(hash);
    if (!allowed.has(hash)) errors.push(`${page}: <style> does not match the CSP; style-src needs ${hash}`);
  }

  const markup = html.replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2\s*>/gi, '$1');
  for (const [tag] of markup.matchAll(/<[a-z](?:[^>"']|"[^"]*"|'[^']*')*>/gi)) {
    const names = tag.replace(/"[^"]*"|'[^']*'/g, '""');
    if (/\son[a-z]+\s*=/i.test(names)) errors.push(`${page}: inline event handler in ${tag}`);
    if (/\sstyle\s*=/i.test(names)) errors.push(`${page}: style attribute, blocked by the CSP, in ${tag}`);
    if (/=\s*["']?\s*javascript:/i.test(tag)) errors.push(`${page}: javascript: URL in ${tag}`);
  }
}
for (const hash of allowed) {
  if (!used.has(hash)) errors.push(`CSP: style-src has a hash that no page uses: ${hash}`);
}

if (errors.length) {
  for (const error of errors) console.error(`Error: ${error}`);
  process.exit(1);
}
console.log(`Headers OK: ${Object.keys(REQUIRED).length} required headers, ${pages.length} pages, ${used.size} inline <style> hash.`);
