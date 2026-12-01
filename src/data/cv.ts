/* Conteúdo próprio do currículo em PDF. Segue a estrutura do currículo original da Letícia
   (perfil, stack técnica por grupo, experiência com tags, formação em IA e dados, formação acadêmica,
   idiomas e competências), com foco em palavras-chave para triagem. O restante vem de src/data. */
export const cv = {
  kicker: { pt: 'IA Generativa · Dados · Desenvolvimento', en: 'Generative AI · Data · Development', es: 'IA Generativa · Datos · Desarrollo' },
  headline: {
    pt: 'Estudante de <b>Análise e Desenvolvimento de Sistemas</b> no IFSP, bolsista CNPq em <b>IA generativa e PLN</b> e Analista de Negócios no <b>Bradesco</b>. Uno visão técnica, dados e foco em quem usa.',
    en: '<b>Systems Analysis and Development</b> student at IFSP, CNPq research scholar in <b>generative AI and NLP</b> and Business Analyst intern at <b>Bradesco</b>. I combine technical skills, data and a focus on users.',
    es: 'Estudiante de <b>Análisis y Desarrollo de Sistemas</b> en el IFSP, becaria CNPq en <b>IA generativa y PLN</b> y Analista de Negocios en <b>Bradesco</b>. Uno visión técnica, datos y foco en quien usa.'
  },
  profile: {
    pt: 'Perfil júnior em <b>IA, dados e desenvolvimento</b>. Pesquiso o uso de <b>modelos de linguagem (LLMs)</b> e <b>PLN</b> na farmacovigilância, atuo com <b>levantamento de requisitos</b>, <b>análise de dados</b> e <b>Power BI</b> no portal corporativo do Bradesco e lidero o <b>front-end</b> e o time do SIMAD, sistema de alerta de desastres do IFSP. Cursos em <b>Machine Learning</b>, <b>Engenharia de Prompt</b>, <b>IA Generativa</b> e <b>Big Data</b> pela USP e pelo SENAI. Inglês avançado.',
    en: 'Junior profile in <b>AI, data and development</b>. I research <b>large language models (LLMs)</b> and <b>NLP</b> for pharmacovigilance, work with <b>requirements gathering</b>, <b>data analysis</b> and <b>Power BI</b> on Bradesco’s corporate portal, and lead the <b>front-end</b> and the team of SIMAD, a disaster alert system at IFSP. Courses in <b>Machine Learning</b>, <b>Prompt Engineering</b>, <b>Generative AI</b> and <b>Big Data</b> from USP and SENAI. Advanced English.',
    es: 'Perfil junior en <b>IA, datos y desarrollo</b>. Investigo el uso de <b>modelos de lenguaje (LLMs)</b> y <b>PLN</b> en la farmacovigilancia, trabajo con <b>levantamiento de requisitos</b>, <b>análisis de datos</b> y <b>Power BI</b> en el portal corporativo de Bradesco y lidero el <b>front-end</b> y el equipo de SIMAD, sistema de alerta de desastres del IFSP. Cursos de <b>Machine Learning</b>, <b>Ingeniería de Prompts</b>, <b>IA Generativa</b> y <b>Big Data</b> en la USP y el SENAI. Inglés avanzado.'
  },
  sections: {
    profile: { pt: 'Perfil profissional', en: 'Professional profile', es: 'Perfil profesional' },
    stack: { pt: 'Stack técnica', en: 'Technical stack', es: 'Stack técnico' },
    research: { pt: 'Pesquisa', en: 'Research', es: 'Investigación' },
    exp: { pt: 'Experiência profissional', en: 'Professional experience', es: 'Experiencia profesional' },
    project: { pt: 'Projeto em destaque', en: 'Featured project', es: 'Proyecto destacado' },
    track: { pt: 'Formação em IA e dados', en: 'AI and data training', es: 'Formación en IA y datos' },
    edu: { pt: 'Formação acadêmica', en: 'Education', es: 'Formación académica' },
    langs: { pt: 'Idiomas', en: 'Languages', es: 'Idiomas' },
    soft: { pt: 'Competências', en: 'Soft skills', es: 'Competencias' }
  },
  stack: [
    { title: { pt: 'IA e PLN', en: 'AI and NLP', es: 'IA y PLN' }, items: [{ pt: 'IA Generativa', en: 'Generative AI', es: 'IA Generativa' }, 'LLMs', { pt: 'Agentes de IA', en: 'AI agents', es: 'Agentes de IA' }, { pt: 'Engenharia de Prompt', en: 'Prompt engineering', es: 'Ingeniería de prompts' }, 'Machine Learning', { pt: 'PLN e NER', en: 'NLP and NER', es: 'PLN y NER' }] },
    { title: { pt: 'Dados e Big Data', en: 'Data and Big Data', es: 'Datos y Big Data' }, items: ['Python', 'Pandas', 'NumPy', 'SQL', 'Apache Spark', 'PySpark', 'HDFS'] },
    { title: { pt: 'Analytics e canal', en: 'Analytics and channel', es: 'Analytics y canal' }, items: ['Power BI', 'SharePoint Online', 'SharePoint On-Premises', 'Streamlit', 'Excel'] },
    { title: { pt: 'Desenvolvimento', en: 'Development', es: 'Desarrollo' }, items: ['Flask', 'JavaScript', 'Java', { pt: 'HTML e CSS', en: 'HTML and CSS', es: 'HTML y CSS' }] },
    { title: { pt: 'Qualidade e DevOps', en: 'Quality and DevOps', es: 'Calidad y DevOps' }, items: ['Git', 'GitHub', 'GitHub Actions', { pt: 'Testes de software', en: 'Software testing', es: 'Pruebas de software' }, 'Selenium'] },
    { title: { pt: 'Produto e design', en: 'Product and design', es: 'Producto y diseño' }, items: [{ pt: 'Análise de negócios', en: 'Business analysis', es: 'Análisis de negocios' }, { pt: 'Requisitos', en: 'Requirements', es: 'Requisitos' }, 'Scrum', 'UX/UI', 'Figma', 'Photoshop', 'Illustrator'] }
  ],
  trackTitle: { pt: 'Trilha em Inteligência Artificial e dados · USP e SENAI', en: 'Artificial Intelligence and data track · USP and SENAI', es: 'Ruta en Inteligencia Artificial y datos · USP y SENAI' },
  trackText: {
    pt: 'Machine Learning, Engenharia de Prompt aplicada a software, IA Generativa e Big Data, da base em Python (Pandas, NumPy, scikit-learn) a ferramentas de produção (Spark, PySpark, HDFS).',
    en: 'Machine Learning, Prompt Engineering for software, Generative AI and Big Data, from a Python foundation (Pandas, NumPy, scikit-learn) to production tools (Spark, PySpark, HDFS).',
    es: 'Machine Learning, Ingeniería de Prompts aplicada al software, IA Generativa y Big Data, desde la base en Python (Pandas, NumPy, scikit-learn) hasta herramientas de producción (Spark, PySpark, HDFS).'
  },
  soft: [
    { pt: 'Comunicação clara', en: 'Clear communication', es: 'Comunicación clara' },
    { pt: 'Liderança de equipe', en: 'Team leadership', es: 'Liderazgo de equipo' },
    { pt: 'Trabalho em equipe', en: 'Teamwork', es: 'Trabajo en equipo' },
    { pt: 'Raciocínio analítico', en: 'Analytical thinking', es: 'Pensamiento analítico' },
    { pt: 'Visão de produto', en: 'Product mindset', es: 'Visión de producto' },
    { pt: 'Resolução de problemas', en: 'Problem solving', es: 'Resolución de problemas' },
    { pt: 'Organização', en: 'Organization', es: 'Organización' },
    { pt: 'Aprendizado contínuo', en: 'Continuous learning', es: 'Aprendizaje continuo' }
  ]
};
