import type { Course, Area } from './types';
import type { Localize, L } from '../i18n';

export const AREAS: Record<Area, { label: L }> = {
  ia: { label: 'IA' },
  dados: { label: { pt: 'Dados', en: 'Data', es: 'Datos' } },
  dev: { label: { pt: 'Desenvolvimento', en: 'Development', es: 'Desarrollo' } },
  design: { label: { pt: 'Produto e design', en: 'Product and design', es: 'Producto y diseño' } }
};

export const courses: Localize<Course>[] = [
  { id: 'iagen', name: { pt: 'Programação em IA Generativa', en: 'Generative AI Programming', es: 'Programación en IA Generativa' }, issuer: 'SENAI', year: 2026, area: 'ia', topics: { pt: 'LLMs, automação e geração de conteúdo', en: 'LLMs, automation and content generation', es: 'LLMs, automatización y generación de contenido' } },
  { id: 'prompt', name: { pt: 'Engenharia de Prompt para Engenheiros de Software', en: 'Prompt Engineering for Software Engineers', es: 'Ingeniería de Prompts para Ingenieros de Software' }, issuer: 'USP', year: 2026, area: 'ia', topics: { pt: 'IA generativa aplicada ao desenvolvimento', en: 'Generative AI applied to software development', es: 'IA generativa aplicada al desarrollo' } },
  { id: 'ml', name: { pt: 'Introdução ao Machine Learning com Python', en: 'Introduction to Machine Learning with Python', es: 'Introducción al Machine Learning con Python' }, issuer: 'USP', year: 2026, area: 'ia', topics: { pt: 'scikit-learn, Pandas e NumPy', en: 'scikit-learn, Pandas and NumPy', es: 'scikit-learn, Pandas y NumPy' } },
  { id: 'bigdata', name: { pt: 'Implementação em Big Data', en: 'Big Data Implementation', es: 'Implementación en Big Data' }, issuer: 'SENAI', year: 2026, area: 'dados', topics: { pt: 'Apache Spark, PySpark e HDFS', en: 'Apache Spark, PySpark and HDFS', es: 'Apache Spark, PySpark y HDFS' } },
  { id: 'ford', name: { pt: 'Ford <Enter>: Desenvolvimento Full-Stack', en: 'Ford <Enter>: Full-Stack Development', es: 'Ford <Enter>: Desarrollo Full-Stack' }, issuer: 'SENAI', year: 2025, hours: 300, area: 'dev', topics: { pt: 'Front-end, Python e Power BI', en: 'Front-end, Python and Power BI', es: 'Front-end, Python y Power BI' } },
  { id: 'design', name: { pt: 'Fundamentos do Design Gráfico', en: 'Graphic Design Fundamentals', es: 'Fundamentos del Diseño Gráfico' }, issuer: 'Fundação Bradesco', year: 2025, area: 'design', topics: { pt: 'Composição, cor e tipografia', en: 'Composition, color and typography', es: 'Composición, color y tipografía' } },
  { id: 'mp2', name: { pt: 'Meninas Programadoras II', en: 'Meninas Programadoras II', es: 'Meninas Programadoras II' }, issuer: 'USP', year: 2025, hours: 48, area: 'dev', topics: { pt: 'Python aplicado a projetos práticos', en: 'Python applied to hands-on projects', es: 'Python aplicado a proyectos prácticos' } },
  { id: 'mp1', name: { pt: 'Meninas Programadoras I', en: 'Meninas Programadoras I', es: 'Meninas Programadoras I' }, issuer: 'USP', year: 2024, hours: 48, area: 'dev', topics: { pt: 'Lógica, estruturas de dados e Python', en: 'Logic, data structures and Python', es: 'Lógica, estructuras de datos y Python' } }
];
