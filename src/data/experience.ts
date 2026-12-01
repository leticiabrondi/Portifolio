import type { Experience, Education } from './types';
import type { Localize } from '../i18n';

export const experience: Localize<Experience>[] = [
  {
    id: 'bradesco',
    org: 'Bradesco',
    role: { pt: 'Analista de Negócios · Estágio', en: 'Business Analyst · Intern', es: 'Analista de Negocios · Prácticas' },
    team: { pt: 'Squad Estrutural, cluster Portal Corporativo', en: 'Structural Squad, Corporate Portal cluster', es: 'Squad Estructural, cluster Portal Corporativo' },
    start: '2026-01',
    summary: {
      pt: 'Faço a ponte entre as áreas de negócio e o time técnico do portal corporativo, a intranet usada pelos funcionários do banco.',
      en: 'I bridge the business areas and the tech team behind the corporate portal, the intranet used by the bank’s employees.',
      es: 'Hago de puente entre las áreas de negocio y el equipo técnico del portal corporativo, la intranet que usan los empleados del banco.'
    },
    points: [
      { pt: 'Levanto requisitos e acompanho as entregas da squad, em Scrum.', en: 'I gather requirements and follow the squad’s deliveries, using Scrum.', es: 'Levanto requisitos y acompaño las entregas de la squad, con Scrum.' },
      { pt: 'Modelo e analiso dados para embasar decisões de produto e medir a performance do canal.', en: 'I model and analyze data to inform product decisions and measure channel performance.', es: 'Modelo y analizo datos para respaldar decisiones de producto y medir el rendimiento del canal.' },
      { pt: 'Automatizo rotinas com Python: Selenium para tarefas repetitivas no navegador e Pandas para tratar e organizar dados.', en: 'I automate routines with Python: Selenium for repetitive browser tasks and Pandas to clean and organize data.', es: 'Automatizo rutinas con Python: Selenium para tareas repetitivas en el navegador y Pandas para tratar y organizar datos.' },
      { pt: 'Atuo com SharePoint Online e On-Premises e apoio a validação e o treinamento com CX, UX, Research e Analytics.', en: 'I work with SharePoint Online and On-Premises and support validation and training with CX, UX, Research and Analytics.', es: 'Trabajo con SharePoint Online y On-Premises y apoyo la validación y la capacitación con CX, UX, Research y Analytics.' }
    ],
    tags: [
      { pt: 'Análise de negócios', en: 'Business analysis', es: 'Análisis de negocios' },
      { pt: 'Requisitos', en: 'Requirements', es: 'Requisitos' },
      { pt: 'Análise de dados', en: 'Data analysis', es: 'Análisis de datos' },
      'Python', 'Pandas', 'Selenium', 'Power BI', 'SharePoint Online', 'SharePoint On-Premises', 'Scrum'
    ]
  },
  {
    id: 'tds',
    org: 'TDS Informática S/A',
    role: { pt: 'Suporte Técnico · Help Desk · Estágio', en: 'IT Support · Help Desk · Intern', es: 'Soporte Técnico · Help Desk · Prácticas' },
    start: '2025-08',
    end: '2025-12',
    summary: {
      pt: 'Suporte técnico de primeiro nível: a base que me ensinou a ouvir o usuário antes de resolver.',
      en: 'First-level technical support: the groundwork that taught me to listen to users before solving.',
      es: 'Soporte técnico de primer nivel: la base que me enseñó a escuchar al usuario antes de resolver.'
    },
    points: [
      { pt: 'Atendi usuários em problemas de hardware, software e redes.', en: 'Helped users with hardware, software and network issues.', es: 'Atendí a usuarios en problemas de hardware, software y redes.' },
      { pt: 'Diagnostiquei e resolvi incidentes, documentando os chamados para dar rastreabilidade.', en: 'Diagnosed and solved incidents, documenting tickets for traceability.', es: 'Diagnostiqué y resolví incidentes, documentando los tickets para dar trazabilidad.' },
      { pt: 'Fiz manutenção preventiva e corretiva e configurações básicas de rede.', en: 'Did preventive and corrective maintenance and basic network setup.', es: 'Hice mantenimiento preventivo y correctivo y configuraciones básicas de red.' }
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
