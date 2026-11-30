# Letícia Brondi · Portfólio e currículo virtual

Site pessoal de Letícia Brondi: pesquisa (iniciação científica CNPq em IA generativa e PLN), carreira, trilha de aprendizagem, projetos e contato.
Publicado em https://leticiabrondi.github.io/Portifolio/

## Tecnologias

- **Astro 7 + TypeScript**: HTML estático, quase sem JavaScript no navegador.
- **Três idiomas**: português na raiz, inglês em `/en/` e espanhol em `/es/`. Textos de interface em `src/i18n/ui.ts`; conteúdo em `src/data` com `{ pt, en, es }`. O build gera um PDF do currículo por idioma.
- **Marca**: violeta + lima, Bricolage Grotesque nos títulos, Figtree no texto e JetBrains Mono nos detalhes. Tokens em `src/styles/tokens.css`; símbolo (cacho que vira rede) em `src/components/ui/IconSprite.astro`.
- **Conteúdo em dados tipados** (`src/data/`): site e currículo PDF saem da mesma fonte.
- **Playwright + axe-core**: testes de navegação e de acessibilidade (WCAG 2.2 AA) nos temas claro, escuro e alto contraste, no desktop e no celular.
- **GitHub Actions**: checagem de tipos, build, testes e publicação no GitHub Pages.
- Fontes self-hosted (Figtree, JetBrains Mono, Atkinson Hyperlegible) e ícones em SVG.

## Acessibilidade

Painel no topo do site com: tamanho do texto (87% a 150%), tema claro/escuro/sistema, alto contraste (7:1), fonte de alta legibilidade, espaçamento de texto ampliado (WCAG 1.4.12), sublinhar links e pausar animações. As escolhas ficam salvas no navegador. Também: link "pular para o conteúdo", foco visível, navegação completa por teclado, alvos de toque de 44px e respeito a `prefers-reduced-motion`.

## Estrutura

```
src/
├── data/          conteúdo (perfil, pesquisa, experiências, cursos, habilidades, projetos) + tipos
├── components/
│   ├── layout/    TopBar, TabBar (barra de app no celular), A11yPanel, Tour, Footer
│   ├── sections/  Hero, Research, Career, Trail (trilha de aprendizagem), Projects, Contact
│   └── ui/        IconSprite
├── layouts/       Base.astro (head, SEO, preferências antes da pintura)
├── pages/         index.astro, curriculo.astro (versão para impressão)
├── scripts/       prefs, nav, tour, career, projects, network, ui (TypeScript)
└── styles/        tokens.css (cores, tipo, espaço), base.css
public/            imagens, ícones, manifest, og.png
scripts/build-cv.mjs  gera dist/curriculo-leticia-brondi.pdf no build
tests/             a11y.spec.ts, navigation.spec.ts
```

## Comandos

```bash
npm install
npm run dev       # http://localhost:4321/Portifolio/
npm run check     # tipos
npm run build     # site + PDF do currículo
npm test          # testes (depois do build)
```

## Atualizar conteúdo

Edite os arquivos em `src/data/`. Um campo obrigatório faltando quebra o `npm run check`, então nada vai para o ar incompleto. O PDF do currículo é gerado de novo a cada build.

## Publicação

Em **Settings → Pages**, a origem deve ser **GitHub Actions**. Cada push na `main` roda os testes e publica.
