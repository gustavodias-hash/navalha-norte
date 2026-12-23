# Navalha Norte

A landing page for a fictional barbershop, made for people booking a haircut on their phones.

**English** · [Português](README.pt-BR.md)

[![CI](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**[Open the live site](https://navalha-norte.gustavoabreudias86.workers.dev/en/)**

![Top of the page on a computer, with the headline, three prices, the booking button and the opening status](docs/screenshots/hero-desktop-dark.webp)

> The barbershop, its address, prices and testimonials are fictional.

The page has a single goal, a booking through WhatsApp. Visitors see the prices and whether the shop is open now, then tap a service and WhatsApp opens with the message already written. It loads fast on a phone, works without JavaScript and contacts no other company until someone opens the map, which comes from Google Maps. The site is in English and Brazilian Portuguese.

**Stack:** HTML, CSS, JavaScript and Cloudflare Workers (static files).

## Try it

Open the [live site](https://navalha-norte.gustavoabreudias86.workers.dev/en/), on a phone if you can, and:

- tap a price, and WhatsApp opens with that service in the message (the number is a placeholder, so nobody receives it);
- open a photo and move with a swipe or with the arrow keys;
- switch to Portuguese with the button at the top, and the page opens in the same section;
- turn JavaScript off and reload: the menu, the prices, the hours and the booking links still work.

## Features

- Price board in the style of an old barbershop menu, with a booking link for each service
- Opening status in the time zone of the shop, which also knows when the last booking of the day has passed
- Photo gallery that works by touch, keyboard and screen reader
- Testimonials in a carousel that never moves by itself
- Map that loads only after a click
- English and Portuguese versions, each with its own address, city and currency, and a button at the top to switch
- Animations that respect the reduced motion setting of the device
- Structured data, a preview image for shared links and a custom 404 page

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/services-desktop-dark.webp" alt="Price board on a computer"><br><sub>Price board</sub></td>
    <td width="50%"><img src="docs/screenshots/gallery-desktop-dark.webp" alt="Photo gallery on a computer"><br><sub>Gallery</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="docs/screenshots/hero-mobile-dark.webp" width="190" alt="Top of the page on a phone"><br><sub>Top of the page on a phone</sub></td>
    <td width="50%" align="center"><img src="docs/screenshots/services-mobile-dark.webp" width="190" alt="Price board on a phone"><br><sub>Price board on a phone</sub></td>
  </tr>
</table>

## How it works

Everything published is in `public/`: a page for each language, one stylesheet and one script, with no build step. Cloudflare serves these files directly and adds the security and cache headers written in `public/_headers`. The HTML already has all the content and the links, and the script adds the opening status, the gallery viewer, the carousel buttons and the map.

## Technical decisions

- **No framework.** A single page with little state does not need one. The script has 16 KB before compression.
- **One page per language.** Each version has its own address, so it works without JavaScript, search engines find both, and the site does not have to store the choice in the browser. The English text was written for the page, not translated word by word. Each page also has its own city, prices, currency and time zone. Both files are edited by hand, and CI fails when an element or a duration is in only one of them, or when a page shows the currency of the other.
- **Fallback written for the rare case.** The stylesheet describes the page with JavaScript, and a `<noscript>` block adapts it for the browsers without it. With the opposite order, the menu changed on the first paint and moved the page (a layout shift of 0.21).
- **Files that can stay in the cache for a year.** The address of the stylesheet and of the script carries a hash of the content, and a changed photo gets a new name, so a new version never meets an old file.
- **Strict Content Security Policy.** It allows no inline script or style, except for the `<noscript>` block, which is accepted by its hash. CI fails when the hash and the page do not match.

## Quality

PageSpeed Insights on the live site, in the mobile test, median of three runs of each page on 2026-12-23:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| English | **100** | **100** | **100** | **100** | 1.3 s | 0.008 | 0 ms |
| Portuguese | **100** | **100** | **100** | **100** | 0.9 s | 0 | 0 ms |

You can [run the test again](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fnavalha-norte.gustavoabreudias86.workers.dev%2Fen%2F&form_factor=mobile). On each push, CI checks the security headers, looks for inline code, compares the two languages, opens both pages in a browser and audits the dependencies. The site has no analytics and no cookies.

## Development

With Node.js 22.19 or later:

```bash
git clone https://github.com/gustavodias-hash/navalha-norte.git
cd navalha-norte
npm install
npm run dev
```

The site opens at `http://localhost:8787`. The English page is at `/en/`. The tools for images, cache and WhatsApp number, the structure and the deployment are in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## How it was built

I wrote the brief: scope, visual direction, motion and performance rules, and the definition of done. Design work used the Impeccable skill. The code was written with AI coding agents, mainly Claude Code, and I reviewed each change.

## Credits

The photos are by [RDNE Stock project](https://www.pexels.com/@rdne/), from [Pexels](https://www.pexels.com), all from the same session, and [docs/CREDITS.md](docs/CREDITS.md) links to each one. The fonts are [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) and [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), under the SIL Open Font License 1.1.

## License

MIT © 2026 [Gustavo Abreu Dias](https://github.com/gustavodias-hash). The photos and the fonts keep their own licenses.
