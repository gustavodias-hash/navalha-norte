# Navalha Norte

Landing page for a fictional barbershop in Rio Verde, Brazil, made for people booking a haircut from their phones.

**English** · [Português](README.pt-BR.md)

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26.svg?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6.svg?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E.svg?logo=javascript&logoColor=black)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020.svg?logo=cloudflareworkers&logoColor=white)

**Live demo:** https://navalha-norte.gustavoabreudias86.workers.dev

![Navalha Norte hero on desktop](docs/screenshots/hero-desktop-dark.webp)

> **Fictional portfolio project.** The business, address, phone number, prices and testimonials are all made up. The WhatsApp number is a placeholder (`5500000000000`).

## Overview

The page targets men aged 18 to 45 browsing on their phones, and it has a single conversion goal: **book through WhatsApp**. Visitors see the prices and whether the shop is open now, then tap a service to open WhatsApp with the message already written. The site copy is in Brazilian Portuguese.

## Features

- Sticky header that shrinks on scroll, with an accessible compact menu on mobile (Esc closes it and returns focus to the toggle).
- Price list styled as an old-fashioned barbershop menu board: dotted leaders, durations, and a WhatsApp link with a prefilled message for each service.
- 8-photo gallery with an accessible `<dialog>` lightbox (arrow keys, Esc, focus restored) using View Transitions.
- Testimonials labeled "Exemplo" (sample), in a scroll-snap carousel with buttons and keyboard support, no autoplay.
- Opening hours with a live **Open/Closed now** badge computed in the `America/Sao_Paulo` time zone. Without JS, only the table shows.
- Map facade: the Google Maps iframe loads only on click, and no third-party requests happen before that.
- Closing call to action before the footer ("Cadeira livre esta semana?"), with the open/closed status.
- Floating WhatsApp button that appears after the hero and steps aside over the price board and the hours.
- Every WhatsApp link works without JS.
- SEO: title, description, canonical, Open Graph (1200×630), Twitter Card, `HairSalon` JSON-LD, `robots.txt` and `sitemap.xml`.
- `_headers` with long-lived caching for versioned assets, no-cache HTML and security headers. Custom 404 page.
- No analytics, cookies or trackers.

### Motion

Everything animates only `transform` and `opacity`, and respects `prefers-reduced-motion`:

- CSS hero entrance of at most 700 ms that does not delay LCP. A slow photo zoom runs on large screens only.
- Slowly turning barber-pole stripes for the first 5 s only; after that, only while the pointer is over the pole or the photo (WCAG 2.2.2).
- Scroll reveals with `animation-timeline: view()` inside `@supports`, with an IntersectionObserver fallback.
- Services: items lift on hover/focus, the dotted leader "lights up", and items respond to `:active`.
- Gallery zoom on hover; View Transitions in the lightbox.
- The "Aberto agora" (open now) dot pulses twice (under 5 s) when it scrolls into view, then stops; the floating button pulses twice when it appears.
- Micro-interactions on all buttons. No custom cursor, scroll-jacking or JS smooth scrolling.

## Screenshots

| Mobile (390 px) | | Desktop (1440 px) |
|---|---|---|
| <img src="docs/screenshots/hero-mobile-dark.webp" width="240" alt="Mobile hero"> | <img src="docs/screenshots/services-mobile-dark.webp" width="240" alt="Mobile price list"> | <img src="docs/screenshots/gallery-desktop-dark.webp" width="420" alt="Desktop gallery"> |

## Tech stack

Plain HTML, CSS and JavaScript, with no framework, CDN or required build step. There is one stylesheet (`public/css/style.css`) and one JS module (`public/js/main.js`, about 7.5 KB minified). The site is hosted on Cloudflare Workers Static Assets.

## Technical decisions

- **Visual direction pinned by the brief.** The Impeccable flow ran without interviews (`PRODUCT.md` and the surface brief in `.impeccable/` were written from the brief), followed by `animate`, `audit`, `critique` and `polish`. The audit scored 19/20. The final critique ran with two isolated sub-agents (design review and in-browser detector), scored 24/32 and raised 1 P1 and 9 P2 findings, all fixed: prices in the hero, a status that respects the last booking slot, a floating button that no longer covers content, a two-group price board, a gallery without foreign signage, an announced and swipeable lightbox, and a closing call before the footer.
- **Pexels photos** (Pexels license), downloaded and served locally, never hotlinked, as AVIF, WebP and JPG in 3 widths each.
- **A gallery that fits the shop:** no foreign signage or legible brands, plus a light warm, low-key grade on the photos that clashed. A changed photo gets a new file name, because images are cached as `immutable`.
- **Fonts:** Big Shoulders Display (headings, with a barbershop-sign feel) and Schibsted Grotesk (body), both OFL, self-hosted as Latin-subset woff2. Only the heading font is preloaded.
- **Prices** are made up but plausible for inland Goiás (R$ 15 to R$ 65).
- **Wrangler as a devDependency**, so the project pins its version.
- **Caching:** CSS and JS carry `?v=<hash>` (via `tools/stamp.mjs`), so they can be cached for a year as `immutable`. The HTML is served with `max-age=0`.
- **No-JS states in `<noscript>`.** The default CSS describes the page with JS, and the no-JS fallback (menu as a scrollable row, floating button visible) lives in a `<noscript><style>`. This removed a 0.21 CLS caused by the menu changing state on first paint.
- **Unminified CSS.** It is about 31 KB minified and Cloudflare's Brotli compresses it well; keeping the file readable was worth more than a few KB.
- **`HairSalon` JSON-LD** mirrors the page: address, hours, price range and the 7 services.
- **Motion capture.** Impeccable's `motion-capture` never reached a resting state because of the continuous pole animation and the scroll-linked animations. Motion was checked with Chrome DevTools traces and reduced-motion tests instead.

## Quality

Lighthouse on the live site (mobile), median of three `npx lighthouse` runs with the default mobile profile, measured on 2026-12-20:

| Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **99** | **100** | **100** | **100** | 1.6 s | 0 | 100 ms |

Runs: 100/100/100/100 · 99/100/100/100 · 99/100/100/100. The latest report is in [`docs/lighthouse/`](docs/lighthouse/) (HTML and JSON).

## Getting started

```bash
npm install          # installs Wrangler (devDependency)
npm run dev          # wrangler dev → http://localhost:8787
```

Any static server works too: `npx serve public` or `python -m http.server -d public`.

Optional tools (in `tools/`, using `sharp`):

```bash
cd tools && npm install
npm run images   # rebuild AVIF/WebP/JPG from tools/raw/
npm run icons    # og.jpg, apple-touch-icon and manifest icons
npm run stamp    # refresh the ?v=<hash> on CSS/JS in the HTML
npm run phone -- 55DDNUMBER   # change the WhatsApp number (see below)
```

## Deployment

```bash
npx wrangler login     # once
cd tools && npm run stamp && cd ..
npm run deploy         # wrangler deploy
```

`wrangler.jsonc` publishes the `public/` folder with `not_found_handling: "404-page"`.

### Changing the WhatsApp number

```bash
npm run phone -- 5564999990000   # 55 + area code + number
npm run deploy
```

`tools/set-phone.mjs` updates the number everywhere at once: the `wa.me` links in `index.html` and `404.html` (the no-JS fallback), the footer text formatted as `(DD) 00000-0000`, the JSON-LD `telephone`, and the `WHATSAPP` constant in `main.js`. If any of those spots is missing, no file is changed. It then runs `stamp`, so caches never serve the JS with the old number.

## Project structure

```
.
├── public/                 # everything that gets deployed
│   ├── index.html
│   ├── 404.html
│   ├── css/style.css
│   ├── js/main.js
│   ├── fonts/              # Latin-subset woff2
│   ├── img/                # photos in AVIF/WebP/JPG, 3 widths each
│   ├── _headers            # caching and security headers
│   ├── favicon.svg, apple-touch-icon.png, icon-*.png, og.jpg
│   ├── site.webmanifest, robots.txt, sitemap.xml
├── tools/                  # dev scripts (sharp) and image layouts (og.html, social-preview.html)
├── docs/
│   ├── screenshots/        # README screenshots
│   ├── lighthouse/         # latest Lighthouse report (HTML and JSON)
│   └── social-preview.png  # GitHub social preview
├── .impeccable/            # design surface brief
├── CLAUDE.md               # guide for coding agents: commands, rules, conventions
├── PRODUCT.md              # product and design context
├── wrangler.jsonc
└── LICENSE
```

## How it was built

I wrote the brief: scope, visual direction, motion and performance rules, and the definition of done. Design work used the Impeccable skill. The code was written with AI coding agents, mainly Claude Code, and I reviewed each change.

## Credits

Photos (all from [Pexels](https://www.pexels.com), [Pexels license](https://www.pexels.com/license/)):

| File | Photo | Author |
|---|---|---|
| `hero-navalha` | [Barber shaving a mans beard](https://www.pexels.com/photo/2521978/) | Th2city Santana |
| `maquina-degrade` | [Person Using Hair Razor on Man's Hair](https://www.pexels.com/photo/3356174/) | Engin Akyurt |
| `cadeira-bancada` | [A Black Leather Barber Chair](https://www.pexels.com/photo/7697709/) | RDNE Stock project |
| `navalha-antiga` | [Brown and Silver Steel Tool](https://www.pexels.com/photo/3654937/) | Gonzalo Guzman |
| `barba-navalha` | [Photo 19287846](https://www.pexels.com/photo/19287846/) | Cláudio Emanuel |
| `tesoura-pente` | [Barber Cutting Hair](https://www.pexels.com/photo/5584458/) | Renan Rezende |
| `navalha-tesoura` | [Barber Tools on a Black Cloth](https://www.pexels.com/photo/7697490/) | RDNE Stock project |
| `tesoura-volume` | [Photo 7697280](https://www.pexels.com/photo/7697280/) | RDNE Stock project |
| `cadeiras-couro` | [Brown and Black Leather Padded Chair](https://www.pexels.com/photo/3992850/) | cottonbro studio |

Fonts: [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) and [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), both under the [SIL Open Font License 1.1](https://openfontlicense.org).

## License

MIT © 2026 [Gustavo Abreu Dias](https://github.com/gustavodias-hash)

The photos follow the Pexels license and the fonts the OFL.
