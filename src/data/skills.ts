import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  { id: 'ia', title: 'IA', area: 'ia', skills: ['IA Generativa', 'Agentes de IA', 'LLMs', 'Engenharia de Prompt', 'Machine Learning', 'PLN'] },
  { id: 'dados', title: 'Dados', area: 'dados', skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Apache Spark / PySpark', 'Power BI', 'Streamlit'] },
  { id: 'dev', title: 'Dev e qualidade', area: 'dev', skills: ['Flask', 'JavaScript', 'HTML e CSS', 'Java', 'Git e GitHub', 'GitHub Actions', 'Testes de software', 'Casos de teste'] },
  { id: 'produto', title: 'Produto e design', area: 'design', skills: ['Análise de negócios', 'Levantamento de requisitos', 'Metodologias ágeis', 'UX/UI', 'Figma', 'Photoshop', 'Illustrator'] }
];

export const nextSteps = ['Compliance e LGPD em IA', 'QA e automação de testes'];
