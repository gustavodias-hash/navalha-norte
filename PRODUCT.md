# Product

<!-- impeccable:product-schema 1 -->

> Escrito sem entrevista, a partir do `BRIEF.md` do autor (execução autônoma pedida no brief). Itens marcados com *(inferido)* foram deduzidos, não confirmados.

## Platform

web

## Stack

HTML, CSS e JavaScript puros, sem framework, sem biblioteca de animação, sem CDN de terceiros e sem build obrigatório. Ferramentas de desenvolvimento via `npx` (otimização de imagens, Lighthouse, servidor local). Hospedagem: Cloudflare Workers com Static Assets (`wrangler.jsonc`, nome `navalha-norte`).

## Users

Homens de 18 a 45 anos de Rio Verde (GO) que querem marcar um corte rápido pelo celular, muitas vezes no intervalo do trabalho ou à noite, sem ligar e sem esperar em fila. Chegam pelo Google ou por link compartilhado *(inferido)*, comparam preço e horário e decidem em segundos.

Público secundário: recrutadores e clientes de freelance que avaliam o portfólio do autor (Gustavo Abreu Dias) *(inferido do caráter de demo)*.

## Product Purpose

Landing page de demonstração de portfólio para uma barbearia **fictícia**, a Navalha Norte. Ela mostra serviços, preços, fotos, horário e localização, e leva à conversão: clique em **"Agendar pelo WhatsApp"**.

Sucesso: o visitante entende em segundos o que é, quanto custa e se está aberto agora, e abre o WhatsApp com a mensagem pronta. Como peça de portfólio, também precisa provar Lighthouse mobile ≥ 90 nas quatro categorias.

## Positioning

Corte na hora marcada, sem fila: o agendamento é pelo WhatsApp, com a mensagem já preenchida com o serviço escolhido. Barbearia clássica com acabamento contemporâneo, no interior de Goiás.

## Operating Context

- Uso principal no celular, em rede móvel, em qualquer luz (rua, trabalho, casa à noite) *(inferido)*.
- O WhatsApp é o canal real de agendamento; a página nunca agenda sozinha.
- O número é um placeholder inválido de propósito (`5500000000000`), numa constante única em `main.js`, repetido no JSON-LD.

## Capabilities and Constraints

- Seções, nesta ordem: cabeçalho fixo, hero, serviços com preços, galeria (6–8 fotos com lightbox), depoimentos (3–4), horário com indicador "Aberto agora / Fechado agora", localização com mapa em fachada, rodapé e botão flutuante de WhatsApp.
- Horário: ter. a sex. 9h–20h, sáb. 8h–18h, dom. e seg. fechado (fuso America/Sao_Paulo).
- Endereço fictício: "Rua Exemplo, 100 – Centro, Rio Verde – GO". O mapa aponta para "Centro, Rio Verde - GO".
- Links de WhatsApp funcionam sem JS; o JS só personaliza.
- Sem analytics, cookies, rastreadores ou recursos de terceiros antes do clique no mapa.
- JS total abaixo de ~15 KB minificado. Animações só em `transform`/`opacity`, sem layout shift, respeitando `prefers-reduced-motion`.
- Proibido: cursor customizado, scroll-jacking, smooth scroll via JS, WebGL, loops chamativos.

## Brand Commitments

- Nome: Navalha Norte. Idioma pt-BR, texto natural, curto, sem frases genéricas ("Bem-vindo ao nosso site" é proibido).
- Diretrizes visuais fixadas pelo autor no brief: barbearia clássica com acabamento contemporâneo; carvão quente, creme, um acento metálico (cobre ou latão), vermelho do poste só como detalhe; listras diagonais do poste como motivo recorrente; tabela de preços em estilo de cardápio antigo com linha pontilhada; no máximo 2 famílias OFL auto-hospedadas; ícones SVG próprios.
- Crédito obrigatório no rodapé: "Desenvolvido por Gustavo Abreu Dias", com link para o repositório.

## Evidence on Hand

Nenhuma prova real. Nome, endereço, telefone, preços e depoimentos são **inventados** e precisam estar rotulados como tal: aviso no rodapé ("Projeto fictício de portfólio: empresa, dados e depoimentos inventados"), nota junto aos depoimentos e selo "Exemplo" em cada depoimento. Fotos: banco de imagens com licença livre (Unsplash/Pexels), servidas localmente e creditadas no README. Nada de foto de pessoa real como cliente nos depoimentos.

## Product Principles

1. Agendar é um toque: todo caminho termina no WhatsApp com mensagem pronta.
2. Honestidade de demo: tudo que é inventado aparece rotulado.
3. Rápido no celular antes de bonito no desktop.
4. Funciona sem JS; o JS só melhora.

## Accessibility & Inclusion

WCAG AA de contraste, navegação completa por teclado, foco visível, alvos de toque ≥ 44 px, `prefers-reduced-motion` respeitado, HTML semântico com um único `h1` e landmarks.
