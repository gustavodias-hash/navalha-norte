---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: []
---

# Surface brief: Navalha Norte landing page (public/index.html)

Mode: Persuade. Fidelity: production, single page + 404. Build path: code-first (no image generation available; not saved).

## Job and audience
A man aged 18–45 in Rio Verde, on his phone, deciding in seconds whether booking is worth it. He needs to know: how much it costs, how long it takes, whether it is open now, where it is. Action: open WhatsApp with the message ready.

## Outcome and proof
A click on "Agendar pelo WhatsApp" (general or per service). Honest proof: a full price list with durations, a live open/closed status, photos of the craft. Testimonials and business data are made up and labeled ("Exemplo").

## Structure (order fixed by brief)
1. Sticky header: typographic logo, anchors (compact menu on mobile), Agendar button.
2. Hero: short h1, value proposition (booked time, no line), WhatsApp CTA + "Ver serviços", open/closed status, photo inside a mirror frame.
3. Services: old-fashioned menu, name · dotted leader · price, duration; each row is a WhatsApp link with the service.
4. Gallery: 8 photos, irregular grid, <dialog> lightbox + View Transitions.
5. Testimonials: scroll-snap carousel, 4 items, initials, "Exemplo" tag, fiction note.
6. Opening hours: table + live indicator, today highlighted.
7. Location: illustrated facade (SVG) + "Abrir mapa" (injects the iframe) + external link.
8. Footer: contact, short hours, fiction disclaimer, credit linked to the GitHub profile and a source code link.
9. Floating WhatsApp button after the hero.

## States and ranges
Open / closed / closing soon (<60 min) / opens tomorrow or on Tuesday. Without JS: only the table. Map: facade → loading (stripes) → iframe. Lightbox: open/closed, previous/next, Esc.

## Constraints
JS < 15 KB, no third parties before the click on the map, transform/opacity only, reduced motion, AA, 44 px targets, 360–1440 px without horizontal scrolling.

## Direction contract

THESIS: The page is the price board hanging next to the barber pole: the service menu is the lead and every row books. It rejects the category default: a dark full-screen photo with a centered "Estilo e tradição" above a row of icon cards.

OWN-WORLD: Warm charcoal (tinted brown, never pure black), towel cream, polished copper as the only metal, pole red only in the stripes. Headings in a condensed painted-sign grotesque (Big Shoulders Display), body in a readable grotesque (Schibsted Grotesk). Copper rules, menu dotted leaders, red/cream diagonal stripes as divider, primary button edge and map loading bar. Photo inside an arched-top mirror with a copper frame.

STORY: The visitor sees that this is a by-appointment barbershop, sees whether it is open now, checks the price of his cut and taps the row to open WhatsApp with the service already written.

FIRST VIEWPORT: Mobile: compact header with Agendar; huge condensed h1 in 2–3 lines; subtitle; copper CTA with stripe; "Ver serviços"; open/closed status line; top of the mirror with the photo peeking above the fold. Desktop: text column on the left over the charcoal, tall arched mirror on the right with a vertical striped pole band attached to it, status right below the CTAs.

FORM: Barbershop signage (painted sign + price board + mirror), seed: none (pinned) — "classic barbershop with a contemporary finish", "diagonal barber-pole stripes as a recurring motif", "price list styled as an old menu, with a dotted line between service and price".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: on the price list, the dotted leader "lights up" in copper and the whole row rises slightly on hover/focus/touch, revealing "Agendar →".
Motion grammar: short staggered hero entrance (CSS), slow continuous slide of the pole stripes (paused off screen and with reduced motion), scroll reveals through scroll-driven animations with an IO fallback.

## Open decisions (decided by builder, recorded in `docs/DEVELOPMENT.md`)
Plausible prices for Rio Verde; fictional names in the testimonials; photos picked from Pexels.
