# Letícia Brondi · Portfólio e currículo virtual

Site pessoal com foco em recrutadores: pesquisa (iniciação científica CNPq), carreira, projetos e contato.
Acesse: https://leticiabrondi.github.io/Portifolio/

## Destaques

- **Página única com duas experiências**: navegação completa no topo (desktop) e barra de abas inferior estilo app (celular), instalável como app (PWA) e com abertura offline depois da primeira visita.
- **"Em 30 segundos"**: resumo para recrutadores logo no início, com currículo em PDF a um clique.
- **Tour guiado opcional** de 4 passos, oferecido só na primeira visita.
- **Acessibilidade**: HTML semântico, link "pular para o conteúdo", foco visível, navegação por teclado (inclusive no tour e no diálogo), alvos de toque de 44px, contraste AA e respeito a "reduzir movimento".
- **Tema claro e escuro**: segue o sistema e guarda a escolha.
- **Sem dependências nem build**: HTML, CSS e JavaScript (ES Modules).

## Estrutura

```
index.html              página principal
curriculo.html          currículo em versão para impressão (gera o PDF)
sobre.html, projetos.html  redirecionam para as seções novas (links antigos)
manifest.webmanifest, sw.js  app instalável e cache offline
css/  tokens · base · layout · components · sections
js/   main.js + modules/ (tema, navegação, projetos, tour, rede animada...) + data/ (projetos, cursos)
assets/  img/ (foto, projetos, ícones, og.png) · docs/Curriculo-Leticia-Brondi.pdf
```

## Atualizar conteúdo

- Projetos: `js/data/projects.js` (dá para adicionar `github` e `live` depois).
- Cursos: `js/data/certs.js`.
- Currículo PDF: edite `curriculo.html` e gere de novo o PDF (imprimir → salvar como PDF, A4, sem margens).
- Ao publicar mudanças, troque `VERSION` em `sw.js` para os visitantes receberem a versão nova.

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```
