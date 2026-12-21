# Navalha Norte

**[Português](#português) | [English](#english)**

![Navalha Norte, hero no desktop (1440 px)](docs/screenshots/hero-desktop-dark.webp)

---

## Português

Landing page de uma barbearia **fictícia** em Rio Verde (GO), feita como peça de portfólio. Ela foi pensada para homens de 18 a 45 anos que chegam pelo celular, e a conversão é uma só: **agendar pelo WhatsApp**.

> **Projeto fictício de portfólio.** A empresa, o endereço, o telefone, os preços e os depoimentos são inventados. O número de WhatsApp é um marcador (`5500000000000`).

**Demo:** https://navalha-norte.gustavoabreudias86.workers.dev

### Prints

| Celular (390 px) | | Desktop (1440 px) |
|---|---|---|
| <img src="docs/screenshots/hero-mobile-dark.webp" width="240" alt="Hero no celular"> | <img src="docs/screenshots/services-mobile-dark.webp" width="240" alt="Tabela de preços no celular"> | <img src="docs/screenshots/gallery-desktop-dark.webp" width="420" alt="Galeria no desktop"> |

### Lighthouse (mobile, site publicado)

Três execuções com `npx lighthouse` (perfil mobile padrão), mediana:

| Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **99** | **100** | **100** | **100** | 1,6 s | 0 | 100 ms |

Execuções: 100/100/100/100 · 99/100/100/100 · 99/100/100/100. O último relatório está em [`docs/lighthouse/`](docs/lighthouse/) (HTML e JSON).

### Recursos

- Cabeçalho fixo que encolhe ao rolar, com menu compacto acessível no celular (Esc fecha, o foco volta ao botão).
- Tabela de preços em estilo de cardápio antigo: pontilhado, duração e um link de WhatsApp por serviço, com a mensagem já escrita.
- Galeria com 8 fotos e lightbox em `<dialog>` (setas, Esc, foco devolvido) com View Transitions.
- Depoimentos marcados como "Exemplo", num carrossel com scroll-snap, botões e teclado, sem autoplay.
- Horário com indicador **Aberto/Fechado agora** calculado no fuso `America/Sao_Paulo`. Sem JS, aparece só a tabela.
- Mapa em fachada: o iframe do Google Maps só carrega depois do clique, e nada de terceiros carrega antes disso.
- Chamada final antes do rodapé ("Cadeira livre esta semana?"), com o status de aberto/fechado.
- Botão flutuante de WhatsApp, que aparece depois do hero e sai da frente da tabela de preços e do horário.
- Todos os links de WhatsApp funcionam sem JS.
- SEO: title, description, canonical, Open Graph (1200×630), Twitter Card, JSON-LD `HairSalon`, `robots.txt` e `sitemap.xml`.
- `_headers` com cache longo para ativos versionados, HTML sem cache e cabeçalhos de segurança. 404 própria.
- Sem analytics, cookies nem rastreadores.

### Animações

Todas usam só `transform` e `opacity`, e respeitam `prefers-reduced-motion`:

- Entrada do hero em CSS, em até 700 ms e sem atrasar o LCP. Zoom lento na foto só em telas grandes.
- Listras do poste girando devagar só nos primeiros 5 s; depois, só com o mouse sobre o poste ou a foto (WCAG 2.2.2).
- Revelação ao rolar com `animation-timeline: view()` dentro de `@supports`, com fallback por IntersectionObserver.
- Serviços: o item sobe no hover/foco, o pontilhado "acende" e há resposta a `:active`.
- Zoom da galeria no hover; lightbox com View Transitions.
- Ponto de "Aberto agora" pulsa 2 vezes (menos de 5 s) quando entra na tela e para; o botão flutuante pulsa duas vezes ao entrar.
- Microinterações nos botões. Sem cursor customizado, scroll-jacking nem smooth scroll via JS.

### Stack

HTML, CSS e JavaScript puros, sem framework, CDN ou etapa de build obrigatória. Um CSS (`public/css/style.css`) e um módulo JS (`public/js/main.js`, cerca de 6 KB minificado). A hospedagem é no Cloudflare Workers com Static Assets.

### Rodar localmente

```bash
npm install          # instala o Wrangler (devDependency)
npm run dev          # wrangler dev → http://localhost:8787
```

Qualquer servidor estático também serve: `npx serve public` ou `python -m http.server -d public`.

Ferramentas opcionais (em `tools/`, com `sharp`):

```bash
cd tools && npm install
npm run images   # regenera AVIF/WebP/JPG a partir de tools/raw/
npm run icons    # og.jpg, apple-touch-icon e ícones do manifest
npm run stamp    # atualiza o ?v=<hash> do CSS/JS no HTML
npm run phone -- 55DDNUMERO   # troca o número de WhatsApp (veja abaixo)
```

### Publicar

```bash
npx wrangler login     # uma vez
cd tools && npm run stamp && cd ..
npm run deploy         # wrangler deploy
```

O `wrangler.jsonc` publica a pasta `public/` com `not_found_handling: "404-page"`.

### Trocar o número de WhatsApp

```bash
npm run phone -- 5564999990000   # 55 + DDD + número
npm run deploy
```

O script `tools/set-phone.mjs` troca o número em todos os lugares de uma vez: links `wa.me` do `index.html` e do `404.html` (o fallback sem JS), texto do rodapé no formato `(DD) 00000-0000`, `telephone` do JSON-LD e a constante `WHATSAPP` do `main.js`. Se algum desses pontos não for encontrado, nenhum arquivo é alterado. No fim, ele roda o `stamp`, para o cache não servir o JS com o número antigo.

### Estrutura

```
.
├── public/                 # tudo o que é publicado
│   ├── index.html
│   ├── 404.html
│   ├── css/style.css
│   ├── js/main.js
│   ├── fonts/              # woff2 com subset latino
│   ├── img/                # fotos em AVIF/WebP/JPG, 3 larguras cada
│   ├── _headers            # cache e cabeçalhos de segurança
│   ├── favicon.svg, apple-touch-icon.png, icon-*.png, og.jpg
│   ├── site.webmanifest, robots.txt, sitemap.xml
├── tools/                  # scripts de desenvolvimento (sharp)
├── docs/                   # prints e relatório do Lighthouse
├── .impeccable/            # surface brief do design
├── PRODUCT.md              # contexto de produto e design
├── wrangler.jsonc
└── LICENSE
```

### Como foi feito

Eu escrevi o brief: escopo, direção visual, regras de animação e desempenho, e critérios de pronto. A construção foi feita com o [Claude Code](https://claude.com/claude-code) (Opus 5.5) e a skill [Impeccable](https://impeccable.style): código, tratamento das imagens, testes no Chrome DevTools, medições com o Lighthouse, publicação e esta documentação. Eu revisei o resultado.

### Decisões técnicas

- **Direção visual fixada pelo brief.** O fluxo do Impeccable rodou sem entrevistas (`PRODUCT.md` e o surface brief em `.impeccable/` foram escritos a partir do brief), seguido de `animate`, `audit`, `critique` e `polish`. O `audit` deu 19/20. O `critique` final rodou com dois subagentes isolados (revisão de design e detector no navegador), deu 24/32 e apontou 1 achado P1 e 9 P2, todos corrigidos: preços no topo, status que respeita o último encaixe, botão flutuante que não cobre conteúdo, tabela em dois grupos, galeria sem letreiros estrangeiros, lightbox com anúncio e gesto de deslizar, e uma chamada final antes do rodapé.
- **Fotos do Pexels** (licença Pexels), baixadas e servidas localmente, nunca por hotlink, em AVIF, WebP e JPG com 3 larguras cada.
- **Galeria coerente com a casa:** sem letreiros estrangeiros nem marcas legíveis (uma foto foi recortada) e com uma correção leve para tons quentes e escuros nas fotos que destoavam. Foto alterada ganha nome novo, porque as imagens têm cache `immutable`.
- **Fontes:** Big Shoulders Display (títulos, lembra letreiro de barbearia) e Schibsted Grotesk (texto), ambas OFL, auto-hospedadas em woff2 com subset latino. Só a fonte do título tem preload.
- **Preços** inventados, mas plausíveis para o interior de Goiás (de R$ 15 a R$ 65).
- **Wrangler como devDependency**, para fixar a versão no projeto.
- **Cache:** CSS e JS levam `?v=<hash>` (via `tools/stamp.mjs`) e por isso usam `immutable` de um ano. O HTML é servido com `max-age=0`.
- **Estados sem JS em `<noscript>`.** O CSS padrão descreve a página com JS, e o fallback sem JS (menu como fileira rolável e botão flutuante visível) fica num `<noscript><style>`. Isso eliminou um CLS de 0,21 causado pela troca do menu no primeiro paint.
- **CSS sem minificar.** São cerca de 28 KB minificados e o Brotli do Cloudflare comprime bem; manter o arquivo legível valeu mais do que alguns KB.
- **JSON-LD `HairSalon`** espelha a página: endereço, horário, faixa de preço e os 7 serviços.
- **Captura de movimento.** O `motion-capture` do Impeccable não chegou ao repouso por causa das animações contínuas (poste) e das ligadas à rolagem. O movimento foi verificado com traces do Chrome DevTools e testes em reduced-motion.

### Créditos

Fotos (todas do [Pexels](https://www.pexels.com), [licença Pexels](https://www.pexels.com/license/)):

| Arquivo | Foto | Autor |
|---|---|---|
| `hero-navalha` | [Barber shaving a mans beard](https://www.pexels.com/photo/2521978/) | Th2city Santana |
| `maquina-degrade` | [Person Using Hair Razor on Man's Hair](https://www.pexels.com/photo/3356174/) | Engin Akyurt |
| `cadeira-bancada` | [A Black Leather Barber Chair](https://www.pexels.com/photo/7697709/) | RDNE Stock project |
| `navalha-antiga` | [Brown and Silver Steel Tool](https://www.pexels.com/photo/3654937/) | Gonzalo Guzman |
| `barba-navalha` | [Foto 19287846](https://www.pexels.com/photo/19287846/) | Cláudio Emanuel |
| `tesoura-pente` | [Barber Cutting Hair](https://www.pexels.com/photo/5584458/) | Renan Rezende |
| `navalha-tesoura` | [Barber Tools on a Black Cloth](https://www.pexels.com/photo/7697490/) | RDNE Stock project |
| `tesoura-volume` | [Foto 7697280](https://www.pexels.com/photo/7697280/) | RDNE Stock project |
| `cadeiras-couro` | [Brown and Black Leather Padded Chair](https://www.pexels.com/photo/3992850/) | cottonbro studio |

Fontes: [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) e [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), ambas [SIL Open Font License 1.1](https://openfontlicense.org).

### Licença

Código sob [MIT](LICENSE). As fotos seguem a licença do Pexels e as fontes, a OFL.

Desenvolvido por **Gustavo Abreu Dias**.

---

## English

Landing page for a **fictional** barbershop in Rio Verde, Goiás (Brazil), built as a portfolio piece. It targets men aged 18 to 45 browsing on their phones, and it has a single conversion goal: **book through WhatsApp**.

> **Fictional portfolio project.** The business, address, phone number, prices and testimonials are all made up. The WhatsApp number is a placeholder (`5500000000000`). The site copy is in Brazilian Portuguese.

**Live demo:** https://navalha-norte.gustavoabreudias86.workers.dev

### Screenshots

| Mobile (390 px) | | Desktop (1440 px) |
|---|---|---|
| <img src="docs/screenshots/hero-mobile-dark.webp" width="240" alt="Mobile hero"> | <img src="docs/screenshots/services-mobile-dark.webp" width="240" alt="Mobile price list"> | <img src="docs/screenshots/gallery-desktop-dark.webp" width="420" alt="Desktop gallery"> |

### Lighthouse (mobile, production site)

Median of three `npx lighthouse` runs (default mobile profile):

| Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **99** | **100** | **100** | **100** | 1.6 s | 0 | 100 ms |

Runs: 100/100/100/100 · 99/100/100/100 · 99/100/100/100. The latest report is in [`docs/lighthouse/`](docs/lighthouse/) (HTML and JSON).

### Features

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

### Stack

Plain HTML, CSS and JavaScript, with no framework, CDN or required build step. There is one stylesheet (`public/css/style.css`) and one JS module (`public/js/main.js`, about 6 KB minified). The site is hosted on Cloudflare Workers Static Assets.

### Run locally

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

### Deploy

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

### Structure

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
├── tools/                  # dev scripts (sharp)
├── docs/                   # screenshots and Lighthouse report
├── .impeccable/            # design surface brief
├── PRODUCT.md              # product and design context
├── wrangler.jsonc
└── LICENSE
```

### How it was built

I wrote the brief: scope, visual direction, motion and performance rules, and the definition of done. The build was done with [Claude Code](https://claude.com/claude-code) (Opus 5.5) and the [Impeccable](https://impeccable.style) skill: code, image processing, testing in Chrome DevTools, Lighthouse measurements, deployment and this documentation. I reviewed the result.

### Technical decisions

- **Visual direction pinned by the brief.** The Impeccable flow ran without interviews (`PRODUCT.md` and the surface brief in `.impeccable/` were written from the brief), followed by `animate`, `audit`, `critique` and `polish`. The audit scored 19/20. The final critique ran with two isolated sub-agents (design review and in-browser detector), scored 24/32 and raised 1 P1 and 9 P2 findings, all fixed: prices in the hero, a status that respects the last booking slot, a floating button that no longer covers content, a two-group price board, a gallery without foreign signage, an announced and swipeable lightbox, and a closing call before the footer.
- **Pexels photos** (Pexels license), downloaded and served locally, never hotlinked, as AVIF, WebP and JPG in 3 widths each.
- **A gallery that fits the shop:** no foreign signage or legible brands (one photo was cropped), plus a light warm, low-key grade on the photos that clashed. A changed photo gets a new file name, because images are cached as `immutable`.
- **Fonts:** Big Shoulders Display (headings, with a barbershop-sign feel) and Schibsted Grotesk (body), both OFL, self-hosted as Latin-subset woff2. Only the heading font is preloaded.
- **Prices** are made up but plausible for inland Goiás (R$ 15 to R$ 65).
- **Wrangler as a devDependency**, so the project pins its version.
- **Caching:** CSS and JS carry `?v=<hash>` (via `tools/stamp.mjs`), so they can be cached for a year as `immutable`. The HTML is served with `max-age=0`.
- **No-JS states in `<noscript>`.** The default CSS describes the page with JS, and the no-JS fallback (menu as a scrollable row, floating button visible) lives in a `<noscript><style>`. This removed a 0.21 CLS caused by the menu changing state on first paint.
- **Unminified CSS.** It is about 28 KB minified and Cloudflare's Brotli compresses it well; keeping the file readable was worth more than a few KB.
- **`HairSalon` JSON-LD** mirrors the page: address, hours, price range and the 7 services.
- **Motion capture.** Impeccable's `motion-capture` never reached a resting state because of the continuous pole animation and the scroll-linked animations. Motion was checked with Chrome DevTools traces and reduced-motion tests instead.

### Credits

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

### License

Code under [MIT](LICENSE). Photos follow the Pexels license and fonts the OFL.

Built by **Gustavo Abreu Dias**.
