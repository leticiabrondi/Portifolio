import type { Project } from './types';
import type { Localize } from '../i18n';

/* Para adicionar links depois: links: [{ label: 'GitHub', href: 'https://...' }] */
export const projects: Localize<Project>[] = [
  {
    id: 'simad',
    name: 'SIMAD',
    year: { pt: 'desde 2025', en: 'since 2025', es: 'desde 2025' },
    kind: { pt: 'front-end · liderança', en: 'front-end · leadership', es: 'front-end · liderazgo' },
    areas: ['dev', 'design'],
    img: 'img/projects/simad.webp',
    gallery: [
      {
        src: 'img/projects/simad.webp',
        alt: { pt: 'Página inicial do SIMAD: “Se algo estiver errado perto de você, avise a Defesa Civil.”, com o botão Avisar um problema e a ilustração de um farol.', en: 'SIMAD home page: “If something is wrong near you, tell Civil Defense.”, with the Report a problem button and a lighthouse illustration.', es: 'Página de inicio del SIMAD: “Si algo está mal cerca de ti, avisa a Defensa Civil.”, con el botón Avisar un problema y la ilustración de un faro.' },
        caption: { pt: 'Página inicial: o morador entende o serviço e avisa um problema sem rodeios.', en: 'Home page: residents get the service at a glance and report a problem right away.', es: 'Página de inicio: el vecino entiende el servicio y avisa un problema sin rodeos.' }
      },
      {
        src: 'img/projects/simad-avisar.webp',
        alt: { pt: 'Tela Avisar um problema, etapa 1 de 3, com alerta para ligar 199 em risco à vida e botões grandes para alagamento, deslizamento, árvore caída, casa ou muro em risco, vento forte e outro problema.', en: 'Report a problem screen, step 1 of 3, with a call-199 warning for life-threatening risk and large buttons for flooding, landslide, fallen tree, house or wall at risk, strong wind and other.', es: 'Pantalla Avisar un problema, paso 1 de 3, con aviso para llamar al 199 en riesgo de vida y botones grandes para inundación, deslizamiento, árbol caído, casa o muro en riesgo, viento fuerte y otro problema.' },
        caption: { pt: 'Avisar um problema: 3 passos curtos, com o 199 sempre à vista.', en: 'Report a problem: 3 short steps, with 199 always in sight.', es: 'Avisar un problema: 3 pasos cortos, con el 199 siempre a la vista.' }
      },
      {
        src: 'img/projects/simad-plano.webp',
        alt: { pt: 'Tela Plano da minha família: aviso de que os dados ficam só no aparelho, barra de progresso do plano e lista de itens de preparação, como guardar cópias dos documentos.', en: 'My family plan screen: a note that data stays on the device, a plan progress bar and a checklist of preparation items, such as keeping copies of documents.', es: 'Pantalla Plan de mi familia: aviso de que los datos quedan solo en el dispositivo, barra de progreso del plan y lista de preparación, como guardar copias de los documentos.' },
        caption: { pt: 'Plano da família: preparação em pequenos passos, com os dados guardados só no aparelho.', en: 'Family plan: preparing in small steps, with data kept only on the device.', es: 'Plan de la familia: preparación en pequeños pasos, con los datos guardados solo en el dispositivo.' }
      },
      {
        src: 'img/projects/simad-painel.webp',
        alt: { pt: 'Painel do agente da Defesa Civil com o destaque Pede ação agora, filtro de período e indicadores de ocorrências aguardando análise, críticas em aberto e em atendimento.', en: 'Civil Defense agent dashboard with a Needs action now highlight, a period filter and indicators for reports awaiting review, open critical cases and cases in progress.', es: 'Panel del agente de Defensa Civil con el destaque Requiere acción ahora, filtro de período e indicadores de ocurrencias esperando análisis, críticas abiertas y en atención.' },
        caption: { pt: 'Painel do agente: o que pede ação aparece primeiro.', en: 'Agent dashboard: what needs action comes first.', es: 'Panel del agente: lo que requiere acción aparece primero.' }
      },
      {
        src: 'img/projects/simad-ocorrencias.webp',
        alt: { pt: 'Lista de ocorrências com visões rápidas, busca, filtros de status e urgência e tabela com prioridade de cada caso. Nomes e endereços estão desfocados.', en: 'Report list with quick views, search, status and urgency filters and a table with each case priority. Names and addresses are blurred.', es: 'Lista de ocurrencias con vistas rápidas, búsqueda, filtros de estado y urgencia y tabla con la prioridad de cada caso. Nombres y direcciones están difuminados.' },
        caption: { pt: 'Ocorrências: triagem por urgência e prioridade (dados pessoais desfocados).', en: 'Reports: triage by urgency and priority (personal data blurred).', es: 'Ocurrencias: triaje por urgencia y prioridad (datos personales difuminados).' }
      },
      {
        src: 'img/projects/simad-mapa.webp',
        alt: { pt: 'Mapa de ocorrências com filtros de status, urgência e bairro e marcadores com formas diferentes por urgência: losango, quadrado e círculos. A lista lateral está desfocada.', en: 'Report map with status, urgency and neighbourhood filters and markers shaped by urgency: diamond, square and circles. The side list is blurred.', es: 'Mapa de ocurrencias con filtros de estado, urgencia y barrio y marcadores con formas según la urgencia: rombo, cuadrado y círculos. La lista lateral está difuminada.' },
        caption: { pt: 'Mapa: urgência indicada por forma, não só por cor (lista desfocada).', en: 'Map: urgency shown by shape, not just colour (list blurred).', es: 'Mapa: urgencia indicada por forma, no solo por color (lista difuminada).' }
      }
    ],
    placement: 'pesquisa',
    summary: {
      pt: 'Sistema de monitoramento e alerta de desastres feito no IFSP, que conecta a Defesa Civil e os moradores de Campo Limpo Paulista.',
      en: 'Disaster monitoring and alert system built at IFSP that connects the Civil Defense and the residents of Campo Limpo Paulista.',
      es: 'Sistema de monitoreo y alerta de desastres hecho en el IFSP, que conecta a la Defensa Civil con los vecinos de Campo Limpo Paulista.'
    },
    problem: {
      pt: 'Uma via de mão dupla com dois públicos: a Defesa Civil precisa de um sistema administrativo para acompanhar riscos e alertar a população, e o morador precisa de um canal direto para relatar problemas e receber alertas.',
      en: 'A two-way street with two audiences: Civil Defense needs an admin system to track risks and alert the population, and residents need a direct channel to report problems and receive alerts.',
      es: 'Una vía de doble sentido con dos públicos: la Defensa Civil necesita un sistema administrativo para seguir los riesgos y alertar a la población, y el vecino necesita un canal directo para reportar problemas y recibir alertas.'
    },
    role: {
      pt: 'Lidero o time e o front-end: organizo as entregas, desenho as telas e desenvolvo as interfaces com apoio de IA.',
      en: 'I lead the team and the front-end: I organise deliveries, design the screens and build the interfaces with AI assistance.',
      es: 'Lidero el equipo y el front-end: organizo las entregas, diseño las pantallas y desarrollo las interfaces con apoyo de IA.'
    },
    how: {
      pt: 'Duas frentes pensadas para uso sob pressão: um painel administrativo para o agente e um canal simples para o morador relatar e receber alertas.',
      en: 'Two fronts designed for use under pressure: an admin dashboard for agents and a simple channel for residents to report and receive alerts.',
      es: 'Dos frentes pensados para usarse bajo presión: un panel administrativo para el agente y un canal simple para que el vecino reporte y reciba alertas.'
    },
    tags: [{ pt: 'Liderança de equipe', en: 'Team leadership', es: 'Liderazgo de equipo' }, 'Front-end', 'UX/UI', { pt: 'Desenvolvimento com IA', en: 'AI-assisted development', es: 'Desarrollo con IA' }]
  },
  {
    id: 'read4you',
    name: 'READ4YOU.md',
    year: '2025',
    kind: { pt: 'IA · automação', en: 'AI · automation', es: 'IA · automatización' },
    areas: ['ia', 'dev'],
    img: 'img/projects/read4you.webp',
    summary: {
      pt: 'Gera arquivos README.md automaticamente com IA a partir de repositórios do GitHub.',
      en: 'Automatically writes README.md files with AI from GitHub repositories.',
      es: 'Genera archivos README.md automáticamente con IA a partir de repositorios de GitHub.'
    },
    problem: {
      pt: 'Documentar projetos dá trabalho e costuma ficar para depois.',
      en: 'Documenting projects takes effort and usually gets postponed.',
      es: 'Documentar proyectos da trabajo y suele quedar para después.'
    },
    role: { pt: 'Concepção do produto e desenvolvimento.', en: 'Product concept and development.', es: 'Concepción del producto y desarrollo.' },
    how: {
      pt: 'Integração com uma API de IA que lê os dados do repositório e escreve a documentação.',
      en: 'Integration with an AI API that reads the repository data and writes the documentation.',
      es: 'Integración con una API de IA que lee los datos del repositorio y escribe la documentación.'
    },
    tags: ['Python', { pt: 'API de IA', en: 'AI API', es: 'API de IA' }, 'JavaScript', { pt: 'Automação', en: 'Automation', es: 'Automatización' }]
  },
  {
    id: 'aurora',
    name: 'Aurora',
    year: '2025',
    kind: { pt: 'arte generativa', en: 'generative art', es: 'arte generativo' },
    areas: ['dev', 'design'],
    img: 'img/projects/aurora.webp',
    summary: {
      pt: 'Experiência sensorial que transforma emoções em cores e sons, em JavaScript puro.',
      en: 'A sensory experience that turns emotions into colours and sounds, in plain JavaScript.',
      es: 'Experiencia sensorial que transforma emociones en colores y sonidos, en JavaScript puro.'
    },
    problem: {
      pt: 'Explorar como uma interface pode responder a emoções de forma sensorial.',
      en: 'Exploring how an interface can respond to emotions in a sensory way.',
      es: 'Explorar cómo una interfaz puede responder a emociones de forma sensorial.'
    },
    role: { pt: 'Design e desenvolvimento.', en: 'Design and development.', es: 'Diseño y desarrollo.' },
    how: {
      pt: 'Canvas e Web Audio API geram uma resposta visual e sonora única a cada interação.',
      en: 'Canvas and the Web Audio API create a unique visual and sound response to each interaction.',
      es: 'Canvas y Web Audio API generan una respuesta visual y sonora única en cada interacción.'
    },
    tags: ['JavaScript', 'Canvas', 'Web Audio API']
  },
  {
    id: 'suavemente',
    featured: true,
    name: 'Suave Mente',
    year: '2024',
    kind: 'front-end · UX',
    areas: ['dev', 'design'],
    img: 'img/projects/suavemente.webp',
    summary: {
      pt: 'Plataforma de apoio socioemocional com foco em acolhimento e acessibilidade.',
      en: 'Social-emotional support platform focused on care and accessibility.',
      es: 'Plataforma de apoyo socioemocional con foco en la acogida y la accesibilidad.'
    },
    problem: {
      pt: 'Pessoas em vulnerabilidade emocional precisam de uma interface que acolha, não que confunda.',
      en: 'People in emotional distress need an interface that welcomes them, not one that confuses them.',
      es: 'Las personas en vulnerabilidad emocional necesitan una interfaz que acoja, no que confunda.'
    },
    role: {
      pt: 'Programação da plataforma na empresa júnior do curso técnico.',
      en: 'Built the platform at my technical school’s junior enterprise.',
      es: 'Programación de la plataforma en la empresa júnior del curso técnico.'
    },
    how: {
      pt: 'Decisões de interface guiadas por UX empático e acessibilidade.',
      en: 'Interface decisions guided by empathetic UX and accessibility.',
      es: 'Decisiones de interfaz guiadas por UX empático y accesibilidad.'
    },
    tags: ['HTML', 'CSS', 'JavaScript', 'UX', { pt: 'Acessibilidade', en: 'Accessibility', es: 'Accesibilidad' }]
  },
  {
    id: 'cardfolio',
    name: 'Cardfólio',
    year: '2024',
    kind: 'front-end · design',
    areas: ['dev', 'design'],
    img: 'img/projects/cardfolio.webp',
    summary: {
      pt: 'Apresentação pessoal reimaginada em cards interativos e animados.',
      en: 'A personal introduction reimagined as interactive, animated cards.',
      es: 'Presentación personal reinventada en tarjetas interactivas y animadas.'
    },
    problem: { pt: 'Apresentar habilidades de um jeito memorável.', en: 'Presenting skills in a memorable way.', es: 'Presentar habilidades de forma memorable.' },
    role: { pt: 'Design e desenvolvimento.', en: 'Design and development.', es: 'Diseño y desarrollo.' },
    how: { pt: 'Cards com animações CSS e microinterações.', en: 'Cards with CSS animations and micro-interactions.', es: 'Tarjetas con animaciones CSS y microinteracciones.' },
    tags: ['HTML', 'CSS', 'JavaScript', { pt: 'Animações', en: 'Animation', es: 'Animaciones' }]
  },
  {
    id: 'bookredesign',
    name: 'Book Redesign',
    year: '2024',
    kind: { pt: 'design editorial', en: 'editorial design', es: 'diseño editorial' },
    areas: ['design'],
    img: 'img/projects/redesign.webp',
    summary: {
      pt: 'Redesign editorial completo de "O Dragão Vermelho", de Thomas Harris.',
      en: 'Complete editorial redesign of Thomas Harris’s "Red Dragon".',
      es: 'Rediseño editorial completo de "El dragón rojo", de Thomas Harris.'
    },
    problem: { pt: 'Criar uma nova identidade para um clássico do suspense.', en: 'Creating a new identity for a thriller classic.', es: 'Crear una nueva identidad para un clásico del suspense.' },
    role: { pt: 'Projeto final do Técnico em Multimeios.', en: 'Final project of my Multimedia technical diploma.', es: 'Proyecto final del Técnico en Multimedios.' },
    how: {
      pt: 'Identidade visual, tipografia, paleta e diagramação feitas do zero no InDesign.',
      en: 'Visual identity, typography, palette and layout made from scratch in InDesign.',
      es: 'Identidad visual, tipografía, paleta y maquetación hechas desde cero en InDesign.'
    },
    tags: ['InDesign', 'Photoshop', 'Illustrator', { pt: 'Identidade visual', en: 'Visual identity', es: 'Identidad visual' }]
  }
];
