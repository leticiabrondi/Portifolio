/* Tipos do conteúdo. Um campo obrigatório faltando quebra o `astro check`,
   então o site nunca vai para o ar com dado incompleto. */

export type Area = 'ia' | 'dados' | 'dev' | 'design';

export interface Profile {
  name: string;
  fullName: string;
  role: string;
  tagline: string;
  intro: string;
  location: string;
  availability: string;
  email: string;
  links: { linkedin: string; github: string; behance: string; site: string; lattes?: string };
  languages: { name: string; level: string; native?: boolean; score: number }[]; // score de 1 a 5, só visual
}

export interface Experience {
  id: string;
  org: string;
  role: string;
  team?: string;
  start: string; // AAAA-MM
  end?: string; // vazio = atual
  summary: string;
  points: string[];
  tags: string[];
}

export interface Course {
  id: string;
  name: string;
  issuer: string;
  year: number;
  hours?: number;
  area: Area;
  topics: string;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  kind: string;
  areas: Area[];
  img?: string;
  /* telas extras no estudo de caso (a primeira é a img) */
  gallery?: { src: string; title: string; caption: string; alt: string }[];
  featured?: boolean;
  /* 'pesquisa': aparece só na seção de pesquisa (fora da grade de projetos) */
  placement?: 'pesquisa';
  summary: string;
  problem: string;
  role: string;
  how: string;
  result?: string;
  tags: string[];
  links?: { label: string; href: string }[];
  /* repositório do projeto; sem ele, o botão aponta para o perfil do GitHub */
  github?: string;
  /** Código fechado (ex.: SIMAD, que pode virar empresa): não mostra link do GitHub. */
  closedSource?: boolean;
}

export interface Education {
  title: string;
  org: string;
  period: string;
  icon: string;
  current?: boolean;
}

export interface Research {
  title: string;
  subtitle: string;
  question: string;
  advisor: string;
  institution: string;
  funding: string;
  areas: string[];
  status: string;
  cvText: string;
  steps: { icon: string; title: string; text: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  area: Area;
  skills: string[];
}
