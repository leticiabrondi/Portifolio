import type { Research } from './types';
import type { Localize } from '../i18n';

/* Método em 5 etapas, descrito sem detalhes que antecipem a publicação. */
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
    pt: 'Muitas reações adversas a medicamentos nunca chegam aos canais oficiais, mas aparecem em posts escritos do jeito que as pessoas falam: "tomei dipirona e fiquei com o estômago embrulhado". Treino modelos de linguagem para reconhecer esses relatos e traduzi-los para a terminologia médica padrão.',
    en: 'Many adverse drug reactions never reach official channels, but they show up in posts written the way people talk: "took ibuprofen and my stomach’s been churning". I train language models to recognise these reports and map them to standard medical terminology.',
    es: 'Muchas reacciones adversas a medicamentos nunca llegan a los canales oficiales, pero aparecen en publicaciones escritas como la gente habla: "tomé dipirona y se me revolvió el estómago". Entreno modelos de lenguaje para reconocer esos relatos y llevarlos a la terminología médica estándar.'
  },
  advisor: 'Prof. Fabio Teixeira',
  institution: { pt: 'IFSP, Campus Pirituba', en: 'IFSP, Pirituba Campus', es: 'IFSP, Campus Pirituba' },
  funding: 'CNPq',
  areas: [
    { pt: 'IA Generativa', en: 'Generative AI', es: 'IA Generativa' },
    'LLMs',
    { pt: 'PLN e NER', en: 'NLP and NER', es: 'PLN y NER' }
  ],
  status: { pt: 'Em andamento', en: 'In progress', es: 'En curso' },
  /* Nível de detalhe proposital: dá para entender o passo a passo sem expor escolhas
     ainda não publicadas (fontes exatas, modelos, parâmetros). A pesquisa vai para revista. */
  cvText: {
    pt: 'Modelos de linguagem que reconhecem medicamentos e efeitos adversos em posts de redes sociais e os normalizam para a terminologia médica padrão.',
    en: 'Language models that recognise drugs and adverse effects in social media posts and map them to standard medical terminology.',
    es: 'Modelos de lenguaje que reconocen medicamentos y efectos adversos en publicaciones de redes sociales y los normalizan a la terminología médica estándar.'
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
        pt: 'Um LLM leva a linguagem informal para o termo médico padrão: "estômago embrulhado" vira "náusea".',
        en: 'An LLM maps informal language to the standard medical term: "stomach’s been churning" becomes "nausea".',
        es: 'Un LLM lleva el lenguaje informal al término médico estándar: "se me revolvió el estómago" se convierte en "náusea".'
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
  ]
};
