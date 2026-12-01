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
        title: { pt: 'Página inicial', en: 'Home page', es: 'Página de inicio' },
        caption: { pt: 'Tela inicial. Explica o que é o SIMAD e leva direto para avisar um problema ou ligar 199.', en: 'Home screen. Explains what SIMAD is and leads straight to reporting a problem or calling 199.', es: 'Pantalla inicial. Explica qué es el SIMAD y lleva directo a avisar un problema o llamar al 199.' },
        alt: { pt: 'Página inicial do SIMAD: “Se algo estiver errado perto de você, avise a Defesa Civil.”, com o botão Avisar um problema e a ilustração de um farol.', en: 'SIMAD home page: “If something is wrong near you, tell Civil Defense.”, with the Report a problem button and a lighthouse illustration.', es: 'Página de inicio del SIMAD: “Si algo está mal cerca de ti, avisa a Defensa Civil.”, con el botón Avisar un problema y la ilustración de un faro.' }
      },
      {
        src: 'img/projects/simad-avisar.webp',
        title: { pt: 'Avisar um problema', en: 'Report a problem', es: 'Avisar un problema' },
        caption: { pt: 'Avisar um problema. O morador escolhe o tipo, informa o local e envia, em 3 passos.', en: 'Report a problem. Residents pick the type, add the location and send it, in 3 steps.', es: 'Avisar un problema. El vecino elige el tipo, indica el lugar y envía, en 3 pasos.' },
        alt: { pt: 'Tela Avisar um problema, etapa 1 de 3, com alerta para ligar 199 e botões grandes para alagamento, deslizamento, árvore caída, casa ou muro em risco, vento forte e outro problema.', en: 'Report a problem screen, step 1 of 3, with a call-199 warning and large buttons for flooding, landslide, fallen tree, house or wall at risk, strong wind and other.', es: 'Pantalla Avisar un problema, paso 1 de 3, con aviso para llamar al 199 y botones grandes para inundación, deslizamiento, árbol caído, casa o muro en riesgo, viento fuerte y otro.' }
      },
      {
        src: 'img/projects/simad-plano.webp',
        title: { pt: 'Plano da família', en: 'Family plan', es: 'Plan de la familia' },
        caption: { pt: 'Plano da família. Um passo a passo para a família se preparar antes de uma emergência.', en: 'Family plan. A step-by-step guide for families to get ready before an emergency.', es: 'Plan familiar. Un paso a paso para que la familia se prepare antes de una emergencia.' },
        alt: { pt: 'Tela Plano da minha família: aviso de que os dados ficam só no aparelho, barra de progresso e lista de itens de preparação, como guardar cópias dos documentos.', en: 'My family plan screen: a note that data stays on the device, a progress bar and a preparation checklist, such as keeping copies of documents.', es: 'Pantalla Plan de mi familia: aviso de que los datos quedan solo en el dispositivo, barra de progreso y lista de preparación, como guardar copias de los documentos.' }
      },
      {
        src: 'img/projects/simad-painel.webp',
        title: { pt: 'Painel do agente', en: 'Agent dashboard', es: 'Panel del agente' },
        caption: { pt: 'Painel do agente. Mostra o que precisa de atenção agora e dá acesso rápido às ações do dia.', en: 'Agent dashboard. Shows what needs attention now and gives quick access to the day’s actions.', es: 'Panel del agente. Muestra lo que necesita atención ahora y da acceso rápido a las acciones del día.' },
        alt: { pt: 'Painel do agente da Defesa Civil com o destaque Pede ação agora, filtro de período e indicadores de ocorrências.', en: 'Civil Defense agent dashboard with a Needs action now highlight, a period filter and report indicators.', es: 'Panel del agente de Defensa Civil con el destaque Requiere acción ahora, filtro de período e indicadores de ocurrencias.' }
      },
      {
        src: 'img/projects/simad-ocorrencias.webp',
        title: { pt: 'Ocorrências', en: 'Reports', es: 'Ocurrencias' },
        caption: { pt: 'Ocorrências. A lista de casos recebidos, com busca e filtros para o agente organizar o atendimento. Dados desfocados.', en: 'Reports. The list of incoming cases, with search and filters so agents can organise the response. Data blurred.', es: 'Ocurrencias. La lista de casos recibidos, con búsqueda y filtros para organizar la atención. Datos difuminados.' },
        alt: { pt: 'Lista de ocorrências com visões rápidas, busca, filtros de status e urgência e tabela com a prioridade de cada caso. Nomes e endereços estão desfocados.', en: 'Report list with quick views, search, status and urgency filters and a table with each case priority. Names and addresses are blurred.', es: 'Lista de ocurrencias con vistas rápidas, búsqueda, filtros de estado y urgencia y tabla con la prioridad de cada caso. Nombres y direcciones están difuminados.' }
      },
      {
        src: 'img/projects/simad-mapa.webp',
        title: { pt: 'Mapa de ocorrências', en: 'Report map', es: 'Mapa de ocurrencias' },
        caption: { pt: 'Mapa. Mostra onde estão os casos na cidade e a urgência de cada um. Dados desfocados.', en: 'Map. Shows where cases are in the city and how urgent each one is. Data blurred.', es: 'Mapa. Muestra dónde están los casos en la ciudad y la urgencia de cada uno. Datos difuminados.' },
        alt: { pt: 'Mapa de ocorrências com filtros de status, urgência e bairro e marcadores com formas diferentes por urgência. A lista lateral está desfocada.', en: 'Report map with status, urgency and neighbourhood filters and markers shaped by urgency. The side list is blurred.', es: 'Mapa de ocurrencias con filtros de estado, urgencia y barrio y marcadores con formas según la urgencia. La lista lateral está difuminada.' }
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
    gallery: [
      {
        src: 'img/projects/read4you.webp',
        title: { pt: 'Identidade visual e prévia do README', en: 'Visual identity and README preview', es: 'Identidad visual y vista previa del README' },
        caption: { pt: 'Guia de estilo. Cores, fontes e a prévia do README que a ferramenta gera.', en: 'Style guide. Colours, fonts and a preview of the README the tool generates.', es: 'Guía de estilo. Colores, fuentes y la vista previa del README que genera la herramienta.' },
        alt: { pt: 'Página do READ4YOU.md com testes de fundo e fonte em verde e roxo e uma prévia em fundo escuro do README gerado.', en: 'READ4YOU.md page with background and font tests in green and purple and a dark preview of the generated README.', es: 'Página de READ4YOU.md con pruebas de fondo y fuente en verde y morado y una vista previa oscura del README generado.' }
      }
    ],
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
    gallery: [
      {
        src: 'img/projects/aurora.webp',
        title: { pt: 'Escolha da emoção', en: 'Choosing an emotion', es: 'Elección de la emoción' },
        caption: { pt: 'Tela principal. A pessoa escolhe a emoção do momento e a interface muda de cor e som.', en: 'Main screen. People pick how they feel and the interface changes colour and sound.', es: 'Pantalla principal. La persona elige la emoción del momento y la interfaz cambia de color y sonido.' },
        alt: { pt: 'Tela do Aurora: cartão branco com o título Aurora, o texto “Escolha sua emoção do momento e se transforme.”, uma lista de emoções e o botão Transformar.', en: 'Aurora screen: white card with the title Aurora, the text “Choose your emotion and transform.”, an emotion list and the Transform button.', es: 'Pantalla de Aurora: tarjeta blanca con el título Aurora, el texto “Elige tu emoción del momento y transfórmate.”, una lista de emociones y el botón Transformar.' }
      }
    ],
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
    gallery: [
      {
        src: 'img/projects/suavemente.webp',
        title: { pt: 'Página inicial acolhedora', en: 'A welcoming home page', es: 'Página de inicio acogedora' },
        caption: { pt: 'Página inicial. Apresenta o projeto com linguagem acolhedora e um convite para começar.', en: 'Home page. Introduces the project in a welcoming tone with an invitation to begin.', es: 'Página inicial. Presenta el proyecto con un lenguaje acogedor y una invitación para empezar.' },
        alt: { pt: 'Página inicial do Suave Mente com menu, o título “Seja bem-vindo!”, texto de boas-vindas, o botão Inicie a sua jornada e ilustrações de pessoas cuidando da mente.', en: 'Suave Mente home page with menu, the title “Welcome!”, a welcome text, the Start your journey button and illustrations of people caring for their minds.', es: 'Página de inicio de Suave Mente con menú, el título “¡Bienvenido!”, texto de bienvenida, el botón Inicia tu camino e ilustraciones de personas cuidando la mente.' }
      }
    ],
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
    gallery: [
      {
        src: 'img/projects/cardfolio.webp',
        title: { pt: 'Card de apresentação', en: 'Intro card', es: 'Tarjeta de presentación' },
        caption: { pt: 'Cartão interativo. A pessoa escolhe uma área e vê as habilidades daquela área.', en: 'Interactive card. People pick an area and see the skills in it.', es: 'Tarjeta interactiva. La persona elige un área y ve las habilidades de esa área.' },
        alt: { pt: 'Cardfólio em fundo azul-escuro: abas Front-End, Design e Python, ícones de redes e um card com foto, nome Letícia Brondi e instruções de uso.', en: 'Cardfólio on a dark blue background: Front-End, Design and Python tabs, social icons and a card with photo, the name Letícia Brondi and usage hints.', es: 'Cardfólio en fondo azul oscuro: pestañas Front-End, Design y Python, íconos de redes y una tarjeta con foto, el nombre Letícia Brondi e instrucciones de uso.' }
      }
    ],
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
    gallery: [
      {
        src: 'img/projects/redesign.webp',
        title: { pt: 'Capa, lombada e contracapa', en: 'Front cover, spine and back cover', es: 'Portada, lomo y contraportada' },
        caption: { pt: 'Capa e contracapa do livro.', en: 'Front and back cover of the book.', es: 'Portada y contraportada del libro.' },
        alt: { pt: 'Mockup do livro O Dragão Vermelho aberto, com capa vermelho-escura, título desenhado à mão, lombada e contracapa com sinopse sobre um padrão de dentes.', en: 'Mockup of the open book Red Dragon, with a dark red cover, hand-drawn title, spine and back cover with a synopsis over a teeth pattern.', es: 'Mockup del libro abierto El Dragón Rojo, con portada rojo oscuro, título dibujado a mano, lomo y contraportada con sinopsis sobre un patrón de dientes.' }
      }
    ],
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
