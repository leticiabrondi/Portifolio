import type { Experience, Education } from './types';
import type { Localize } from '../i18n';

export const experience: Localize<Experience>[] = [
  {
    id: 'bradesco',
    org: 'Bradesco',
    role: { pt: 'Analista de Negócios · Estágio', en: 'Business Analyst · Intern', es: 'Analista de Negocios · Prácticas' },
    team: { pt: 'Squad Estrutural, cluster Portal Corporativo', en: 'Structural Squad, Corporate Portal cluster', es: 'Squad Estructural, cluster Portal Corporativo' },
    place: 'Osasco, SP',
    start: '2026-01',
    summary: {
      pt: 'Faço a ponte entre as áreas de negócio e o time técnico do portal corporativo, a intranet usada pelos funcionários do banco.',
      en: 'I bridge the business areas and the tech team behind the corporate portal, the intranet used by the bank’s employees.',
      es: 'Hago de puente entre las áreas de negocio y el equipo técnico del portal corporativo, la intranet que usan los empleados del banco.'
    },
    points: [
      { pt: 'Levanto requisitos e acompanho as entregas da squad.', en: 'I gather requirements and follow the squad’s deliveries.', es: 'Levanto requisitos y acompaño las entregas de la squad.' },
      { pt: 'Modelo e analiso dados para embasar decisões de produto e medir a performance do canal.', en: 'I model and analyse data to inform product decisions and measure channel performance.', es: 'Modelo y analizo datos para respaldar decisiones de producto y medir el rendimiento del canal.' },
      { pt: 'Treino e faço onboarding de usuários, com foco na adoção do canal digital interno.', en: 'I train and onboard users, focused on adoption of the internal digital channel.', es: 'Capacito y hago el onboarding de usuarios, con foco en la adopción del canal digital interno.' },
      { pt: 'Trabalho com Scrum, no modelo de tribos, clusters e squads, junto aos times de CX, UX, Research e Analytics.', en: 'I work with Scrum in a tribes, clusters and squads model, alongside CX, UX, Research and Analytics teams.', es: 'Trabajo con Scrum, en el modelo de tribus, clusters y squads, junto a los equipos de CX, UX, Research y Analytics.' }
    ],
    tags: [
      { pt: 'Análise de negócios', en: 'Business analysis', es: 'Análisis de negocios' },
      { pt: 'Requisitos', en: 'Requirements', es: 'Requisitos' },
      { pt: 'Análise de dados', en: 'Data analysis', es: 'Análisis de datos' },
      'Power BI', 'SharePoint', 'Scrum'
    ]
  },
  {
    id: 'tds',
    org: 'TDS Informática S/A',
    role: { pt: 'Suporte Técnico · Help Desk · Estágio', en: 'IT Support · Help Desk · Intern', es: 'Soporte Técnico · Help Desk · Prácticas' },
    place: 'Barueri, SP',
    start: '2025-08',
    end: '2025-12',
    summary: {
      pt: 'Suporte técnico de primeiro nível em hardware, software e redes.',
      en: 'First-level technical support for hardware, software and networks.',
      es: 'Soporte técnico de primer nivel en hardware, software y redes.'
    },
    points: [
      { pt: 'Diagnóstico e resolução de incidentes, com registro e acompanhamento de chamados.', en: 'Diagnosed and solved incidents, logging and tracking tickets.', es: 'Diagnóstico y resolución de incidentes, con registro y seguimiento de tickets.' },
      { pt: 'Manutenção preventiva e corretiva e configurações básicas de rede.', en: 'Preventive and corrective maintenance and basic network setup.', es: 'Mantenimiento preventivo y correctivo y configuraciones básicas de red.' }
    ],
    tags: [
      { pt: 'Suporte N1', en: 'L1 support', es: 'Soporte N1' },
      { pt: 'Redes', en: 'Networking', es: 'Redes' },
      { pt: 'Documentação', en: 'Documentation', es: 'Documentación' },
      { pt: 'Atendimento', en: 'Customer service', es: 'Atención al cliente' }
    ]
  }
];

export const education: Localize<Education>[] = [
  {
    title: { pt: 'Tecnologia em Análise e Desenvolvimento de Sistemas', en: 'Associate degree in Systems Analysis and Development', es: 'Tecnología en Análisis y Desarrollo de Sistemas' },
    org: { pt: 'IFSP, Campus Pirituba', en: 'IFSP (Federal Institute of São Paulo), Pirituba', es: 'IFSP, Campus Pirituba' },
    period: '2025 – 2027',
    icon: 'cap'
  },
  {
    title: { pt: 'Ensino Médio com Técnico em Multimeios', en: 'High school with Multimedia technical diploma', es: 'Bachillerato con Técnico en Multimedios' },
    org: { pt: 'SESI, unidade Vila Leopoldina', en: 'SESI, Vila Leopoldina', es: 'SESI, unidad Vila Leopoldina' },
    period: '2022 – 2024',
    icon: 'pen'
  }
];
