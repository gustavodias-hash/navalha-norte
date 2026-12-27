# Navalha Norte

Landing page for a **fictional** barbershop: in Rio Verde, Brazil, on the Portuguese page and in Austin, Texas, on the English one. Portfolio project by Gustavo Abreu Dias.
Plain HTML, CSS and JavaScript in `public/`, no framework and no build step, deployed to Cloudflare Workers Static Assets.

- Live site: https://navalha-norte.gustavoabreudias86.workers.dev
- Product and design context: `PRODUCT.md` and `.impeccable/surfaces/public-index-html.md`

## Commands

From the project root:

```bash
npm install                      # Wrangler and Playwright
npx playwright install --only-shell chromium   # the headless browser of the tests, once
npm run dev                      # wrangler dev → http://localhost:8787
npm test                         # smoke tests in a headless browser, on wrangler dev at port 8788 (also run in CI)
npm run deploy                   # wrangler deploy (publishes public/)
npm run phone -- 55DDNUMBER      # change the WhatsApp number everywhere, then stamp
```

From `tools/` (run `npm install` there once; it uses `sharp`):

```bash
npm run stamp    # refresh ?v=<hash> on CSS/JS in every page
npm run check    # security headers, inline code, the CSP <style> hash and the two languages (also runs in CI)
npm run images   # rebuild public/img/ from tools/raw/ (raw photos are not versioned)
npm run icons    # og.jpg, og-en.jpg, apple-touch-icon and manifest icons
```

The automated checks are `tools/check-headers.mjs`, `tools/check-languages.mjs` and `tests/site.spec.mjs`, which opens both pages in a browser. With `SITE_URL`, `npm test` runs against a published address and starts no local server. Check changes in the browser in both languages, at 360 px, 390 px and 1440 px, with a clean console, with reduced motion, and with JS disabled.

## Structure

```
public/            everything that gets deployed
  index.html       the page in Portuguese; 404.html is the not-found page
  en/              the same two pages in English, and their manifest
  css/style.css    single stylesheet, mobile-first, tokens in :root
  js/main.js       single module, progressive enhancement only; its texts are in TEXTS, in both languages
  img/, fonts/     photos (AVIF/WebP/JPG, 3 widths each) and woff2 fonts
  _headers         caching and security headers
tests/             smoke tests in a browser (Playwright), set up in playwright.config.mjs
tools/             dev scripts and the HTML layouts for og.jpg, og-en.jpg and the social preview
SECURITY.md        how to report a vulnerability
.github/           CI and Dependabot
docs/              DEVELOPMENT.md, CREDITS.md, screenshots/ and social-preview.png
wrangler.jsonc     Worker name and assets config
```

## Project rules

- **Both languages change together.** `public/index.html` and `public/en/index.html` have the same elements, photos and durations; `npm run check` compares them. Write the English for the reader, never word by word: US spelling, short sentences, am and pm. The city, the prices, the currency, the time zone, the phone number and the map belong to each language: reais in Portuguese, US dollars in English.
- **The language is in the address.** `/` is Portuguese and `/en/` is English. No redirect by browser language and no stored choice. The button in the header is a link that also works without JS, and every section has the id of the other language in `data-alt-id`.
- **Stamp after changing CSS or JS.** Run `npm run stamp` in `tools/` before deploying: `/css/*` and `/js/*` are cached as `immutable` for a year, so the `?v=<hash>` must change.
- **A changed image gets a new file name.** `/img/*` is `immutable` too and has no version query. Update every reference to it.
- **Decorative animation lasts 5 s at most** (WCAG 2.2.2). The pole spins for the first 5 s after load, then only on hover; the open-now dot pulses twice. Animate only `transform` and `opacity`, and respect `prefers-reduced-motion`.
- **No inline script, event handlers or `style` attributes:** the CSP in `public/_headers` blocks them. After editing the `<noscript><style>`, put the new hash in `style-src` (`npm run check` prints it).
- **No third-party requests before the click on the map.** No CDN, web fonts, analytics or cookies.
- **PageSpeed Insights mobile ≥ 90 in all four categories** on the live site. After a deploy that affects the page, run it three times and write the medians and the date in "PageSpeed Insights", in both READMEs.
- The page works without JS. WhatsApp links are real `href`s in the HTML; the JS only rebuilds them. Change the number only with `npm run phone`.
- Everything made up (business, prices, testimonials) stays labeled as sample or fictional.
- Text contrast meets WCAG AA; touch targets are at least 44 px.

## Conventions

Summary of the standard shared by all of the author's public repositories:

- **Language:** code, comments, internal messages, technical docs, commits, tags, releases and the GitHub About are in English. The interface is in Brazilian Portuguese and in US English, each with its own anchors (`#servicos` and `#services`). File names in `/img/` stay in Portuguese.
- **README:** `README.md` (English) and `README.pt-BR.md` (Portuguese) have the same content in the same order, with up to 400 words of text each, without counting tables, images and code. There is no fixed list of sections. Update both together. They present the project; the tools, the structure, the deployment and the design choices are in `docs/DEVELOPMENT.md`, and the author of each photo is in `docs/CREDITS.md`. Each measurement has its date.
- **Never rename** published resources (the Worker name `navalha-norte`), secrets, bindings or stored values.
- **Commits:** Conventional Commits, imperative mood, using the GitHub noreply email. One change per commit, made when it is ready and its test passes, with a title of up to 72 characters and a body, up to 3 lines, only when the reason is not obvious. Never rewrite pushed history or change a date. A push, a pull request, a release or a deploy needs the author's authorization.
- **Releases:** SemVer tags `vX.Y.Z`, titled `vX.Y.Z · <short summary>`, with notes in English of up to 80 words on what changed for the visitor.
- **Screenshots:** `docs/screenshots/<screen>-<device>-<theme>.webp` in English and the same name with `-pt` in Portuguese, each used by the README of that language, `mobile` at 390 px and `desktop` at 1440 px, up to about 150 KB each, without scrollbars.
- **Social preview:** `docs/social-preview.png` (1280×640), captured from `tools/social-preview.html`.
- **Credit:** the footer shows "Desenvolvido por Gustavo Abreu Dias" (linked to the GitHub profile) and "Código-fonte" (linked to the repository), "Built by" and "Source code" in English.
- **License:** MIT, Gustavo Abreu Dias.

### Shared standards

- The rules live outside this repository, in Portuguese. `../PADRAO-REPOSITORIOS.md` covers the repository itself. Before a change, read the matching file, and finish with its self-review:
  - `../DIRETRIZES-INTERFACE.md`: a screen, a style or an interface text.
  - `../DIRETRIZES-SEGURANCA.md`: code, configuration or infrastructure.
  - `../DIRETRIZES-BANCO-DADOS.md`: a schema, a migration or a query.
  - `../DIRETRIZES-ARQUITETURA.md`: a module, an API, an integration or error handling.
  - `../DIRETRIZES-TESTES.md`: any new behavior, any bug fix and the test suite.
  - `../DIRETRIZES-OPERACAO.md`: only if the next item says that operations are on.
- Interface: **Site + Mobile**, level **1**. Security: **Static site**, level **1**. Database: none. Architecture: **Site**, level **1**. Tests: **Static site**, level **1**. Operations: **off**.
- Open an `../INTERFACE-*.md`, `../SEGURANCA-*.md`, `../BANCO-*.md`, `../ARQUITETURA-*.md`, `../TESTES-*.md` or `../OPERACAO-*.md` file only when a routing table asks for it. They are a repertoire to decide from, not a checklist.
- The published look, structure and contracts of this project win. Any other exception goes in "Exceptions to the standard", with a reason, an owner and a review date.
