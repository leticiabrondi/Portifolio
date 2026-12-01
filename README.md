<div align="center">

<img src="public/icons/icon-192.png" width="72" alt="Logo de Letícia Brondi: um B formado por linhas e três nós, o do meio em lima" />

# Letícia Brondi · Portfólio e currículo virtual

**IA Generativa · Dados · Desenvolvimento**

*Dados com contexto, IA com propósito.*

[![Ver o site](https://img.shields.io/badge/Ver%20o%20site-5B2BC4?style=for-the-badge&logoColor=white)](https://leticiabrondi.github.io/Portifolio/)
[![Currículo em PDF](https://img.shields.io/badge/Curr%C3%ADculo%20em%20PDF-C8F04A?style=for-the-badge&logoColor=1D1529)](https://leticiabrondi.github.io/Portifolio/curriculo-leticia-brondi.pdf)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-1D1529?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/leticiabrondi/)

![Astro](https://img.shields.io/badge/Astro-7-1D1529?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-1D1529?style=flat-square&logo=typescript&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2-AA-5B2BC4?style=flat-square)
![Idiomas](https://img.shields.io/badge/PT%20%C2%B7%20EN%20%C2%B7%20ES-5B2BC4?style=flat-square)
[![CI](https://github.com/leticiabrondi/Portifolio/actions/workflows/ci.yml/badge.svg)](https://github.com/leticiabrondi/Portifolio/actions/workflows/ci.yml)

</div>

<p align="center">
  <img src="docs/desk-claro.webp" width="68%" alt="Início do site no desktop, tema claro: nome, slogan com marca-texto lima e o Resumo com cargo atual, pesquisa, formação e stack" />
  <img src="docs/mob-escuro.webp" width="22%" alt="Início do site no celular, tema escuro, com a barra de navegação inferior" />
</p>

## Sobre

Site pessoal e currículo virtual de **Letícia Brondi**, estudante de Análise e Desenvolvimento de Sistemas no IFSP, bolsista CNPq em IA generativa e PLN e Analista de Negócios (estágio) no Bradesco.

Foi pensado para quem recruta: em poucos segundos dá para ver cargo atual, pesquisa, formação, stack e baixar o currículo. No celular, funciona como um app.

**Aberta a vagas júnior em IA, Dados e Desenvolvimento.**

## Destaques

| | |
|---|---|
| **Resumo para leitura rápida** | Cargo, pesquisa, formação, stack, idiomas e local num só bloco, com o PDF a um toque. |
| **Pesquisa em IA** | Iniciação científica sobre IA generativa para a farmacovigilância em redes sociais, com um mini detector interativo que roda no navegador. |
| **SIMAD** | Sistema Integrado de Monitoramento e Alerta de Desastres, projeto de extensão em que ela lidera o time e o front-end. Mostrado em capturas com dados desfocados, sem código (projeto fechado). |
| **Carreira** | Experiência, trilha de aprendizagem por área e ano, e formação. |
| **Projetos + GitHub ao vivo** | Filtros por área, galerias com ampliação e um painel com a atividade recente dos repositórios escolhidos. |
| **Três idiomas** | Português, inglês e espanhol, com página de currículo e PDF em cada um. |
| **Tour guiado** | Quatro passos que mostram o essencial para quem chega pela primeira vez. |

## Acessibilidade

A meta é a **WCAG 2.2 nível AA** em todo o site, verificada por testes automáticos a cada mudança.

<img src="docs/mob-painel.webp" width="220" align="right" alt="Painel de acessibilidade aberto no celular, com tamanho do texto, fonte de alta legibilidade, espaçamento, links sublinhados e tema" />

O painel de acessibilidade (ícone no topo) permite:

- ajustar o tamanho do texto de 87% a 150%;
- escolher o tema: sistema, claro ou escuro;
- ativar o alto contraste (7:1);
- trocar a fonte pela Atkinson Hyperlegible, criada para baixa visão;
- ampliar o espaçamento do texto (WCAG 1.4.12);
- sublinhar os links;
- pausar as animações.

As escolhas ficam salvas no navegador. O site também tem link para pular ao conteúdo, foco sempre visível, navegação completa por teclado, alvos de toque de 44px, textos alternativos em todas as imagens e respeito a `prefers-reduced-motion`.

<br clear="right" />

## Tecnologias

| Área | Ferramentas |
|---|---|
| Base | [Astro 7](https://astro.build) (HTML estático), TypeScript estrito |
| Estilo | CSS puro com tokens de design (`src/styles/tokens.css`), sem framework |
| Fontes | Bricolage Grotesque, Figtree, JetBrains Mono e Atkinson Hyperlegible, hospedadas no próprio site, só nos alfabetos latinos |
| Imagens | WebP, com miniaturas e `srcset` gerados no build por [sharp](https://sharp.pixelplumbing.com) |
| PDF | Currículo gerado a partir dos mesmos dados do site, com Playwright |
| Testes | [Playwright](https://playwright.dev) + [axe-core](https://github.com/dequelabs/axe-core), no desktop e no celular, nos temas claro, escuro e alto contraste |
| CI/CD | GitHub Actions: tipos, build, testes e publicação no GitHub Pages |

Quase nenhum JavaScript chega ao navegador: cada script é pequeno e só carrega com a seção que o usa.

## Estrutura

```
src/
├── data/             conteúdo tipado (perfil, pesquisa, experiências, cursos, habilidades, projetos, currículo, GitHub)
├── components/
│   ├── layout/       TopBar, TabBar (barra de app no celular), SectionNav, A11yPanel, Tour, Footer
│   ├── sections/     Hero, Research (com o SIMAD), Career, Trail, Projects, Contact
│   └── ui/           IconSprite (ícones e logo), Gallery, Lightbox, Detector
├── i18n/             textos de interface (pt, en, es) e utilitários de idioma
├── layouts/          Base.astro (head, SEO, preferências aplicadas antes da pintura)
├── pages/[...lang]/  index.astro e curriculo.astro, gerados para pt, en e es
├── scripts/          TypeScript do navegador (preferências, navegação, tour, filtros, galeria, GitHub, detector)
└── styles/           tokens.css (cores, tipo, espaço) e base.css
public/               imagens, ícones do app, manifest e imagem de compartilhamento
scripts/              images.mjs, github-snapshot.mjs, build-cv.mjs
tests/                a11y.spec.ts, navigation.spec.ts
docs/                 capturas usadas neste README
```

## Como rodar

Requer **Node 22** ou mais recente.

```bash
npm install
npx playwright install chromium   # para gerar o PDF e rodar os testes

npm run dev       # http://localhost:4321/Portifolio/
npm run check     # checagem de tipos e templates
npm run build     # imagens, retrato do GitHub, site e PDFs do currículo
npm test          # navegação e acessibilidade (depois do build)
```

| Script | O que faz |
|---|---|
| `scripts/images.mjs` | Gera as miniaturas `-sm.webp` (720px) e a foto em 320px, só quando o original muda. |
| `scripts/github-snapshot.mjs` | Salva um retrato da atividade dos repositórios escolhidos. O navegador atualiza ao abrir e usa o retrato como plano B. |
| `scripts/build-cv.mjs` | Gera o currículo em PDF (A4, 2 páginas) em português, inglês e espanhol. |

## Atualizar o conteúdo

Todo o conteúdo fica em `src/data/`, com os três idiomas lado a lado (`{ pt, en, es }`). Os textos de interface ficam em `src/i18n/ui.ts`.

- **Experiência, cursos, projetos:** edite o arquivo correspondente em `src/data/`. Se faltar um campo obrigatório, o `npm run check` acusa, então nada vai para o ar incompleto.
- **Imagem de projeto:** coloque o original em 1440×900 em `public/img/projects/`. A miniatura é gerada no build.
- **GitHub ao vivo:** a lista de repositórios fica em `src/data/github.ts`.
- **PDF do currículo:** é gerado de novo a cada build, a partir dos mesmos dados.

## Identidade visual

| Cor | Hex | Papel |
|---|---|---|
| ![](https://img.shields.io/badge/-%20%20%20%20-5B2BC4?style=flat-square) Violeta | `#5B2BC4` | Cor da marca: botões, links, foco |
| ![](https://img.shields.io/badge/-%20%20%20%20-C8F04A?style=flat-square) Lima | `#C8F04A` | Destaque: marca-texto, nó do logo, currículo |
| ![](https://img.shields.io/badge/-%20%20%20%20-1D1529?style=flat-square) Tinta | `#1D1529` | Texto principal |
| ![](https://img.shields.io/badge/-%20%20%20%20-FAF8FD?style=flat-square) Papel | `#FAF8FD` | Fundo claro |
| ![](https://img.shields.io/badge/-%20%20%20%20-110D18?style=flat-square) Noite | `#110D18` | Fundo escuro |

O logo **"Nó central"** é o B de Brondi desenhado como um grafo: três nós na haste, e o do meio, em lima, liga as duas curvas. Todos os pares de texto passam de 4,5:1 de contraste. Regras completas de logo, cor, tipografia e escrita estão no brandbook.

## Publicação

Cada push na `main` roda a checagem de tipos, o build e os testes, e publica no GitHub Pages. Em **Settings → Pages**, a origem deve ser **GitHub Actions**. Pull requests rodam o mesmo CI, sem publicar.

## Contato

- E-mail: [leticiabrondi06@gmail.com](mailto:leticiabrondi06@gmail.com)
- LinkedIn: [linkedin.com/in/leticiabrondi](https://www.linkedin.com/in/leticiabrondi/)
- Currículo Lattes: [busca-cv-lattes.cnpq.br](https://busca-cv-lattes.cnpq.br/curriculo/0260300566950918)

<div align="center"><sub>Feito por Letícia Brondi · conteúdo © Letícia Brondi</sub></div>
