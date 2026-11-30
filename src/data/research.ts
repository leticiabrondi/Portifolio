import type { Research } from './types';
import type { Localize } from '../i18n';

/* Apresentada pelo lado de IA: LLMs e PLN em texto real. A farmacovigilância é o caso de uso. */
export const research: Localize<Research> = {
  title: {
    pt: 'IA generativa que lê o que as pessoas escrevem',
    en: 'Generative AI that reads what people write',
    es: 'IA generativa que lee lo que la gente escribe'
  },
  subtitle: {
    pt: 'Uso de IA Generativa para a farmacovigilância em redes sociais',
    en: 'Using Generative AI for pharmacovigilance on social media',
    es: 'Uso de IA Generativa para la farmacovigilancia en redes sociales'
  },
  question: {
    pt: 'Investigo como LLMs e processamento de linguagem natural conseguem entender textos informais, cheios de gírias e erros, e extrair deles informação estruturada. O caso de uso é a saúde: encontrar relatos de reações adversas a medicamentos que aparecem nas redes sociais, mas nunca chegam aos canais oficiais.',
    en: 'I research how LLMs and natural language processing can understand informal text, full of slang and typos, and extract structured information from it. The use case is health: finding reports of adverse drug reactions that show up on social media but never reach official channels.',
    es: 'Investigo cómo los LLMs y el procesamiento de lenguaje natural pueden entender textos informales, llenos de jerga y errores, y extraer de ellos información estructurada. El caso de uso es la salud: encontrar relatos de reacciones adversas a medicamentos que aparecen en redes sociales pero nunca llegan a los canales oficiales.'
  },
  advisor: 'Prof. Fabio Teixeira',
  institution: { pt: 'IFSP, Campus Pirituba', en: 'IFSP, Pirituba Campus', es: 'IFSP, Campus Pirituba' },
  funding: 'CNPq',
  areas: [
    { pt: 'IA Generativa', en: 'Generative AI', es: 'IA Generativa' },
    'LLMs',
    { pt: 'PLN', en: 'NLP', es: 'PLN' },
    { pt: 'Mineração de texto', en: 'Text mining', es: 'Minería de texto' }
  ],
  status: { pt: 'Em andamento, fase de escrita', en: 'In progress, writing phase', es: 'En curso, fase de escritura' },
  cvText: {
    pt: 'LLMs e PLN para identificar, em publicações de redes sociais, relatos de reações adversas a medicamentos que não chegam aos canais oficiais.',
    en: 'LLMs and NLP to identify, in social media posts, reports of adverse drug reactions that never reach official channels.',
    es: 'LLMs y PLN para identificar, en publicaciones de redes sociales, relatos de reacciones adversas a medicamentos que no llegan a los canales oficiales.'
  },
  steps: [
    {
      icon: 'message',
      title: { pt: 'Coleta', en: 'Collection', es: 'Recolección' },
      text: { pt: 'Publicações públicas em redes sociais: texto real, informal e ruidoso', en: 'Public social media posts: real, informal, noisy text', es: 'Publicaciones públicas en redes sociales: texto real, informal y ruidoso' }
    },
    {
      icon: 'database',
      title: { pt: 'Preparação', en: 'Preparation', es: 'Preparación' },
      text: { pt: 'Limpeza, normalização e organização do corpus', en: 'Cleaning, normalising and organising the corpus', es: 'Limpieza, normalización y organización del corpus' }
    },
    {
      icon: 'sparkles',
      title: { pt: 'LLMs + PLN', en: 'LLMs + NLP', es: 'LLMs + PLN' },
      text: { pt: 'Prompts e modelos que reconhecem relatos de efeitos adversos em linguagem natural', en: 'Prompts and models that recognise adverse effect reports in natural language', es: 'Prompts y modelos que reconocen relatos de efectos adversos en lenguaje natural' }
    },
    {
      icon: 'grid',
      title: { pt: 'Estruturação', en: 'Structuring', es: 'Estructuración' },
      text: { pt: 'Texto solto vira dado estruturado, pronto para análise', en: 'Loose text becomes structured data, ready for analysis', es: 'El texto suelto se convierte en datos estructurados, listos para analizar' }
    }
  ]
};
