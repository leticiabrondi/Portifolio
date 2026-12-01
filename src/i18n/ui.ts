/* Textos de interface nos três idiomas. Conteúdo (experiência, projetos…) fica em src/data. */
import type { T3 } from './index';

export const ui = {
  // página
  metaTitle: { pt: 'Letícia Brondi · IA, Dados e Desenvolvimento', en: 'Letícia Brondi · AI, Data and Development', es: 'Letícia Brondi · IA, Datos y Desarrollo' },
  metaDesc: {
    pt: 'Letícia Brondi: pesquisadora de iniciação científica em IA generativa e PLN (bolsa CNPq), Analista de Negócios no Bradesco e estudante de ADS no IFSP.',
    en: 'Letícia Brondi: undergraduate researcher in generative AI and NLP (CNPq scholarship), Business Analyst intern at Bradesco and Systems Analysis and Development student at IFSP.',
    es: 'Letícia Brondi: investigadora de iniciación científica en IA generativa y PLN (beca CNPq), Analista de Negocios en Bradesco y estudiante de Análisis y Desarrollo de Sistemas en el IFSP.'
  },
  skip: { pt: 'Pular para o conteúdo', en: 'Skip to content', es: 'Saltar al contenido' },

  // navegação
  navHome: { pt: 'Início', en: 'Home', es: 'Inicio' },
  navResearch: { pt: 'Pesquisa', en: 'Research', es: 'Investigación' },
  navCareer: { pt: 'Carreira', en: 'Career', es: 'Carrera' },
  navProjects: { pt: 'Projetos', en: 'Projects', es: 'Proyectos' },
  sectionNav: { pt: 'Ir para a seção', en: 'Go to section', es: 'Ir a la sección' },
  navContact: { pt: 'Contato', en: 'Contact', es: 'Contacto' },
  navSections: { pt: 'Seções', en: 'Sections', es: 'Secciones' },
  navMain: { pt: 'Navegação principal', en: 'Main navigation', es: 'Navegación principal' },
  backHome: { pt: ', voltar ao início', en: ', back to top', es: ', volver al inicio' },
  tourBtn: { pt: 'Fazer o tour guiado', en: 'Take the guided tour', es: 'Hacer el recorrido guiado' },
  tourTitle: { pt: 'Tour guiado', en: 'Guided tour', es: 'Recorrido guiado' },
  a11yBtn: { pt: 'Acessibilidade: contraste, tamanho do texto e mais', en: 'Accessibility: contrast, text size and more', es: 'Accesibilidad: contraste, tamaño del texto y más' },
  themeBtn: { pt: 'Alternar tema', en: 'Toggle theme', es: 'Cambiar tema' },
  cv: { pt: 'Currículo', en: 'Résumé', es: 'Currículum' },
  langLabel: { pt: 'Idioma', en: 'Language', es: 'Idioma' },

  // acessibilidade
  a11y: { pt: 'Acessibilidade', en: 'Accessibility', es: 'Accesibilidad' },
  a11ySub: { pt: 'Ajuste o site do seu jeito. Fica salvo neste navegador.', en: 'Adjust the site your way. Saved in this browser.', es: 'Ajusta el sitio a tu manera. Se guarda en este navegador.' },
  grpText: { pt: 'Texto', en: 'Text', es: 'Texto' },
  grpColors: { pt: 'Cores e tema', en: 'Colors and theme', es: 'Colores y tema' },
  grpMotion: { pt: 'Movimento', en: 'Motion', es: 'Movimiento' },
  a11yClose: { pt: 'Fechar painel de acessibilidade', en: 'Close accessibility panel', es: 'Cerrar panel de accesibilidad' },
  textSize: { pt: 'Tamanho do texto', en: 'Text size', es: 'Tamaño del texto' },
  textSmaller: { pt: 'Diminuir texto', en: 'Decrease text', es: 'Reducir texto' },
  textBigger: { pt: 'Aumentar texto', en: 'Increase text', es: 'Aumentar texto' },
  theme: { pt: 'Tema', en: 'Theme', es: 'Tema' },
  themeSystem: { pt: 'Sistema', en: 'System', es: 'Sistema' },
  themeLight: { pt: 'Claro', en: 'Light', es: 'Claro' },
  themeDark: { pt: 'Escuro', en: 'Dark', es: 'Oscuro' },
  contrast: { pt: 'Alto contraste', en: 'High contrast', es: 'Alto contraste' },
  contrastHint: { pt: 'Cores puras e bordas fortes (contraste 7:1)', en: 'Pure colors and strong borders (7:1 contrast)', es: 'Colores puros y bordes fuertes (contraste 7:1)' },
  legible: { pt: 'Fonte de alta legibilidade', en: 'High-legibility font', es: 'Fuente de alta legibilidad' },
  legibleHint: { pt: 'Atkinson Hyperlegible, criada para baixa visão', en: 'Atkinson Hyperlegible, designed for low vision', es: 'Atkinson Hyperlegible, creada para baja visión' },
  spacing: { pt: 'Espaçamento de texto ampliado', en: 'Wider text spacing', es: 'Espaciado de texto ampliado' },
  spacingHint: { pt: 'Mais espaço entre linhas, letras e palavras', en: 'More space between lines, letters and words', es: 'Más espacio entre líneas, letras y palabras' },
  links: { pt: 'Sublinhar links', en: 'Underline links', es: 'Subrayar enlaces' },
  linksHint: { pt: 'Links identificáveis sem depender de cor', en: 'Links you can spot without relying on color', es: 'Enlaces identificables sin depender del color' },
  motion: { pt: 'Pausar animações', en: 'Pause animations', es: 'Pausar animaciones' },
  motionHint: { pt: 'Remove movimentos e transições', en: 'Removes motion and transitions', es: 'Quita movimientos y transiciones' },
  reset: { pt: 'Restaurar padrão', en: 'Restore defaults', es: 'Restablecer' },
  a11yNote: { pt: 'Também funciona com o zoom do navegador (Ctrl e +) e com leitores de tela.', en: 'Also works with browser zoom (Ctrl and +) and screen readers.', es: 'También funciona con el zoom del navegador (Ctrl y +) y con lectores de pantalla.' },

  // tour
  tourInvite: { pt: 'Convite para o tour', en: 'Tour invitation', es: 'Invitación al recorrido' },
  tourFirst: { pt: 'Primeira vez por aqui?', en: 'First time here?', es: '¿Primera vez por aquí?' },
  tourPitch: { pt: 'Um tour de 30 segundos mostra o essencial.', en: 'A 30-second tour shows the essentials.', es: 'Un recorrido de 30 segundos muestra lo esencial.' },
  tourStart: { pt: 'Fazer o tour', en: 'Take the tour', es: 'Hacer el recorrido' },
  tourLater: { pt: 'Agora não', en: 'Not now', es: 'Ahora no' },
  tourSkip: { pt: 'Pular', en: 'Skip', es: 'Saltar' },
  tourPrev: { pt: 'Voltar', en: 'Back', es: 'Atrás' },
  tourNext: { pt: 'Próximo', en: 'Next', es: 'Siguiente' },

  // início
  photoAlt: { pt: 'Foto de Letícia Brondi, sorrindo, com cabelo cacheado', en: 'Photo of Letícia Brondi smiling, with curly hair', es: 'Foto de Letícia Brondi sonriendo, con el pelo rizado' },
  ctaResearch: { pt: 'Conhecer a pesquisa', en: 'See my research', es: 'Ver mi investigación' },
  ctaProjects: { pt: 'Ver projetos', en: 'See projects', es: 'Ver proyectos' },
  snapTitle: { pt: 'Resumo', en: 'At a glance', es: 'Resumen' },
  factNow: { pt: 'Agora', en: 'Now', es: 'Ahora' },
  factResearch: { pt: 'Pesquisa', en: 'Research', es: 'Investigación' },
  factEdu: { pt: 'Formação', en: 'Education', es: 'Formación' },
  factStack: { pt: 'Stack', en: 'Stack', es: 'Stack' },
  factLangs: { pt: 'Idiomas', en: 'Languages', es: 'Idiomas' },
  factPlace: { pt: 'Local', en: 'Location', es: 'Ubicación' },
  factNowHtml: {
    pt: 'Analista de Negócios (estágio) no <strong>Bradesco</strong>, Portal Corporativo',
    en: 'Business Analyst (intern) at <strong>Bradesco</strong>, Corporate Portal',
    es: 'Analista de Negocios (prácticas) en <strong>Bradesco</strong>, Portal Corporativo'
  },
  factResearchHtml: {
    pt: 'Iniciação científica em <strong>IA generativa e PLN</strong>, bolsa CNPq',
    en: 'Undergraduate research in <strong>generative AI and NLP</strong>, CNPq scholarship',
    es: 'Iniciación científica en <strong>IA generativa y PLN</strong>, beca CNPq'
  },
  factEduHtml: {
    pt: 'ADS no <strong>IFSP Pirituba</strong>, conclusão em 2027',
    en: 'Systems Analysis and Development at <strong>IFSP</strong>, graduating in 2027',
    es: 'Análisis y Desarrollo de Sistemas en el <strong>IFSP</strong>, finalización en 2027'
  },
  coursesMini: {
    pt: '<strong>Aprendizado contínuo</strong> em IA, dados e desenvolvimento, com formação e cursos pelo <strong>IFSP</strong>, <strong>USP</strong> e <strong>SENAI</strong>.',
    en: '<strong>Always learning</strong> in AI, data and development, with my degree and courses at <strong>IFSP</strong>, <strong>USP</strong> and <strong>SENAI</strong>.',
    es: '<strong>Aprendizaje continuo</strong> en IA, datos y desarrollo, con formación y cursos en el <strong>IFSP</strong>, la <strong>USP</strong> y el <strong>SENAI</strong>.'
  },
  downloadCv: { pt: 'Baixar currículo (PDF)', en: 'Download résumé (PDF)', es: 'Descargar currículum (PDF)' },
  newTab: { pt: ' (abre em nova aba)', en: ' (opens in a new tab)', es: ' (se abre en una pestaña nueva)' },

  // pesquisa
  ic: { pt: 'Iniciação científica', en: 'Undergraduate research', es: 'Iniciación científica' },
  scholarship: { pt: 'Bolsa', en: 'Scholarship', es: 'Beca' },
  fundingBadge: { pt: 'Bolsa CNPq', en: 'CNPq scholarship', es: 'Beca CNPq' },
  researchSteps: { pt: 'Etapas da pesquisa', en: 'Research stages', es: 'Etapas de la investigación' },
  advisor: { pt: 'Orientador', en: 'Advisor', es: 'Director' },
  institution: { pt: 'Instituição', en: 'Institution', es: 'Institución' },
  funding: { pt: 'Fomento', en: 'Funding', es: 'Financiación' },
  areas: { pt: 'Áreas', en: 'Fields', es: 'Áreas' },
  researchFacts: { pt: 'Ficha da pesquisa', en: 'Research at a glance', es: 'Ficha de la investigación' },
  whatIsPv: { pt: 'O que é farmacovigilância?', en: 'What is pharmacovigilance?', es: '¿Qué es la farmacovigilancia?' },
  whatIsUnder: { pt: 'O que é subnotificação?', en: 'What is under-reporting?', es: '¿Qué es la subnotificación?' },
  whatIsUnderText: {
    pt: 'É quando uma reação adversa acontece, mas não chega aos canais oficiais. Muita gente não sabe que pode notificar ou só comenta nas redes. Assim, a vigilância deixa de enxergar riscos, e é essa lacuna que a pesquisa quer ajudar a reduzir.',
    en: 'It is when an adverse reaction happens but never reaches official channels. Many people don’t know they can report it or only mention it on social media. Surveillance then misses risks, and that is the gap the research aims to help close.',
    es: 'Es cuando una reacción adversa ocurre, pero no llega a los canales oficiales. Mucha gente no sabe que puede notificar o solo lo comenta en las redes. Así, la vigilancia deja de ver riesgos, y es esa brecha la que la investigación quiere ayudar a reducir.'
  },
  whatIsPvText: {
    pt: 'É a área que acompanha a segurança dos medicamentos depois que eles chegam ao mercado: detecta, avalia e ajuda a prevenir efeitos adversos. É graças a ela que um remédio ganha um alerta novo na bula ou até sai de circulação.',
    en: 'It is the field that tracks the safety of medicines after they reach the market: it detects, assesses and helps prevent adverse effects. It is why a medicine can get a new warning on its label or even be withdrawn.',
    es: 'Es el área que sigue la seguridad de los medicamentos después de que llegan al mercado: detecta, evalúa y ayuda a prevenir efectos adversos. Gracias a ella un medicamento recibe una nueva advertencia en el prospecto o incluso se retira.'
  },

  researchNote: {
    pt: 'Os resultados serão divulgados após a publicação.',
    en: 'Results will be shared after publication.',
    es: 'Los resultados se divulgarán después de la publicación.'
  },

  mainProject: { pt: 'Projeto de extensão', en: 'Extension project', es: 'Proyecto de extensión' },
  detTitle: { pt: 'Teste a ideia: mini detector', en: 'Try the idea: mini detector', es: 'Prueba la idea: mini detector' },
  detLead: {
    pt: 'Escolha um dos relatos abaixo, escritos como alguém escreveria num post. O detector marca o medicamento e o efeito e mostra o termo médico padrão.',
    en: 'Pick one of the posts below, written the way people really write. The detector marks the drug and the effect and shows the standard medical term.',
    es: 'Elige uno de los relatos de abajo, escritos como alguien lo haría en una publicación. El detector marca el medicamento y el efecto y muestra el término médico estándar.'
  },
  detPick: { pt: 'Escolha um relato', en: 'Pick a post', es: 'Elige un relato' },
  detResult: { pt: 'Resultado', en: 'Result', es: 'Resultado' },
  detStructured: { pt: 'Dado estruturado', en: 'Structured data', es: 'Dato estructurado' },
  detNote: {
    pt: 'Demonstração simplificada, feita só para estes três relatos e rodando no seu navegador. Não é o modelo da pesquisa.',
    en: 'Simplified demo, built only for these three posts and running in your browser. It is not the research model.',
    es: 'Demostración simplificada, hecha solo para estos tres relatos, que funciona en tu navegador. No es el modelo de la investigación.'
  },
  simadPitch: {
    pt: 'O SIMAD, Sistema Integrado de Monitoramento e Alerta de Desastres, é um projeto de extensão do IFSP que conecta a Defesa Civil e os moradores de Campo Limpo Paulista. O morador avisa um problema perto de casa e recebe alertas; o agente acompanha os casos no mapa, organiza o atendimento e alerta a população. Lidero o time e o front-end.',
    en: 'SIMAD, the Integrated Disaster Monitoring and Alert System, is an IFSP extension project that connects Civil Defense and the residents of Campo Limpo Paulista. Residents report a problem near home and receive alerts; agents track cases on a map, organize the response and alert the population. I lead the team and the front-end.',
    es: 'SIMAD, Sistema Integrado de Monitoreo y Alerta de Desastres, es un proyecto de extensión del IFSP que conecta a la Defensa Civil con los vecinos de Campo Limpo Paulista. El vecino avisa un problema cerca de casa y recibe alertas; el agente sigue los casos en el mapa, organiza la atención y alerta a la población. Lidero el equipo y el front-end.'
  },
  // carreira
  careerTitle: { pt: 'Dados, produto e pessoas no meu dia a dia', en: 'Data, product and people, every day', es: 'Datos, producto y personas en mi día a día' },
  careerLead: {
    pt: 'Do suporte técnico à análise de negócios em um dos maiores bancos do país, com IA e dados como direção.',
    en: 'From tech support to business analysis at one of Brazil’s largest banks, heading toward AI and data.',
    es: 'Del soporte técnico al análisis de negocios en uno de los mayores bancos de Brasil, con la IA y los datos como rumbo.'
  },
  careerParts: { pt: 'Partes da carreira', en: 'Career sections', es: 'Partes de la carrera' },
  tabExp: { pt: 'Experiência', en: 'Experience', es: 'Experiencia' },
  tabTrail: { pt: 'Trilha e habilidades', en: 'Learning and skills', es: 'Ruta y habilidades' },
  tabEdu: { pt: 'Formação', en: 'Education', es: 'Formación' },
  present: { pt: 'atual', en: 'present', es: 'actual' },
  fullSize: { pt: 'Tamanho real', en: 'Full size', es: 'Tamaño real' },
  detOpen: { pt: 'Testar o mini detector', en: 'Try the mini detector', es: 'Probar el mini detector' },
  detClose: { pt: 'Fechar o detector', en: 'Close the detector', es: 'Cerrar el detector' },
  stepLabel: { pt: 'Etapa', en: 'Stage', es: 'Etapa' },
  prevStep: { pt: 'Etapa anterior', en: 'Previous stage', es: 'Etapa anterior' },
  nextStep: { pt: 'Próxima etapa', en: 'Next stage', es: 'Siguiente etapa' },
  jobMore: { pt: 'Ver atividades e ferramentas', en: 'See activities and tools', es: 'Ver actividades y herramientas' },
  currentJob: { pt: 'Atual', en: 'Current', es: 'Actual' },
  pastJob: { pt: 'Anterior', en: 'Previous', es: 'Anterior' },
  toolsSkills: { pt: 'Ferramentas e competências', en: 'Tools and skills', es: 'Herramientas y competencias' },
  languages: { pt: 'Idiomas', en: 'Languages', es: 'Idiomas' },
  studying: { pt: 'Cursando', en: 'In progress', es: 'Cursando' },

  // trilha
  trailTitle: { pt: 'Trilha de aprendizagem', en: 'Learning path', es: 'Ruta de aprendizaje' },
  trailSub: {
    pt: 'De Python e desenvolvimento em 2024 para IA e Dados em 2026.',
    en: 'From Python and development in 2024 to AI and Data in 2026.',
    es: 'De Python y desarrollo en 2024 a IA y Datos en 2026.'
  },
  trailSummary: { pt: 'Resumo dos cursos', en: 'Course summary', es: 'Resumen de los cursos' },
  courses: { pt: 'cursos', en: 'courses', es: 'cursos' },
  areasCount: { pt: 'áreas', en: 'fields', es: 'áreas' },
  institutions: { pt: 'instituições', en: 'institutions', es: 'instituciones' },
  filterTrail: { pt: 'Filtrar trilha por área', en: 'Filter path by field', es: 'Filtrar ruta por área' },
  all: { pt: 'Todas', en: 'All', es: 'Todas' },
  area: { pt: 'Área', en: 'Field', es: 'Área' },
  skillsOf: { pt: 'Habilidades de', en: 'Skills in', es: 'Habilidades de' },
  skillsByArea: { pt: 'Habilidades por área', en: 'Skills by area', es: 'Habilidades por área' },
  ms2024: { pt: 'Técnico em Multimeios', en: 'Multimedia technical diploma', es: 'Técnico en Multimedios' },
  ms2025: { pt: 'Início no IFSP e na TDS', en: 'Joined IFSP and TDS', es: 'Ingreso al IFSP y a TDS' },
  ms2026: { pt: 'Bradesco e bolsa CNPq', en: 'Bradesco and CNPq scholarship', es: 'Bradesco y beca CNPq' },

  // projetos
  pagination: { pt: 'Páginas de projetos', en: 'Project pages', es: 'Páginas de proyectos' },
  prevPage: { pt: 'Página anterior', en: 'Previous page', es: 'Página anterior' },
  nextPage: { pt: 'Próxima página', en: 'Next page', es: 'Página siguiente' },
  page: { pt: 'Página', en: 'Page', es: 'Página' },
  projTitle: { pt: 'Do problema à entrega', en: 'From problem to delivery', es: 'Del problema a la entrega' },
  projLead: { pt: 'Cada projeto mostra o problema, o meu papel e como fiz.', en: 'Each project shows the problem, my role and how I built it.', es: 'Cada proyecto muestra el problema, mi papel y cómo lo hice.' },
  filterProjects: { pt: 'Filtrar projetos', en: 'Filter projects', es: 'Filtrar proyectos' },
  fAll: { pt: 'Todos', en: 'All', es: 'Todos' },
  fAiData: { pt: 'IA e Dados', en: 'AI and Data', es: 'IA y Datos' },
  fDev: { pt: 'Desenvolvimento', en: 'Development', es: 'Desarrollo' },
  fDesign: { pt: 'Design', en: 'Design', es: 'Diseño' },
  featured: { pt: 'em destaque', en: 'featured', es: 'destacado' },
  caseStudy: { pt: 'Ver projeto', en: 'See project', es: 'Ver proyecto' },
  projectOnGithub: { pt: 'Ver no GitHub', en: 'See on GitHub', es: 'Ver en GitHub' },
  screens: { pt: 'Telas', en: 'Screens', es: 'Pantallas' },
  enlarge: { pt: 'Ampliar', en: 'Enlarge', es: 'Ampliar' },
  closeImage: { pt: 'Fechar imagem', en: 'Close image', es: 'Cerrar imagen' },
  prevImage: { pt: 'Imagem anterior', en: 'Previous image', es: 'Imagen anterior' },
  nextImage: { pt: 'Próxima imagem', en: 'Next image', es: 'Imagen siguiente' },
  ghLive: { pt: 'GitHub ao vivo', en: 'Live on GitHub', es: 'GitHub en vivo' },
  ghTitle: { pt: 'Atividade recente no GitHub', en: 'Recent activity on GitHub', es: 'Actividad reciente en GitHub' },
  ghChart: { pt: 'Commits por período', en: 'Commits per period', es: 'Commits por período' },
  ghRange: { pt: 'Período do gráfico', en: 'Chart range', es: 'Período del gráfico' },
  ghR30: { pt: '30 dias', en: '30 days', es: '30 días' },
  ghR12w: { pt: '12 semanas', en: '12 weeks', es: '12 semanas' },
  ghR12m: { pt: '12 meses', en: '12 months', es: '12 meses' },
  ghTable: { pt: 'Ver dados em tabela', en: 'View data as a table', es: 'Ver datos en tabla' },
  ghPeriod: { pt: 'Período', en: 'Period', es: 'Período' },
  ghLangs: { pt: 'Linguagens em que tenho trabalhado', en: 'Languages I’ve been working with', es: 'Lenguajes con los que he trabajado' },
  ghProfiles: { pt: 'Perfis', en: 'Profiles', es: 'Perfiles' },
  allOnGithub: { pt: 'Ver tudo no GitHub', en: 'See everything on GitHub', es: 'Ver todo en GitHub' },
  closeDetails: { pt: 'Fechar detalhes', en: 'Close details', es: 'Cerrar detalles' },
  screenOf: { pt: 'Tela do projeto', en: 'Screenshot of', es: 'Pantalla del proyecto' },
  problem: { pt: 'Problema', en: 'Problem', es: 'Problema' },
  myRole: { pt: 'Meu papel', en: 'My role', es: 'Mi papel' },
  how: { pt: 'Como', en: 'How', es: 'Cómo' },
  result: { pt: 'Resultado', en: 'Result', es: 'Resultado' },
  tech: { pt: 'Tecnologias', en: 'Technologies', es: 'Tecnologías' },

  // contato
  contactTitle: { pt: 'Vamos conversar?', en: 'Let’s talk', es: '¿Hablamos?' },
  contactLead: {
    pt: 'Estou aberta a vagas júnior em IA, Dados e Desenvolvimento, e a colaborações em pesquisa.',
    en: 'I’m open to junior roles in AI, Data and Development, and to research collaborations.',
    es: 'Estoy abierta a puestos junior en IA, Datos y Desarrollo, y a colaboraciones en investigación.'
  },
  writeEmail: { pt: 'Escrever um e-mail', en: 'Write me an email', es: 'Escribir un correo' },
  orWriteTo: { pt: 'ou use o endereço', en: 'or use the address', es: 'o usa la dirección' },
  mailSubject: { pt: 'Contato pelo seu portfólio', en: 'Reaching out via your portfolio', es: 'Contacto desde tu portafolio' },
  mailBody: { pt: 'Olá, Letícia! Vi seu portfólio e gostaria de conversar sobre ', en: 'Hi Letícia! I saw your portfolio and would like to talk about ', es: '¡Hola, Letícia! Vi tu portafolio y me gustaría hablar sobre ' },
  copyEmail: { pt: 'Copiar e-mail', en: 'Copy email', es: 'Copiar correo' },
  lattes: { pt: 'Currículo Lattes', en: 'Lattes CV', es: 'Currículum Lattes' },
  cvPdf: { pt: 'Currículo PDF', en: 'Résumé PDF', es: 'Currículum PDF' },

  // rodapé
  footerMade: { pt: 'Feito com Astro e TypeScript, testado com Playwright e axe', en: 'Built with Astro and TypeScript, tested with Playwright and axe', es: 'Hecho con Astro y TypeScript, probado con Playwright y axe' },
  printCv: { pt: 'Currículo para impressão', en: 'Printable résumé', es: 'Currículum para imprimir' },

  // currículo
  cvBack: { pt: '← Voltar ao portfólio', en: '← Back to portfolio', es: '← Volver al portafolio' },
  cvDownload: { pt: 'Baixar PDF', en: 'Download PDF', es: 'Descargar PDF' },
  cvActions: { pt: 'Ações', en: 'Actions', es: 'Acciones' },
  cvOf: { pt: 'Currículo de', en: 'Résumé of', es: 'Currículum de' },
  cvResearch: { pt: 'Pesquisa', en: 'Research', es: 'Investigación' },
  cvOngoing: { pt: 'em andamento', en: 'ongoing', es: 'en curso' },
  cvExp: { pt: 'Experiência', en: 'Experience', es: 'Experiencia' },
  cvFeatured: { pt: 'Projeto em destaque', en: 'Featured project', es: 'Proyecto destacado' },
  cvEdu: { pt: 'Formação', en: 'Education', es: 'Formación' },
  cvSkills: { pt: 'Habilidades', en: 'Skills', es: 'Habilidades' },
  cvCourses: { pt: 'Cursos', en: 'Courses', es: 'Cursos' }
} satisfies Record<string, T3>;

/* Textos usados pelos scripts no navegador (vão para a página como JSON). */
export const clientUi = {
  themeToLight: { pt: 'Mudar para tema claro', en: 'Switch to light theme', es: 'Cambiar a tema claro' },
  themeToDark: { pt: 'Mudar para tema escuro', en: 'Switch to dark theme', es: 'Cambiar a tema oscuro' },
  copied: { pt: 'E-mail copiado', en: 'Email copied', es: 'Correo copiado' },
  copyFail: { pt: 'Não deu para copiar. O endereço está no botão.', en: 'Couldn’t copy. The email address is on the button.', es: 'No se pudo copiar. La dirección está en el botón.' },
  stepOf: { pt: 'Passo {i} de {n}', en: 'Step {i} of {n}', es: 'Paso {i} de {n}' },
  finish: { pt: 'Concluir', en: 'Done', es: 'Terminar' },
  next: { pt: 'Próximo', en: 'Next', es: 'Siguiente' },
  projCount: { pt: '{n} projeto(s) em {f}', en: '{n} project(s) in {f}', es: '{n} proyecto(s) en {f}' },
  detDrug: { pt: 'medicamento', en: 'drug', es: 'medicamento' },
  detEffect: { pt: 'efeito', en: 'effect', es: 'efecto' },
  detFound: { pt: '{n} item(ns) encontrado(s)', en: '{n} item(s) found', es: '{n} elemento(s) encontrado(s)' },
  imageOf: { pt: '{name} · {i} de {n}', en: '{name} · {i} of {n}', es: '{name} · {i} de {n}' },
  ghLoading: { pt: 'Buscando no GitHub…', en: 'Fetching from GitHub…', es: 'Buscando en GitHub…' },
  ghLiveNow: { pt: 'Ao vivo', en: 'Live', es: 'En vivo' },
  ghUpdated: { pt: 'Atualizado em {d}', en: 'Updated {d}', es: 'Actualizado el {d}' },
  ghLast: { pt: 'Último commit {t}', en: 'Last commit {t}', es: 'Último commit {t}' },
  ghShown: { pt: 'Mostrando a atividade recente no GitHub', en: 'Showing recent activity on GitHub', es: 'Mostrando la actividad reciente en GitHub' },
  ghChartDay: { pt: 'Commits por dia, últimos 30 dias', en: 'Commits per day, last 30 days', es: 'Commits por día, últimos 30 días' },
  ghChartWeek: { pt: 'Commits por semana, últimas 12 semanas', en: 'Commits per week, last 12 weeks', es: 'Commits por semana, últimas 12 semanas' },
  ghChartMonth: { pt: 'Commits por mês, últimos 12 meses', en: 'Commits per month, last 12 months', es: 'Commits por mes, últimos 12 meses' },
  ghWeekOf: { pt: 'semana de {d}', en: 'week of {d}', es: 'semana del {d}' },
  ghTip: { pt: '{p}: {n} commit(s)', en: '{p}: {n} commit(s)', es: '{p}: {n} commit(s)' },
  ghKpiLast: { pt: 'Último commit', en: 'Last commit', es: 'Último commit' },
  ghKpiPeak: { pt: 'Período mais ativo', en: 'Most active period', es: 'Período más activo' },
  ghNoneRange: { pt: 'Sem commits neste período. Experimente um período maior.', en: 'No commits in this range. Try a longer one.', es: 'Sin commits en este período. Prueba uno más largo.' },
  pageOf: { pt: 'Página {i} de {n}', en: 'Page {i} of {n}', es: 'Página {i} de {n}' },
  fall: { pt: 'todos', en: 'all', es: 'todos' },
  fia: { pt: 'IA e Dados', en: 'AI and Data', es: 'IA y Datos' },
  fdev: { pt: 'Desenvolvimento', en: 'Development', es: 'Desarrollo' },
  fdesign: { pt: 'Design', en: 'Design', es: 'Diseño' },
  t1Title: { pt: 'O essencial num só lugar', en: 'The essentials in one place', es: 'Lo esencial en un solo lugar' },
  t1Text: {
    pt: 'Cargo atual, pesquisa, formação e stack num só lugar, com o currículo em PDF a um toque.',
    en: 'Current role, research, education and stack in one place, with the PDF résumé one tap away.',
    es: 'Puesto actual, investigación, formación y stack en un solo lugar, con el currículum en PDF a un toque.'
  },
  t2Title: { pt: 'Minha pesquisa em IA', en: 'My AI research', es: 'Mi investigación en IA' },
  t2Text: {
    pt: 'Bolsista CNPq no IFSP: treino modelos de linguagem para encontrar reações adversas a medicamentos em posts de redes sociais. Logo abaixo, o SIMAD, meu projeto de extensão.',
    en: 'CNPq scholar at IFSP: I train language models to find adverse drug reactions in social media posts. Right below is SIMAD, my extension project.',
    es: 'Becaria CNPq en el IFSP: entreno modelos de lenguaje para encontrar reacciones adversas a medicamentos en publicaciones de redes sociales. Justo debajo, SIMAD, mi proyecto de extensión.'
  },
  t3Title: { pt: 'Trilha de aprendizagem', en: 'Learning path', es: 'Ruta de aprendizaje' },
  t3Text: {
    pt: 'Cada ponto é um curso, com a cor da área. Dá para ver minha evolução até IA e Dados.',
    en: 'Each dot is a course, colored by field. You can see how I moved toward AI and Data.',
    es: 'Cada punto es un curso, con el color de su área. Se ve mi evolución hacia IA y Datos.'
  },
  t4Title: { pt: 'Vamos conversar?', en: 'Let’s talk', es: '¿Hablamos?' },
  t4Text: {
    pt: 'Baixe meu currículo ou fale comigo por e-mail ou LinkedIn. O botão de acessibilidade, no topo, ajusta contraste e tamanho do texto.',
    en: 'Download my résumé or reach me by email or LinkedIn. The accessibility button at the top adjusts contrast and text size.',
    es: 'Descarga mi currículum o escríbeme por correo o LinkedIn. El botón de accesibilidad, arriba, ajusta el contraste y el tamaño del texto.'
  }
} satisfies Record<string, T3>;
