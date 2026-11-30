/* ============================================================
   DADOS: PROJETOS
   cat: 'ia' | 'front' | 'design' (pode ter mais de uma)
   Para adicionar links depois: github: 'https://...', live: 'https://...'
   ============================================================ */
export const PROJECTS = [
  {
    id: 'read4you',
    name: 'READ4YOU.md',
    year: '2025',
    kind: 'IA · automação',
    cat: ['ia', 'front'],
    img: 'assets/img/projects/read4you.webp',
    summary: 'Gera arquivos README.md automaticamente com IA a partir de repositórios do GitHub.',
    desc: 'Plataforma que usa IA para gerar documentação README.md a partir dos dados de um repositório do GitHub. Reduz a fricção de documentar projetos e ajuda devs a apresentarem melhor o que constroem.',
    shows: [
      'Integração com API de IA e processamento de dados do repositório',
      'Visão de produto voltada à experiência de quem desenvolve',
      'Automação com Python aplicada a um problema real'
    ],
    tags: ['Python', 'API de IA', 'JavaScript', 'Automação']
  },
  {
    id: 'aurora',
    name: 'Aurora',
    year: '2025',
    kind: 'arte generativa',
    cat: ['front', 'design'],
    img: 'assets/img/projects/aurora.webp',
    summary: 'Experiência sensorial que transforma emoções em cores e sons, em JavaScript puro.',
    desc: 'Experiência interativa de arte generativa: cada interação gera uma resposta visual e sonora única, combinando Canvas e Web Audio API.',
    shows: [
      'Domínio de JavaScript puro, Canvas e Web Audio API',
      'Criatividade técnica e design generativo',
      'Atenção a interação e resposta em tempo real'
    ],
    tags: ['JavaScript', 'Canvas', 'Web Audio API', 'CSS']
  },
  {
    id: 'suavemente',
    name: 'Suave Mente',
    year: '2024',
    kind: 'front-end · UX',
    cat: ['front', 'design'],
    img: 'assets/img/projects/suavemente.webp',
    summary: 'Plataforma de apoio socioemocional com foco em acolhimento e acessibilidade.',
    desc: 'Plataforma de apoio socioemocional criada na empresa júnior do curso técnico no SESI, onde atuei principalmente na programação. Cada decisão de interface considerou pessoas em situação de vulnerabilidade emocional.',
    shows: [
      'UX empático e acessibilidade desde o início',
      'Trabalho em equipe em uma empresa júnior',
      'Front-end com HTML, CSS e JavaScript'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'UX', 'Acessibilidade']
  },
  {
    id: 'cardfolio',
    name: 'Cardfólio',
    year: '2024',
    kind: 'front-end · design',
    cat: ['front', 'design'],
    img: 'assets/img/projects/cardfolio.webp',
    summary: 'Apresentação pessoal reimaginada em cards interativos e animados.',
    desc: 'Habilidades e projetos apresentados em cards interativos com animações CSS. Une estética e código front-end limpo.',
    shows: [
      'Animações CSS e microinterações',
      'Direção visual e hierarquia de informação',
      'Código front-end organizado'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Animações']
  },
  {
    id: 'bookredesign',
    name: 'Book Redesign',
    year: '2024',
    kind: 'design editorial',
    cat: ['design'],
    img: 'assets/img/projects/redesign.webp',
    summary: 'Redesign editorial completo de "O Dragão Vermelho", de Thomas Harris.',
    desc: 'Nova identidade visual, tipografia, paleta e diagramação feitas do zero no InDesign. Projeto final do Técnico em Multimeios no SESI.',
    shows: [
      'Domínio das ferramentas Adobe',
      'Tipografia e diagramação editorial',
      'Senso estético aplicado à comunicação visual'
    ],
    tags: ['InDesign', 'Photoshop', 'Illustrator', 'Identidade visual']
  }
];
