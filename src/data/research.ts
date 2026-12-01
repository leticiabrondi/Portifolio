import type { Research } from './types';
import type { Localize } from '../i18n';

/* Método em 5 etapas; produto final: um grafo do mapeamento numa interface web. */
export const research: Localize<Research> = {
  title: {
    pt: 'Uso de IA Generativa para a farmacovigilância em redes sociais',
    en: 'Using Generative AI for pharmacovigilance on social media',
    es: 'Uso de IA Generativa para la farmacovigilancia en redes sociales'
  },
  subtitle: {
    pt: 'Uso de IA Generativa para a farmacovigilância em redes sociais',
    en: 'Using Generative AI for pharmacovigilance on social media',
    es: 'Uso de IA Generativa para la farmacovigilancia en redes sociales'
  },
  question: {
    pt: 'Muitas reações adversas a medicamentos nunca chegam aos canais oficiais, mas aparecem em posts escritos do jeito que as pessoas falam: "tomei ozempic e fiquei com dor no coco". Treino modelos de linguagem para reconhecer esses relatos, traduzi-los para a terminologia médica padrão e transformar tudo num mapeamento consultável.',
    en: 'Many adverse drug reactions never reach official channels, but they show up in posts written the way people talk: "took ozempic and got a splitting head". I train language models to recognise these reports, map them to standard medical terminology and turn everything into a searchable map.',
    es: 'Muchas reacciones adversas a medicamentos nunca llegan a los canales oficiales, pero aparecen en publicaciones escritas como la gente habla: "tomé ozempic y me dio dolor de coco". Entreno modelos de lenguaje para reconocer esos relatos, llevarlos a la terminología médica estándar y convertir todo en un mapa consultable.'
  },
  advisor: 'Prof. Fabio Teixeira',
  institution: { pt: 'IFSP, Campus Pirituba', en: 'IFSP, Pirituba Campus', es: 'IFSP, Campus Pirituba' },
  funding: 'CNPq',
  areas: [
    { pt: 'IA Generativa', en: 'Generative AI', es: 'IA Generativa' },
    'LLMs',
    { pt: 'PLN e NER', en: 'NLP and NER', es: 'PLN y NER' },
    { pt: 'Grafos', en: 'Graphs', es: 'Grafos' }
  ],
  status: { pt: 'Em andamento', en: 'In progress', es: 'En curso' },
  /* Nível de detalhe proposital: dá para entender o passo a passo sem expor escolhas
     ainda não publicadas (fontes exatas, modelos, parâmetros). A pesquisa vai para revista. */
  cvText: {
    pt: 'Modelos de linguagem que reconhecem medicamentos e efeitos adversos em posts de redes sociais e um LLM que normaliza os termos para a terminologia médica padrão. Entrega: grafo e interface web.',
    en: 'Language models that recognise drugs and adverse effects in social media posts, and an LLM that maps terms to standard medical terminology. Deliverable: graph and web interface.',
    es: 'Modelos de lenguaje que reconocen medicamentos y efectos adversos en publicaciones de redes sociales y un LLM que normaliza los términos a la terminología médica estándar. Entrega: grafo e interfaz web.'
  },
  steps: [
    {
      icon: 'database',
      title: { pt: 'Coleta', en: 'Collection', es: 'Recolección' },
      text: {
        pt: 'Posts de redes sociais guardados em banco de dados. Portais de farmacovigilância formam o padrão-ouro.',
        en: 'Social media posts stored in a database. Pharmacovigilance portals form the gold standard.',
        es: 'Publicaciones de redes sociales guardadas en una base de datos. Los portales de farmacovigilancia forman el estándar de oro.'
      }
    },
    {
      icon: 'pen',
      title: { pt: 'Anotação e divisão', en: 'Annotation and split', es: 'Anotación y división' },
      text: {
        pt: 'Medicamentos e efeitos adversos marcados no texto e divididos em bases de treino, validação e teste.',
        en: 'Drugs and adverse effects labelled in the text and split into training, validation and test sets.',
        es: 'Medicamentos y efectos adversos etiquetados en el texto y divididos en conjuntos de entrenamiento, validación y prueba.'
      }
    },
    {
      icon: 'code',
      title: { pt: 'Extração (NER)', en: 'Extraction (NER)', es: 'Extracción (NER)' },
      text: {
        pt: 'Um modelo de linguagem ajustado para a tarefa reconhece essas entidades em textos novos.',
        en: 'A language model fine-tuned for the task recognises these entities in new text.',
        es: 'Un modelo de lenguaje ajustado para la tarea reconoce esas entidades en textos nuevos.'
      }
    },
    {
      icon: 'sparkles',
      title: { pt: 'Normalização com LLM', en: 'LLM normalisation', es: 'Normalización con LLM' },
      text: {
        pt: 'Um LLM leva a linguagem informal para o termo médico padrão: "dor no coco" vira "cefaleia".',
        en: 'An LLM maps informal language to the standard medical term: a "splitting head" becomes "headache".',
        es: 'Un LLM lleva el lenguaje informal al término médico estándar: "dolor de coco" se convierte en "cefalea".'
      }
    },
    {
      icon: 'check',
      title: { pt: 'Resultados e métricas', en: 'Results and metrics', es: 'Resultados y métricas' },
      text: {
        pt: 'Saída estruturada, avaliada com métricas usuais da área, como F1, precisão e recall.',
        en: 'Structured output, evaluated with standard metrics such as F1, precision and recall.',
        es: 'Salida estructurada, evaluada con métricas habituales del área, como F1, precisión y recall.'
      }
    }
  ],
  deliverable: {
    pt: 'O resultado vira um grafo que liga medicamentos aos efeitos relatados, consultável numa interface web.',
    en: 'The result becomes a graph linking drugs to reported effects, explorable in a web interface.',
    es: 'El resultado se convierte en un grafo que conecta medicamentos con los efectos relatados, consultable en una interfaz web.'
  }
};
