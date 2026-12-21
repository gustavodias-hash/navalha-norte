# Navalha Norte

Landing page de uma barbearia fictícia em Rio Verde (GO), feita para quem marca o corte pelo celular.

[English](README.md) · **Português**

![Licença: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26.svg?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6.svg?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E.svg?logo=javascript&logoColor=black)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020.svg?logo=cloudflareworkers&logoColor=white)

**Demo:** https://navalha-norte.gustavoabreudias86.workers.dev

![Hero da Navalha Norte no desktop](docs/screenshots/hero-desktop-dark.webp)

> **Projeto fictício de portfólio.** A empresa, o endereço, o telefone, os preços e os depoimentos são inventados. O número de WhatsApp é um marcador (`5500000000000`).

## Visão geral

A página foi pensada para homens de 18 a 45 anos que chegam pelo celular, e a conversão é uma só: **agendar pelo WhatsApp**. O visitante vê os preços e se a barbearia está aberta agora, e toca num serviço para abrir o WhatsApp com a mensagem já escrita. Os textos do site são em português do Brasil.

## Funcionalidades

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

## Telas

| Celular (390 px) | | Desktop (1440 px) |
|---|---|---|
| <img src="docs/screenshots/hero-mobile-dark.webp" width="240" alt="Hero no celular"> | <img src="docs/screenshots/services-mobile-dark.webp" width="240" alt="Tabela de preços no celular"> | <img src="docs/screenshots/gallery-desktop-dark.webp" width="420" alt="Galeria no desktop"> |

## Stack

HTML, CSS e JavaScript puros, sem framework, CDN ou etapa de build obrigatória. Um CSS (`public/css/style.css`) e um módulo JS (`public/js/main.js`, cerca de 7,5 KB minificado). A hospedagem é no Cloudflare Workers com Static Assets.

## Decisões técnicas

- **Direção visual fixada pelo brief.** O fluxo do Impeccable rodou sem entrevistas (`PRODUCT.md` e o surface brief em `.impeccable/` foram escritos a partir do brief), seguido de `animate`, `audit`, `critique` e `polish`. O `audit` deu 19/20. O `critique` final rodou com dois subagentes isolados (revisão de design e detector no navegador), deu 24/32 e apontou 1 achado P1 e 9 P2, todos corrigidos: preços no topo, status que respeita o último encaixe, botão flutuante que não cobre conteúdo, tabela em dois grupos, galeria sem letreiros estrangeiros, lightbox com anúncio e gesto de deslizar, e uma chamada final antes do rodapé.
- **Fotos do Pexels** (licença Pexels), baixadas e servidas localmente, nunca por hotlink, em AVIF, WebP e JPG com 3 larguras cada.
- **Galeria coerente com a casa:** sem letreiros estrangeiros nem marcas legíveis e com uma correção leve para tons quentes e escuros nas fotos que destoavam. Foto alterada ganha nome novo, porque as imagens têm cache `immutable`.
- **Fontes:** Big Shoulders Display (títulos, lembra letreiro de barbearia) e Schibsted Grotesk (texto), ambas OFL, auto-hospedadas em woff2 com subset latino. Só a fonte do título tem preload.
- **Preços** inventados, mas plausíveis para o interior de Goiás (de R$ 15 a R$ 65).
- **Wrangler como devDependency**, para fixar a versão no projeto.
- **Cache:** CSS e JS levam `?v=<hash>` (via `tools/stamp.mjs`) e por isso usam `immutable` de um ano. O HTML é servido com `max-age=0`.
- **Estados sem JS em `<noscript>`.** O CSS padrão descreve a página com JS, e o fallback sem JS (menu como fileira rolável e botão flutuante visível) fica num `<noscript><style>`. Isso eliminou um CLS de 0,21 causado pela troca do menu no primeiro paint.
- **CSS sem minificar.** São cerca de 31 KB minificados e o Brotli do Cloudflare comprime bem; manter o arquivo legível valeu mais do que alguns KB.
- **JSON-LD `HairSalon`** espelha a página: endereço, horário, faixa de preço e os 7 serviços.
- **Captura de movimento.** O `motion-capture` do Impeccable não chegou ao repouso por causa das animações contínuas (poste) e das ligadas à rolagem. O movimento foi verificado com traces do Chrome DevTools e testes em reduced-motion.

## Qualidade

Lighthouse no site publicado (mobile), mediana de três execuções com `npx lighthouse` no perfil mobile padrão, medida em 20/12/2026:

| Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **99** | **100** | **100** | **100** | 1,6 s | 0 | 100 ms |

Execuções: 100/100/100/100 · 99/100/100/100 · 99/100/100/100. O último relatório está em [`docs/lighthouse/`](docs/lighthouse/) (HTML e JSON).

## Como rodar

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

## Publicação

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

## Estrutura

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
├── tools/                  # scripts de desenvolvimento (sharp) e layouts de imagem (og.html, social-preview.html)
├── docs/
│   ├── screenshots/        # prints do README
│   ├── lighthouse/         # último relatório do Lighthouse (HTML e JSON)
│   └── social-preview.png  # social preview do GitHub
├── .impeccable/            # surface brief do design
├── CLAUDE.md               # guia para agentes de código: comandos, regras, convenções
├── PRODUCT.md              # contexto de produto e design
├── wrangler.jsonc
└── LICENSE
```

## Como foi feito

Eu escrevi o brief: escopo, direção visual, regras de animação e desempenho, e critérios de pronto. O design usou a skill Impeccable. O código foi escrito com agentes de IA, principalmente o Claude Code, e eu revisei cada mudança.

## Créditos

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

## Licença

MIT © 2026 [Gustavo Abreu Dias](https://github.com/gustavodias-hash)

As fotos seguem a licença do Pexels e as fontes, a OFL.
