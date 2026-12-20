---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: []
---

# Surface brief: landing Navalha Norte (public/index.html)

Mode: Persuade. Fidelity: production, single page + 404. Build path: code-first (no image generation available; not saved).

## Job and audience
Homem de 18–45 anos em Rio Verde, no celular, decidindo em segundos se vale marcar. Precisa saber: quanto custa, quanto demora, se está aberto agora, onde fica. Ação: abrir o WhatsApp com a mensagem pronta.

## Outcome and proof
Clique em "Agendar pelo WhatsApp" (geral ou por serviço). Prova honesta: cardápio de preços completo com duração, status aberto/fechado ao vivo, fotos do ofício. Depoimentos e dados são inventados e rotulados ("Exemplo").

## Structure (order fixed by brief)
1. Header fixo: logotipo tipográfico, âncoras (menu compacto no celular), botão Agendar.
2. Hero: h1 curto, proposta (hora marcada, sem fila), CTA WhatsApp + "Ver serviços", status aberto/fechado, foto num quadro de espelho.
3. Serviços: cardápio antigo, nome · pontilhado · preço, duração; cada linha é link WhatsApp com o serviço.
4. Galeria: 8 fotos, grade irregular, lightbox <dialog> + View Transitions.
5. Depoimentos: carrossel scroll-snap, 4 itens, iniciais, selo "Exemplo", nota de ficção.
6. Horário: tabela + indicador vivo, dia de hoje destacado.
7. Localização: fachada ilustrada (SVG) + "Abrir mapa" (injeta iframe) + link externo.
8. Rodapé: contato, horário resumido, aviso de ficção, crédito com link do repositório.
9. WhatsApp flutuante após o hero.

## States and ranges
Aberto / fechado / fecha em breve (<60 min) / abre amanhã ou terça. Sem JS: só a tabela. Mapa: fachada → carregando (listras) → iframe. Lightbox: aberto/fechado, anterior/próximo, Esc.

## Constraints
JS < 15 KB, sem terceiros antes do clique no mapa, só transform/opacity, reduced-motion, AA, alvos de 44 px, 360–1440 px sem rolagem horizontal.

## Direction contract

THESIS: A página é a tábua de preços pendurada ao lado do poste de barbeiro: o cardápio de serviços é o protagonista e cada linha agenda. Recusa o padrão da categoria: foto escura de tela cheia com "Estilo e tradição" centralizado sobre uma fileira de cards com ícone.

OWN-WORLD: Carvão quente (marrom-tingido, nunca preto puro), creme de toalha, cobre polido como único metal, vermelho do poste só nas listras. Títulos em grotesca condensada de letreiro pintado (Big Shoulders Display), corpo em grotesca legível (Schibsted Grotesk). Filetes de cobre, pontilhados de cardápio, listras diagonais vermelho/creme como divisor, borda do botão principal e carregamento do mapa. Foto dentro de um espelho de topo arqueado com moldura de cobre.

STORY: O visitante vê que é barbearia de hora marcada, vê se está aberta agora, confere o preço do corte dele e toca na linha para abrir o WhatsApp com o serviço escrito.

FIRST VIEWPORT: Celular: header compacto com Agendar; h1 condensado enorme em 2–3 linhas; subtítulo; CTA cobre com listra; "Ver serviços"; linha de status aberto/fechado; topo do espelho com a foto aparecendo na dobra. Desktop: coluna de texto à esquerda sobre o carvão, espelho arqueado alto à direita com uma faixa vertical de poste listrado colada nele, status logo abaixo dos CTAs.

FORM: Sinalização de barbearia (letreiro pintado + tábua de preços + espelho), seed: none (pinned) — "barbearia clássica com acabamento contemporâneo", "listras diagonais do poste de barbeiro como motivo recorrente", "tabela de preços no estilo de cardápio antigo, com linha pontilhada entre serviço e preço".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: no cardápio, a linha pontilhada "acende" em cobre e a linha inteira sobe levemente no hover/foco/toque, revelando "Agendar →".
Motion grammar: entrada escalonada curta no hero (CSS), listras do poste em deslize lento contínuo (pausa fora da tela e com reduced motion), revelação ao rolar via scroll-driven animations com fallback IO.

## Open decisions (decided by builder, recorded in README)
Preços plausíveis para Rio Verde; nomes fictícios dos depoimentos; fotos escolhidas do Unsplash.
