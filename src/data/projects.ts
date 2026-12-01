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
        caption: { pt: 'A primeira tela responde em uma frase o que o SIMAD faz e para quem. O botão Avisar um problema vem em destaque e o 199 fica sempre visível, porque quem chega aqui pode estar com pressa ou assustado.', en: 'The first screen says in one sentence what SIMAD does and who it is for. Report a problem stands out and 199 is always visible, because people may arrive in a hurry or scared.', es: 'La primera pantalla dice en una frase qué hace el SIMAD y para quién. Avisar un problema está destacado y el 199 siempre visible, porque quien llega puede tener prisa o miedo.' },
        alt: { pt: 'Página inicial do SIMAD: “Se algo estiver errado perto de você, avise a Defesa Civil.”, com o botão Avisar um problema e a ilustração de um farol.', en: 'SIMAD home page: “If something is wrong near you, tell Civil Defense.”, with the Report a problem button and a lighthouse illustration.', es: 'Página de inicio del SIMAD: “Si algo está mal cerca de ti, avisa a Defensa Civil.”, con el botón Avisar un problema y la ilustración de un faro.' }
      },
      {
        src: 'img/projects/simad-avisar.webp',
        title: { pt: 'Avisar um problema', en: 'Report a problem', es: 'Avisar un problema' },
        caption: { pt: 'O relato é dividido em 3 passos curtos, com barra de progresso. Os tipos de problema viram botões grandes com ícone, que funcionam bem no celular e para quem lê com dificuldade. Antes de tudo, um aviso lembra de ligar 199 se houver risco à vida.', en: 'The report is split into 3 short steps with a progress bar. Problem types are large icon buttons that work well on phones and for people who struggle to read. First of all, a notice reminds people to call 199 if a life is at risk.', es: 'El relato se divide en 3 pasos cortos con barra de progreso. Los tipos de problema son botones grandes con ícono, cómodos en el celular y para quien lee con dificultad. Antes de todo, un aviso recuerda llamar al 199 si hay riesgo de vida.' },
        alt: { pt: 'Tela Avisar um problema, etapa 1 de 3, com alerta para ligar 199 e botões grandes para alagamento, deslizamento, árvore caída, casa ou muro em risco, vento forte e outro problema.', en: 'Report a problem screen, step 1 of 3, with a call-199 warning and large buttons for flooding, landslide, fallen tree, house or wall at risk, strong wind and other.', es: 'Pantalla Avisar un problema, paso 1 de 3, con aviso para llamar al 199 y botones grandes para inundación, deslizamiento, árbol caído, casa o muro en riesgo, viento fuerte y otro.' }
      },
      {
        src: 'img/projects/simad-plano.webp',
        title: { pt: 'Plano da família', en: 'Family plan', es: 'Plan de la familia' },
        caption: { pt: 'Prevenção também é parte do produto. O plano mostra o progresso e sugere sempre o próximo passo, para não assustar. Os dados ficam só no aparelho, e a tela avisa isso logo no topo.', en: 'Prevention is part of the product too. The plan shows progress and always suggests the next step, so it never feels overwhelming. Data stays on the device, and the screen says so right at the top.', es: 'La prevención también es parte del producto. El plan muestra el progreso y siempre sugiere el próximo paso, para no abrumar. Los datos quedan solo en el dispositivo, y la pantalla lo dice arriba.' },
        alt: { pt: 'Tela Plano da minha família: aviso de que os dados ficam só no aparelho, barra de progresso e lista de itens de preparação, como guardar cópias dos documentos.', en: 'My family plan screen: a note that data stays on the device, a progress bar and a preparation checklist, such as keeping copies of documents.', es: 'Pantalla Plan de mi familia: aviso de que los datos quedan solo en el dispositivo, barra de progreso y lista de preparación, como guardar copias de los documentos.' }
      },
      {
        src: 'img/projects/simad-painel.webp',
        title: { pt: 'Painel do agente', en: 'Agent dashboard', es: 'Panel del agente' },
        caption: { pt: 'Do outro lado, o agente vê primeiro o que pede ação agora, com o tempo de espera. Os indicadores vêm depois, e os atalhos para triar a fila, registrar ocorrência e emitir alerta ficam no topo.', en: 'On the other side, the agent first sees what needs action now, with waiting time. Indicators come after, and shortcuts to triage the queue, log a report and send an alert sit at the top.', es: 'Del otro lado, el agente ve primero lo que requiere acción ahora, con el tiempo de espera. Los indicadores vienen después, y los atajos para triar la cola, registrar ocurrencias y emitir alertas están arriba.' },
        alt: { pt: 'Painel do agente da Defesa Civil com o destaque Pede ação agora, filtro de período e indicadores de ocorrências.', en: 'Civil Defense agent dashboard with a Needs action now highlight, a period filter and report indicators.', es: 'Panel del agente de Defensa Civil con el destaque Requiere acción ahora, filtro de período e indicadores de ocurrencias.' }
      },
      {
        src: 'img/projects/simad-ocorrencias.webp',
        title: { pt: 'Ocorrências', en: 'Reports', es: 'Ocurrencias' },
        caption: { pt: 'A lista junta visões rápidas, como críticas abertas e sem responsável, com busca e filtros. Cada caso mostra urgência, status e por que está naquela prioridade. Nomes e endereços estão desfocados nesta imagem.', en: 'The list combines quick views, such as open critical cases and unassigned ones, with search and filters. Each case shows urgency, status and why it has that priority. Names and addresses are blurred in this image.', es: 'La lista une vistas rápidas, como críticas abiertas y sin responsable, con búsqueda y filtros. Cada caso muestra urgencia, estado y por qué tiene esa prioridad. Nombres y direcciones están difuminados en esta imagen.' },
        alt: { pt: 'Lista de ocorrências com visões rápidas, busca, filtros de status e urgência e tabela com a prioridade de cada caso. Nomes e endereços estão desfocados.', en: 'Report list with quick views, search, status and urgency filters and a table with each case priority. Names and addresses are blurred.', es: 'Lista de ocurrencias con vistas rápidas, búsqueda, filtros de estado y urgencia y tabla con la prioridad de cada caso. Nombres y direcciones están difuminados.' }
      },
      {
        src: 'img/projects/simad-mapa.webp',
        title: { pt: 'Mapa de ocorrências', en: 'Report map', es: 'Mapa de ocurrencias' },
        caption: { pt: 'O mapa mostra onde os casos se concentram. A urgência aparece pela forma do marcador (losango, quadrado, círculo), e não só pela cor, para quem não distingue cores. A lista ao lado está desfocada nesta imagem.', en: 'The map shows where cases cluster. Urgency is shown by marker shape (diamond, square, circle), not just colour, for people who can’t tell colours apart. The side list is blurred in this image.', es: 'El mapa muestra dónde se concentran los casos. La urgencia se indica por la forma del marcador (rombo, cuadrado, círculo), no solo por el color, para quien no distingue colores. La lista lateral está difuminada en esta imagen.' },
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
        caption: { pt: 'Antes do código, testei cores e fontes pensando em quem lê documentação técnica: mono para código, contraste alto e uma prévia do README gerado, para a pessoa ver o resultado antes de usar.', en: 'Before coding, I tested colours and fonts with documentation readers in mind: mono for code, high contrast and a preview of the generated README, so people see the result before using it.', es: 'Antes del código, probé colores y fuentes pensando en quien lee documentación técnica: mono para código, alto contraste y una vista previa del README generado, para ver el resultado antes de usarlo.' },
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
        caption: { pt: 'Uma tela só, com uma pergunta e uma ação. Tons suaves e poucos elementos deixam a pessoa à vontade para escolher a emoção do momento e ver a interface se transformar em cores e sons.', en: 'A single screen with one question and one action. Soft tones and few elements let people comfortably pick their current emotion and watch the interface turn into colours and sounds.', es: 'Una sola pantalla, con una pregunta y una acción. Tonos suaves y pocos elementos dejan a la persona cómoda para elegir la emoción del momento y ver la interfaz transformarse en colores y sonidos.' },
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
        caption: { pt: 'Para um tema sensível como saúde mental, a página recebe a pessoa com linguagem calma, ilustrações e verde suave. Há um único convite claro, Inicie a sua jornada, para não sobrecarregar quem chega fragilizado.', en: 'For a sensitive topic like mental health, the page welcomes people with calm language, illustrations and soft green. There is one clear invitation, Start your journey, so people who arrive vulnerable aren’t overwhelmed.', es: 'Para un tema sensible como la salud mental, la página recibe a la persona con lenguaje tranquilo, ilustraciones y verde suave. Hay una sola invitación clara, Inicia tu camino, para no abrumar a quien llega frágil.' },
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
        caption: { pt: 'Em vez de uma lista de habilidades, um card que a pessoa explora: escolhe uma área no topo e passa o mouse para ver os detalhes. A interação faz a apresentação ser lembrada.', en: 'Instead of a skills list, a card people explore: pick an area at the top and hover to see the details. The interaction makes the introduction memorable.', es: 'En lugar de una lista de habilidades, una tarjeta para explorar: se elige un área arriba y se pasa el mouse para ver los detalles. La interacción hace que la presentación se recuerde.' },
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
        caption: { pt: 'A capa traduz o clima do livro em textura, tipografia desenhada à mão e tons de vermelho escuro. A contracapa repete o padrão de dentes em segundo plano para manter a leitura confortável.', en: 'The cover turns the book’s mood into texture, hand-drawn type and dark red tones. The back repeats the teeth pattern in the background to keep the text comfortable to read.', es: 'La portada traduce el clima del libro en textura, tipografía dibujada a mano y tonos de rojo oscuro. La contraportada repite el patrón de dientes en segundo plano para mantener la lectura cómoda.' },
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
