# Navalha Norte

Uma landing page de uma barbearia fictícia, feita para quem marca o corte pelo celular.

[English](README.md) · **Português**

[![CI](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**[Abrir o site](https://navalha-norte.gustavoabreudias86.workers.dev)**

![Topo da página no computador, com o título, três preços, o botão de agendar e a situação do horário](docs/screenshots/hero-desktop-dark-pt.webp)

> A barbearia, o endereço, os preços e os depoimentos são fictícios.

A página tem um só objetivo, que é o agendamento pelo WhatsApp. O visitante vê os preços e se a barbearia está aberta agora, toca em um serviço e o WhatsApp abre com a mensagem já escrita. Ela carrega rápido no celular, funciona sem JavaScript e não acessa nenhuma outra empresa até alguém abrir o mapa, que é do Google Maps. O site tem versões em português do Brasil e em inglês.

**Stack:** HTML, CSS, JavaScript e Cloudflare Workers (arquivos estáticos).

## Experimente

Abra o [site](https://navalha-norte.gustavoabreudias86.workers.dev), de preferência no celular, e:

- toque em um preço, e o WhatsApp abre com aquele serviço na mensagem (o número é só um marcador, então ninguém recebe);
- abra uma foto e passe para as outras com o dedo ou com as setas do teclado;
- troque para o inglês no botão do topo, e a página abre na mesma seção;
- desligue o JavaScript e recarregue: o menu, os preços, o horário e os links de agendamento continuam funcionando.

## Recursos

- Tabela de preços no estilo de um cardápio antigo de barbearia, com um link de agendamento por serviço
- Situação do horário no fuso da barbearia, que também sabe quando o último encaixe do dia já passou
- Galeria de fotos que funciona por toque, teclado e leitor de tela
- Depoimentos em um carrossel que nunca se move sozinho
- Mapa que só carrega depois de um clique
- Versões em português e em inglês, cada uma com o próprio endereço, a própria cidade e a própria moeda, e um botão no topo para trocar
- Animações que respeitam a opção de movimento reduzido do aparelho
- Dados estruturados, imagem de prévia para links compartilhados e página 404 própria

## Telas

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/services-desktop-dark-pt.webp" alt="Tabela de preços no computador"><br><sub>Tabela de preços</sub></td>
    <td width="50%"><img src="docs/screenshots/gallery-desktop-dark-pt.webp" alt="Galeria de fotos no computador"><br><sub>Galeria</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><img src="docs/screenshots/hero-mobile-dark-pt.webp" width="190" alt="Topo da página no celular"><br><sub>Topo da página no celular</sub></td>
    <td width="50%" align="center"><img src="docs/screenshots/services-mobile-dark-pt.webp" width="190" alt="Tabela de preços no celular"><br><sub>Tabela de preços no celular</sub></td>
  </tr>
</table>

## Como funciona

Tudo o que é publicado está em `public/`: uma página para cada idioma, uma folha de estilo e um script, sem etapa de build. A Cloudflare serve esses arquivos diretamente e acrescenta os cabeçalhos de segurança e de cache escritos em `public/_headers`. O HTML já traz todo o conteúdo e os links, e o script acrescenta a situação do horário, o visualizador da galeria, os botões do carrossel e o mapa.

## Decisões técnicas

- **Sem framework.** Uma página só, com pouco estado, não precisa de um. O script tem 16 KB antes da compressão.
- **Uma página por idioma.** Cada versão tem o próprio endereço, então funciona sem JavaScript, os buscadores encontram as duas e o site não precisa guardar a escolha no navegador. O inglês foi escrito para a página, não traduzido palavra por palavra. Cada página também tem a própria cidade, os próprios preços, a moeda e o fuso horário. Os dois arquivos são editados à mão, e o CI falha quando um elemento ou uma duração está em só um deles, ou quando uma página mostra a moeda da outra.
- **Alternativa escrita para o caso raro.** A folha de estilo descreve a página com JavaScript, e um bloco `<noscript>` a adapta para os navegadores sem ele. Na ordem contrária, o menu mudava no primeiro desenho da tela e deslocava a página (um layout shift de 0,21).
- **Arquivos que podem ficar um ano no cache.** O endereço da folha de estilo e do script leva um hash do conteúdo, e uma foto alterada ganha um nome novo, então uma versão nova nunca encontra um arquivo antigo.
- **Content Security Policy restrita.** Ela não aceita script nem estilo dentro da página, a não ser o bloco `<noscript>`, liberado pelo hash. O CI falha quando o hash e a página não batem.

## Qualidade

PageSpeed Insights no site publicado, no teste para celular, mediana de três execuções de cada página em 22/12/2026:

| Página | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Português | **100** | **100** | **100** | **100** | 0,9 s | 0,005 | 0 ms |
| Inglês | **100** | **100** | **100** | **100** | 1,4 s | 0 | 0 ms |

Você pode [rodar o teste de novo](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fnavalha-norte.gustavoabreudias86.workers.dev%2F&form_factor=mobile). A cada push, o CI confere os cabeçalhos de segurança, procura código dentro da página, compara os dois idiomas, abre as duas páginas em um navegador e verifica as dependências. O site não tem analytics nem cookies.

## Desenvolvimento

Com Node.js 22.19 ou mais novo:

```bash
git clone https://github.com/gustavodias-hash/navalha-norte.git
cd navalha-norte
npm install
npm run dev
```

O site abre em `http://localhost:8787`. A página em inglês fica em `/en/`. As ferramentas de imagens, cache e número de WhatsApp, a estrutura e a publicação estão em [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md), em inglês.

## Como foi feito

Eu escrevi o brief: escopo, direção visual, regras de animação e desempenho, e critérios de pronto. O design usou a skill Impeccable. O código foi escrito com agentes de IA, principalmente o Claude Code, e eu revisei cada mudança.

## Créditos

As fotos são de [RDNE Stock project](https://www.pexels.com/@rdne/), do [Pexels](https://www.pexels.com), todas da mesma sessão, e [docs/CREDITS.md](docs/CREDITS.md) traz o link de cada uma. As fontes são [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) e [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), sob a SIL Open Font License 1.1.

## Licença

MIT © 2026 [Gustavo Abreu Dias](https://github.com/gustavodias-hash). As fotos e as fontes seguem as próprias licenças.
