# Navalha Norte

A landing page for a fictional barbershop, made for people booking a haircut on their phones. **[Open the live site](https://navalha-norte.gustavoabreudias86.workers.dev/en/)**, on a phone if you can.

**English** · [Português](README.pt-BR.md)

[![CI](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![Top of the page on a computer, with the headline, three prices, the booking button and the opening status](docs/screenshots/hero-desktop-dark.webp)

> The barbershop, its address, prices and testimonials are fictional.

The page has one goal, a booking through WhatsApp. Some things to try:

- Tap a price: WhatsApp opens with that service in the message. The number is a placeholder, so nobody receives it.
- See whether the shop is open now, in its own time zone, or past the last booking of the day.
- Open a photo and move by swipe, by arrow keys or with a screen reader.
- Switch language at the top: the other page opens in the same section, with its own city and currency.
- Open the map, from Google Maps. Until that click, the page contacts no other company.
- Turn JavaScript off and reload: the menu, the prices, the hours and the booking links still work.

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

## Why it is built this way

Plain HTML, CSS and JavaScript in `public/`, served by Cloudflare Workers as static files, with no build step.

- **No framework.** A page with this little state does not need one. The only script has 16 KB before compression.
- **One page per language.** Each version has its own address, so it works without JavaScript and search engines find both. Both files are edited by hand, and CI fails when an element is in only one of them.
- **Strict Content Security Policy.** It allows no inline script or style, except for the `<noscript>` block, accepted by its hash. CI fails when the hash and the page do not match.

## PageSpeed Insights

Mobile test on the live site, median of three runs of each page on 2026-12-23:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| English | **100** | **100** | **100** | **100** | 1.3 s | 0.008 | 0 ms |
| Portuguese | **100** | **100** | **100** | **100** | 0.9 s | 0 | 0 ms |

You can [run the test again](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fnavalha-norte.gustavoabreudias86.workers.dev%2Fen%2F&form_factor=mobile). The site has no analytics and no cookies.

## Run it

With Node.js 22.19 or later:

```bash
git clone https://github.com/gustavodias-hash/navalha-norte.git
cd navalha-norte
npm install
npm run dev
```

The site opens at `http://localhost:8787`, with the English page at `/en/`. Tools, tests and design choices: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Credits and license

I defined the product and its rules, tested each version and decided what shipped. The code was written with AI coding agents, mainly Claude Code. Design work used the Impeccable skill.

The photos are by [RDNE Stock project](https://www.pexels.com/@rdne/), from Pexels. They and the fonts keep their own licenses, listed in [docs/CREDITS.md](docs/CREDITS.md). The code is MIT © 2026 [Gustavo Abreu Dias](https://github.com/gustavodias-hash).
