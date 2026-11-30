import type { SkillGroup } from './types';
import type { Localize } from '../i18n';

export const skillGroups: Localize<SkillGroup>[] = [
  { id: 'ia', title: 'IA', area: 'ia', skills: [{ pt: 'IA Generativa', en: 'Generative AI', es: 'IA Generativa' }, { pt: 'Agentes de IA', en: 'AI agents', es: 'Agentes de IA' }, 'LLMs', { pt: 'Engenharia de Prompt', en: 'Prompt engineering', es: 'Ingeniería de prompts' }, 'Machine Learning', { pt: 'PLN', en: 'NLP', es: 'PLN' }] },
  { id: 'dados', title: { pt: 'Dados', en: 'Data', es: 'Datos' }, area: 'dados', skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Apache Spark / PySpark', 'Power BI', 'Streamlit'] },
  { id: 'dev', title: { pt: 'Dev e qualidade', en: 'Dev and QA', es: 'Dev y calidad' }, area: 'dev', skills: ['Flask', 'JavaScript', { pt: 'HTML e CSS', en: 'HTML and CSS', es: 'HTML y CSS' }, 'Java', { pt: 'Git e GitHub', en: 'Git and GitHub', es: 'Git y GitHub' }, 'GitHub Actions', { pt: 'Testes de software', en: 'Software testing', es: 'Pruebas de software' }, { pt: 'Casos de teste', en: 'Test cases', es: 'Casos de prueba' }] },
  { id: 'produto', title: { pt: 'Produto e design', en: 'Product and design', es: 'Producto y diseño' }, area: 'design', skills: [{ pt: 'Análise de negócios', en: 'Business analysis', es: 'Análisis de negocios' }, { pt: 'Levantamento de requisitos', en: 'Requirements gathering', es: 'Levantamiento de requisitos' }, 'Scrum', 'UX/UI', 'Figma', 'Photoshop', 'Illustrator'] }
];

export const nextSteps: Localize<string>[] = [
  { pt: 'Compliance e LGPD em IA', en: 'AI compliance and data protection (LGPD)', es: 'Compliance y protección de datos (LGPD) en IA' },
  { pt: 'QA e automação de testes', en: 'QA and test automation', es: 'QA y automatización de pruebas' }
];
