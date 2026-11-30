import type { Project } from './types';

/* Para adicionar links depois: links: [{ label: 'GitHub', href: 'https://...' }] */
export const projects: Project[] = [
  {
    id: 'simad',
    name: 'SIMAD',
    year: '2026',
    kind: 'front-end · QA',
    areas: ['dev', 'design'],
    featured: true,
    summary: 'Sistema de monitoramento e alerta de desastres feito no IFSP com a Defesa Civil de Campo Limpo Paulista.',
    problem: 'A Defesa Civil precisa acompanhar riscos e alertar a população de forma rápida e clara.',
    role: 'Lidero o front-end: desenho as telas, desenvolvo as interfaces com apoio de IA e cuido da qualidade.',
    how: 'Interfaces pensadas para uso sob pressão, com casos de teste e testes manuais a cada entrega.',
    tags: ['Front-end', 'UX/UI', 'QA', 'Casos de teste', 'Desenvolvimento com IA']
  },
  {
    id: 'read4you',
    name: 'READ4YOU.md',
    year: '2025',
    kind: 'IA · automação',
    areas: ['ia', 'dev'],
    img: 'img/projects/read4you.webp',
    summary: 'Gera arquivos README.md automaticamente com IA a partir de repositórios do GitHub.',
    problem: 'Documentar projetos dá trabalho e costuma ficar para depois.',
    role: 'Concepção do produto e desenvolvimento.',
    how: 'Integração com uma API de IA que lê os dados do repositório e escreve a documentação.',
    tags: ['Python', 'API de IA', 'JavaScript', 'Automação']
  },
  {
    id: 'aurora',
    name: 'Aurora',
    year: '2025',
    kind: 'arte generativa',
    areas: ['dev', 'design'],
    img: 'img/projects/aurora.webp',
    summary: 'Experiência sensorial que transforma emoções em cores e sons, em JavaScript puro.',
    problem: 'Explorar como uma interface pode responder a emoções de forma sensorial.',
    role: 'Design e desenvolvimento.',
    how: 'Canvas e Web Audio API geram uma resposta visual e sonora única a cada interação.',
    tags: ['JavaScript', 'Canvas', 'Web Audio API']
  },
  {
    id: 'suavemente',
    name: 'Suave Mente',
    year: '2024',
    kind: 'front-end · UX',
    areas: ['dev', 'design'],
    img: 'img/projects/suavemente.webp',
    summary: 'Plataforma de apoio socioemocional com foco em acolhimento e acessibilidade.',
    problem: 'Pessoas em vulnerabilidade emocional precisam de uma interface que acolha, não que confunda.',
    role: 'Programação da plataforma na empresa júnior do curso técnico.',
    how: 'Decisões de interface guiadas por UX empático e acessibilidade.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UX', 'Acessibilidade']
  },
  {
    id: 'cardfolio',
    name: 'Cardfólio',
    year: '2024',
    kind: 'front-end · design',
    areas: ['dev', 'design'],
    img: 'img/projects/cardfolio.webp',
    summary: 'Apresentação pessoal reimaginada em cards interativos e animados.',
    problem: 'Apresentar habilidades de um jeito memorável.',
    role: 'Design e desenvolvimento.',
    how: 'Cards com animações CSS e microinterações.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Animações']
  },
  {
    id: 'bookredesign',
    name: 'Book Redesign',
    year: '2024',
    kind: 'design editorial',
    areas: ['design'],
    img: 'img/projects/redesign.webp',
    summary: 'Redesign editorial completo de "O Dragão Vermelho", de Thomas Harris.',
    problem: 'Criar uma nova identidade para um clássico do suspense.',
    role: 'Projeto final do Técnico em Multimeios.',
    how: 'Identidade visual, tipografia, paleta e diagramação feitas do zero no InDesign.',
    tags: ['InDesign', 'Photoshop', 'Illustrator', 'Identidade visual']
  }
];
