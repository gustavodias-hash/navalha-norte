# Product

<!-- impeccable:product-schema 1 -->

> Written without an interview, from the author's `BRIEF.md` (the brief asked for an autonomous run). Items marked *(inferred)* were deduced, not confirmed.

## Platform

web

## Stack

Plain HTML, CSS and JavaScript, with no framework, no animation library, no third-party CDN and no required build step. Development tools run through `npx` (image optimization, Lighthouse, local server). Hosting: Cloudflare Workers with Static Assets (`wrangler.jsonc`, name `navalha-norte`).

## Users

Men aged 18 to 45 in Rio Verde (GO) who want to book a quick haircut on their phone, often during a work break or at night, without calling and without waiting in line. They arrive from Google or a shared link *(inferred)*, compare price and opening hours, and decide in seconds.

Secondary audience: recruiters and freelance clients reviewing the author's portfolio (Gustavo Abreu Dias) *(inferred from the demo nature of the project)*. Many of them read English, so the whole page has an English version at `/en/`.

## Product Purpose

Portfolio demo landing page for a **fictional** barbershop, Navalha Norte. It shows services, prices, photos, opening hours and location, and leads to the conversion: a click on **"Agendar pelo WhatsApp"** (book through WhatsApp).

Success: visitors understand in seconds what it is, how much it costs and whether it is open now, and open WhatsApp with the message ready. As a portfolio piece, it also has to prove Lighthouse mobile ≥ 90 in all four categories.

## Positioning

A haircut at the booked time, no line: booking happens on WhatsApp, with the message already filled in with the chosen service. A classic barbershop with a contemporary finish, in the interior of Goiás.

## Operating Context

- Mostly used on a phone, on a mobile network, in any light (street, work, home at night) *(inferred)*.
- WhatsApp is the real booking channel; the page never books anything by itself.
- The number is an invalid placeholder on purpose (`5500000000000`), kept in a single constant in `main.js` and repeated in the JSON-LD.

## Capabilities and Constraints

- Sections, in this order: sticky header, hero, services with prices, gallery (6–8 photos with lightbox), testimonials (3–4), opening hours with an "Aberto agora / Fechado agora" (open/closed now) indicator, location with a map facade, footer and floating WhatsApp button. The header has a button that switches between Portuguese and English.
- Opening hours: Tue to Fri 9 am–8 pm, Sat 8 am–6 pm, closed on Sun and Mon (America/Sao_Paulo time zone).
- Fictional address: "Rua Exemplo, 100 – Centro, Rio Verde – GO". The map points to "Centro, Rio Verde - GO". The English page shows the same shop in Austin, Texas ("100 Example Street"), with US dollars, Central Time and its own placeholder number.
- WhatsApp links work without JS; the JS only personalizes them.
- One HTML file per language (`/` and `/en/`), with the same structure. The choice is in the address and nothing is stored.
- No analytics, cookies, trackers or third-party resources before the click on the map.
- Total JS under ~15 KB minified. Animations use only `transform`/`opacity`, cause no layout shift and respect `prefers-reduced-motion`.
- Forbidden: custom cursor, scroll-jacking, JS smooth scrolling, WebGL, flashy loops.

## Brand Commitments

- Name: Navalha Norte. Languages: pt-BR and en-US, both natural and short, no generic phrases ("Bem-vindo ao nosso site" and "Welcome to our website" are forbidden). The English is written for the reader, not translated word by word.
- Visual guidelines set by the author in the brief: classic barbershop with a contemporary finish; warm charcoal, cream, one metallic accent (copper or brass), barber-pole red only as a detail; the pole's diagonal stripes as a recurring motif; a price list styled as an old menu with dotted leaders; at most 2 self-hosted OFL font families; own SVG icons.
- Required footer credit: "Desenvolvido por Gustavo Abreu Dias", linked to the GitHub profile, plus a "Código-fonte" link to the repository ("Built by" and "Source code" in English).

## Evidence on Hand

No real proof. The name, address, phone number, prices and testimonials are **made up** and must be labeled as such: a footer disclaimer ("Projeto fictício de portfólio: empresa, dados e depoimentos inventados"), a note next to the testimonials and an "Exemplo" (sample) tag on each testimonial. Photos: free-license stock (Unsplash/Pexels), served locally and credited in `docs/CREDITS.md`. No photo of a real person posing as a customer in the testimonials.

## Product Principles

1. Booking is one tap: every path ends on WhatsApp with the message ready.
2. Demo honesty: everything made up is labeled.
3. Fast on mobile before pretty on desktop.
4. Works without JS; the JS only improves it.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard navigation, visible focus, touch targets ≥ 44 px, `prefers-reduced-motion` respected, semantic HTML with a single `h1` and landmarks.
