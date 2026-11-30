import type { Experience } from './types';

export const experience: Experience[] = [
  {
    id: 'bradesco',
    org: 'Bradesco',
    role: 'Analista de Negócios · Estágio',
    team: 'Squad Estrutural, cluster Portal Corporativo',
    place: 'Osasco, SP',
    start: '2026-01',
    summary:
      'Faço a ponte entre as áreas de negócio e o time técnico do portal corporativo, a intranet usada pelos funcionários do banco.',
    points: [
      'Levantamento de requisitos e acompanhamento de entregas da squad.',
      'Modelagem e análise de dados para embasar decisões de produto e avaliar a performance do canal.',
      'Treinamento e onboarding de usuários, com foco em adoção do canal digital interno.',
      'Melhoria da experiência digital dos colaboradores junto aos times de CX, UX, Research e Analytics.'
    ],
    tags: ['Análise de negócios', 'Requisitos', 'Análise de dados', 'Power BI', 'SharePoint Online e On-Premises', 'Ágil']
  },
  {
    id: 'tds',
    org: 'TDS Informática S/A',
    role: 'Suporte Técnico · Help Desk · Estágio',
    place: 'Barueri, SP',
    start: '2025-08',
    end: '2025-12',
    summary: 'Suporte técnico de primeiro nível em hardware, software e redes.',
    points: [
      'Diagnóstico e resolução de incidentes com registro e acompanhamento de chamados.',
      'Manutenção preventiva e corretiva e configurações básicas de rede.'
    ],
    tags: ['Suporte N1', 'Redes', 'Documentação', 'Atendimento']
  }
];

export const education = [
  { title: 'Tecnologia em Análise e Desenvolvimento de Sistemas', org: 'IFSP, Campus Pirituba', period: '2025 – 2027', icon: 'cap' },
  // CONFIRMAR: LinkedIn diz SENAI São Paulo, currículo diz SESI
  { title: 'Ensino Médio com Técnico em Multimeios', org: 'SESI e SENAI São Paulo', period: '2022 – 2024', icon: 'pen' }
];
