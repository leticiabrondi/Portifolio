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
      { pt: 'Levanto requisitos e acompanho as entregas da squad, com Scrum no modelo de tribos, clusters e squads.', en: 'I gather requirements and follow the squad’s deliveries, using Scrum in a tribes, clusters and squads model.', es: 'Levanto requisitos y acompaño las entregas de la squad, con Scrum en el modelo de tribus, clusters y squads.' },
      { pt: 'Modelo e analiso dados para embasar decisões de produto e medir a performance do canal.', en: 'I model and analyse data to inform product decisions and measure channel performance.', es: 'Modelo y analizo datos para respaldar decisiones de producto y medir el rendimiento del canal.' },
      { pt: 'Trabalho no ecossistema Microsoft: SharePoint Online e On-Premises, Power Automate e ambiente Azure.', en: 'I work across the Microsoft stack: SharePoint Online and On-Premises, Power Automate and Azure.', es: 'Trabajo en el ecosistema Microsoft: SharePoint Online y On-Premises, Power Automate y entorno Azure.' },
      { pt: 'Treino usuários e apoio a validação das entregas, junto aos times de CX, UX, Research e Analytics.', en: 'I train users and help validate deliveries, alongside the CX, UX, Research and Analytics teams.', es: 'Capacito a usuarios y apoyo la validación de las entregas, junto a los equipos de CX, UX, Research y Analytics.' }
    ],
    tags: [
      { pt: 'Análise de negócios', en: 'Business analysis', es: 'Análisis de negocios' },
      { pt: 'Requisitos', en: 'Requirements', es: 'Requisitos' },
      { pt: 'Análise de dados', en: 'Data analysis', es: 'Análisis de datos' },
      'Power BI', 'SharePoint Online', 'SharePoint On-Premises', 'Power Automate', 'Azure', 'Scrum'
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
      pt: 'Suporte técnico de primeiro nível: a base que me ensinou a ouvir o usuário antes de resolver.',
      en: 'First-level technical support: the groundwork that taught me to listen to users before solving.',
      es: 'Soporte técnico de primer nivel: la base que me enseñó a escuchar al usuario antes de resolver.'
    },
    points: [
      { pt: 'Atendi usuários em problemas de hardware, software e redes, com comunicação direta e clara.', en: 'Helped users with hardware, software and network issues, with clear, direct communication.', es: 'Atendí a usuarios en problemas de hardware, software y redes, con comunicación directa y clara.' },
      { pt: 'Diagnostiquei e resolvi incidentes, documentando os chamados para garantir agilidade e rastreabilidade.', en: 'Diagnosed and solved incidents, documenting tickets for speed and traceability.', es: 'Diagnostiqué y resolví incidentes, documentando los tickets para garantizar agilidad y trazabilidad.' },
      { pt: 'Fiz manutenção preventiva e corretiva e configurações básicas de rede.', en: 'Did preventive and corrective maintenance and basic network setup.', es: 'Hice mantenimiento preventivo y correctivo y configuraciones básicas de red.' },
      { pt: 'Usei lógica e análise técnica para resolver problemas em equipe, em ambiente corporativo.', en: 'Applied logic and technical analysis to solve problems as a team in a corporate setting.', es: 'Apliqué lógica y análisis técnico para resolver problemas en equipo, en un entorno corporativo.' }
    ],
    tags: [
      { pt: 'Suporte N1', en: 'L1 support', es: 'Soporte N1' },
      { pt: 'Análise técnica', en: 'Technical analysis', es: 'Análisis técnico' },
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
    period: { pt: '2025 – 2027 (previsão)', en: '2025 – 2027 (expected)', es: '2025 – 2027 (previsto)' },
    icon: 'cap',
    current: true
  },
  {
    title: { pt: 'Ensino Médio com Técnico em Multimeios', en: 'High school with Multimedia technical diploma', es: 'Bachillerato con Técnico en Multimedios' },
    org: { pt: 'SESI, unidade Vila Leopoldina', en: 'SESI, Vila Leopoldina', es: 'SESI, unidad Vila Leopoldina' },
    period: '2022 – 2024',
    icon: 'pen'
  }
];
