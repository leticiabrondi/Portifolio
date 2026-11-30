import type { Research } from './types';
import type { Localize } from '../i18n';

/* Método: ingestão → anotação e divisão → NER com PEFT → normalização com LLM → métricas.
   Produto final: um grafo do mapeamento, apresentado numa interface web. */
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
    'LLMs',
    { pt: 'PLN e NER', en: 'NLP and NER', es: 'PLN y NER' },
    'BERT / RoBERTa',
    'LoRA / QLoRA',
    { pt: 'Grafos', en: 'Graphs', es: 'Grafos' }
  ],
  status: { pt: 'Em andamento', en: 'In progress', es: 'En curso' },
  cvText: {
    pt: 'NER com BERT/RoBERTa e LoRA em posts de redes sociais; um LLM normaliza os termos para MedDRA, SNOMED CT e CID-10. Entrega: grafo e interface web.',
    en: 'NER with BERT/RoBERTa and LoRA on social media posts; an LLM normalises terms to MedDRA, SNOMED CT and ICD-10. Deliverable: graph and web interface.',
    es: 'NER con BERT/RoBERTa y LoRA en publicaciones de redes sociales; un LLM normaliza los términos a MedDRA, SNOMED CT y CIE-10. Entrega: grafo e interfaz web.'
  },
  steps: [
    {
      icon: 'database',
      title: { pt: 'Ingestão', en: 'Ingestion', es: 'Ingesta' },
      text: {
        pt: 'Posts do Bluesky, X e Reddit por hashtags e termos, guardados em NoSQL. Portais de farmacovigilância formam o padrão-ouro.',
        en: 'Bluesky, X and Reddit posts collected by hashtags and terms, stored in NoSQL. Pharmacovigilance portals form the gold standard.',
        es: 'Publicaciones de Bluesky, X y Reddit por hashtags y términos, guardadas en NoSQL. Los portales de farmacovigilancia forman el estándar de oro.'
      }
    },
    {
      icon: 'pen',
      title: { pt: 'Anotação e divisão', en: 'Annotation and split', es: 'Anotación y división' },
      text: {
        pt: 'Entidades marcadas (medicamento e efeito adverso) e divisão em treino, validação e teste (70/15/15).',
        en: 'Entities labelled (drug and adverse effect) and split into training, validation and test (70/15/15).',
        es: 'Entidades etiquetadas (medicamento y efecto adverso) y división en entrenamiento, validación y prueba (70/15/15).'
      }
    },
    {
      icon: 'code',
      title: { pt: 'Extração (NER)', en: 'Extraction (NER)', es: 'Extracción (NER)' },
      text: {
        pt: 'BERT/RoBERTa com adaptadores LoRA/QLoRA, treinados de forma eficiente (PEFT), encontram as entidades no texto.',
        en: 'BERT/RoBERTa with LoRA/QLoRA adapters, trained efficiently (PEFT), find the entities in the text.',
        es: 'BERT/RoBERTa con adaptadores LoRA/QLoRA, entrenados de forma eficiente (PEFT), encuentran las entidades en el texto.'
      }
    },
    {
      icon: 'sparkles',
      title: { pt: 'Normalização com LLM', en: 'LLM normalisation', es: 'Normalización con LLM' },
      text: {
        pt: 'Um LLM traduz a gíria para o termo médico padrão (MedDRA, SNOMED CT, CID-10): "dor no coco" vira "cefaleia".',
        en: 'An LLM maps slang to the standard medical term (MedDRA, SNOMED CT, ICD-10): a "splitting head" becomes "headache".',
        es: 'Un LLM traduce la jerga al término médico estándar (MedDRA, SNOMED CT, CIE-10): "dolor de coco" se convierte en "cefalea".'
      }
    },
    {
      icon: 'check',
      title: { pt: 'Resultados e métricas', en: 'Results and metrics', es: 'Resultados y métricas' },
      text: {
        pt: 'Saída em JSON, avaliada com F1 estrito, precisão, recall e kappa de Cohen.',
        en: 'JSON output, evaluated with strict F1, precision, recall and Cohen’s kappa.',
        es: 'Salida en JSON, evaluada con F1 estricto, precisión, recall y kappa de Cohen.'
      }
    }
  ],
  deliverable: {
    pt: 'O resultado vira um grafo que liga medicamentos aos efeitos relatados, consultável numa interface web.',
    en: 'The result becomes a graph linking drugs to reported effects, explorable in a web interface.',
    es: 'El resultado se convierte en un grafo que conecta medicamentos con los efectos relatados, consultable en una interfaz web.'
  }
};
