# Navalha Norte

Uma landing page de uma barbearia fictícia, feita para quem marca o corte pelo celular. **[Abrir o site](https://navalha-norte.gustavoabreudias86.workers.dev)**, de preferência no celular.

[English](README.md) · **Português**

[![CI](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/gustavodias-hash/navalha-norte/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![Topo da página no computador, com o título, três preços, o botão de agendar e a situação do horário](docs/screenshots/hero-desktop-dark-pt.webp)

> A barbearia, o endereço, os preços e os depoimentos são fictícios.

A página tem um só objetivo, o agendamento pelo WhatsApp. O que experimentar:

- Toque em um preço: o WhatsApp abre com aquele serviço na mensagem. O número é fictício, então ninguém recebe.
- Veja se a barbearia está aberta agora, no fuso dela, ou se o último encaixe do dia já passou.
- Abra uma foto e passe para as outras com o dedo, com as setas ou com um leitor de tela.
- Troque o idioma no topo: a outra página abre na mesma seção, com a própria cidade e moeda.
- Abra o mapa, que é do Google Maps. Até esse clique, a página não acessa nenhuma outra empresa.
- Desligue o JavaScript e recarregue: o menu, os preços, o horário e os links de agendamento continuam funcionando.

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

## Por que é feita assim

HTML, CSS e JavaScript puros em `public/`, servidos pelo Cloudflare Workers como arquivos estáticos, sem build.

- **Sem framework.** Uma página com tão pouco estado não precisa. O único script tem 16 KB antes da compressão.
- **Uma página por idioma.** Cada versão tem o próprio endereço, então funciona sem JavaScript e os buscadores encontram as duas. Os dois arquivos são editados à mão, e o CI falha quando um elemento está em só um deles.
- **Content Security Policy restrita.** Ela não aceita script nem estilo dentro da página, a não ser o bloco `<noscript>`, liberado pelo hash. O CI falha quando o hash e a página não batem.

## PageSpeed Insights

Teste para celular no site publicado, mediana de três execuções de cada página em 23/12/2026:

| Página | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Português | **100** | **100** | **100** | **100** | 0,9 s | 0 | 0 ms |
| Inglês | **100** | **100** | **100** | **100** | 1,3 s | 0,008 | 0 ms |

Dá para [rodar o teste de novo](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fnavalha-norte.gustavoabreudias86.workers.dev%2F&form_factor=mobile). O site não tem analytics nem cookies.

## Rodar

Com Node.js 22.19 ou mais novo:

```bash
git clone https://github.com/gustavodias-hash/navalha-norte.git
cd navalha-norte
npm install
npm run dev
```

O site abre em `http://localhost:8787`, com a página em inglês em `/en/`. Ferramentas, testes e escolhas de design, em inglês: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Créditos e licença

Defini o produto e as regras, testei cada versão e decidi o que entrava. O código foi escrito com agentes de IA, principalmente o Claude Code. O design usou a skill Impeccable.

As fotos são de [RDNE Stock project](https://www.pexels.com/@rdne/), do Pexels. Elas e as fontes seguem as próprias licenças, listadas em [docs/CREDITS.md](docs/CREDITS.md). O código é MIT © 2026 [Gustavo Abreu Dias](https://github.com/gustavodias-hash).
