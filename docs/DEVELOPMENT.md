# Development

## Run the site

You need Git and Node.js 22.19 or later.

```bash
git clone https://github.com/gustavodias-hash/navalha-norte.git
cd navalha-norte
npm install
npm run dev
```

Wrangler serves `public/` at `http://localhost:8787` with the same headers as in production. Any static server also shows the page, but without the headers.

The HTML already has all the content and the links. The script adds the opening status, the gallery viewer, the carousel buttons and the map. The site also has structured data, a preview image for shared links and a 404 page for each language.

## Project structure

```text
public/          everything that is published
  index.html     the page in Portuguese
  404.html       the page for an address that does not exist
  en/            the same two pages in English, and their manifest
  css/style.css  the only stylesheet, with the tokens in :root
  js/main.js     the only script, with its texts in both languages
  img/           photos in AVIF, WebP and JPG, in three widths
  fonts/         Latin subset of the two fonts
  _headers       security and cache headers
tests/           smoke tests that open both pages in a browser
tools/           scripts for development and the layouts of the preview images
docs/            this file, credits, screenshots and social preview
PRODUCT.md       product and design context
.impeccable/     design brief of the page
wrangler.jsonc   name of the Worker and folder to publish
```

## Tools

The tools have their own dependencies, and the site does not need them. Run `npm install` in `tools/` once.

| Command | Folder | What it does |
|---|---|---|
| `npm run check` | `tools/` | Checks the security headers, looks for inline code, compares the hash of the `<noscript>` style with the policy and compares the two languages |
| `npm test` | root | Opens both pages in a headless browser and checks the layout, the console, the photos and the language link |
| `npm run stamp` | `tools/` | Updates the `?v=<hash>` of the stylesheet and of the script |
| `npm run images` | `tools/` | Rebuilds `public/img/` from `tools/raw/`, which is not in the repository |
| `npm run icons` | `tools/` | Rebuilds `og.jpg`, `og-en.jpg` and the icons |
| `npm run phone -- 5564999990000` | root | Changes the WhatsApp number of one language on all its pages |

Before the first `npm test`, run `npx playwright install --only-shell chromium` once. The tests start their own server at port 8788. To test a published site instead, put its address in the `SITE_URL` environment variable.

On each push, CI runs `check`, opens both pages in a browser with `npm test` and audits the dependencies. If a test fails, the report is kept as an artifact of the run. The rest is checked by hand in the browser: at 390 px and 1440 px, with a clean console, with reduced motion and with JavaScript disabled, in both languages.

### After changing a file

- **Page:** make the same change in the other language and run `npm run check`.
- **Stylesheet or script:** run `npm run stamp`. They stay in the cache for a year, so the hash must change.
- **Photo:** give it a new name and update the references. The photos also stay in the cache for a year, and with a new name or hash a new version never meets an old file.
- **Style of the `<noscript>` block:** run `npm run check`, which prints the new hash, and put it in `style-src`, in `public/_headers`.

### Without JavaScript

The stylesheet describes the page with JavaScript, and a `<noscript>` block adapts it for the browsers without it. With the opposite order, the menu changed on the first paint and moved the page (a layout shift of 0.21).

### WhatsApp number

Each language has its own number. `npm run phone` takes 55, the area code and the number for the Portuguese pages, or 1, the area code and the number for the English ones. It changes the links, the number in the footer, the structured data and the number in the script, and then runs `stamp`. If one of these places is missing, no file is changed.

## Languages

The Portuguese page is at `/` and the English one at `/en/`. Both are complete HTML files, so there is no build step and each version works without JavaScript.

- The button in the header is a link to the other page. The script only adds the section on screen to it: each section has the id it uses in the other language in `data-alt-id`.
- Nothing is saved, and nobody is redirected because of the language of the browser. The `hreflang` links tell search engines about both versions, with English as the default.
- `main.js` chooses its texts by the `lang` of the page. A new text goes into both lists of `TEXTS`.
- `tools/check-languages.mjs` runs in CI. It fails when the two pages have different elements, photos or durations, when a price is not the same on the board and in the structured data, when a page uses the currency of the other one, when a link points to an id that does not exist, or when a word with a Portuguese accent is left in the English page. The names that keep their accents are in `NAMES`.
- The English is written for the reader, not translated word by word. The English page shows the shop in Austin, Texas, with prices in US dollars, Central Time and hours with am and pm. The Portuguese one shows it in Rio Verde, Brazil, with prices in reais. The number, the time zone and the map of each one are in `TEXTS`, in `main.js`.

## Deployment

```bash
npx wrangler login   # once
npm run deploy
```

After a deployment that changes the page, run [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fnavalha-norte.gustavoabreudias86.workers.dev%2F&form_factor=mobile) three times on the page of each language and write the medians and the date in "PageSpeed Insights", in both READMEs. The goal is at least 90 in the four categories.

## Design

The brief is in `PRODUCT.md` and `.impeccable/surfaces/public-index-html.md`: scope, visual direction, motion and performance rules, and the definition of done. These choices came from it:

- **Look:** the painted sign, the price board and the mirror of a classic barbershop, with the stripes of the pole as the recurring motif.
- **Fonts:** Big Shoulders Display for the headings, because it recalls a shop sign, and Schibsted Grotesk for the text. Only the first one is preloaded.
- **Photos:** all from the same session, in one barbershop and with the same barber, so the page looks like a real place. No readable brands, and a light adjustment to warm and dark tones.
- **Price board:** in the style of an old barbershop menu, with a booking link for each service.
- **Prices:** invented, but plausible for each city: from R$ 15 to R$ 65 in Rio Verde and from $12 to $55 in Austin.

### Motion

- Only `transform` and `opacity` are animated, and nothing decorative moves for more than 5 seconds by itself (WCAG 2.2.2).
- The entrance of the page takes up to 0.7 s and does not delay the main image.
- The reveal on scroll uses `animation-timeline: view()`, with an IntersectionObserver where it is not supported.
- With reduced motion, the page appears complete and still.
- There is no custom cursor, no change to the way the page scrolls and no autoplay.
