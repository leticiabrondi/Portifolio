import type { Course, Area } from './types';

export const AREAS: Record<Area, { label: string }> = {
  ia: { label: 'IA' },
  dados: { label: 'Dados' },
  dev: { label: 'Desenvolvimento' },
  design: { label: 'Produto e design' }
};

export const courses: Course[] = [
  { id: 'iagen', name: 'Programação em IA Generativa', issuer: 'SENAI', year: 2026, area: 'ia', topics: 'LLMs, automação e geração de conteúdo' },
  { id: 'prompt', name: 'Engenharia de Prompt para Engenheiros de Software', issuer: 'USP', year: 2026, area: 'ia', topics: 'IA generativa aplicada ao desenvolvimento' },
  { id: 'ml', name: 'Introdução ao Machine Learning com Python', issuer: 'USP', year: 2026, area: 'ia', topics: 'scikit-learn, Pandas e NumPy' },
  { id: 'bigdata', name: 'Implementação em Big Data', issuer: 'SENAI', year: 2026, area: 'dados', topics: 'Apache Spark, PySpark e HDFS' },
  { id: 'ford', name: 'Ford <Enter>: Desenvolvimento Full-Stack', issuer: 'SENAI', year: 2025, hours: 300, area: 'dev', topics: 'Front-end, Python e Power BI' },
  { id: 'design', name: 'Fundamentos do Design Gráfico', issuer: 'Fundação Bradesco', year: 2025, area: 'design', topics: 'Composição, cor e tipografia' },
  { id: 'mp2', name: 'Meninas Programadoras II', issuer: 'USP', year: 2025, hours: 48, area: 'dev', topics: 'Python, projetos' },
  { id: 'mp1', name: 'Meninas Programadoras I', issuer: 'USP', year: 2024, hours: 48, area: 'dev', topics: 'Lógica, estruturas de dados e Python' }
];
