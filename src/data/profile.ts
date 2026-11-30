import type { Profile } from './types';
import type { Localize } from '../i18n';

export const profile: Localize<Profile> = {
  name: 'Letícia Brondi',
  fullName: 'Letícia Brondi Carvalheiro',
  role: { pt: 'IA Generativa, Dados e Desenvolvimento', en: 'Generative AI, Data and Development', es: 'IA Generativa, Datos y Desarrollo' },
  tagline: { pt: 'IA que entende pessoas.', en: 'AI that understands people.', es: 'IA que entiende a las personas.' },
  intro: {
    pt: 'Estudo Análise e Desenvolvimento de Sistemas no IFSP e uso IA generativa, agentes, machine learning e Python para transformar problemas reais em soluções, sem perder de vista quem vai usá-las.',
    en: 'I study Systems Analysis and Development at IFSP and use generative AI, agents, machine learning and Python to turn real problems into solutions, never losing sight of the people who will use them.',
    es: 'Estudio Análisis y Desarrollo de Sistemas en el IFSP y uso IA generativa, agentes, machine learning y Python para convertir problemas reales en soluciones, sin perder de vista a quienes las van a usar.'
  },
  location: { pt: 'Zona Oeste de SP · híbrido ou remoto', en: 'São Paulo (West), Brazil · hybrid or remote', es: 'Zona Oeste de São Paulo · híbrido o remoto' },
  availability: { pt: 'Aberta a vagas júnior em IA, Dados e Desenvolvimento', en: 'Open to junior roles in AI, Data and Development', es: 'Abierta a puestos junior en IA, Datos y Desarrollo' },
  email: 'leticiabrondi06@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/leticiabrondi/',
    github: 'https://github.com/leticiabrondi',
    behance: 'https://www.behance.net/leticiabrondi',
    site: 'https://leticiabrondi.github.io/Portifolio/'
  },
  languages: [
    { name: { pt: 'Português', en: 'Portuguese', es: 'Portugués' }, level: { pt: 'nativo', en: 'native', es: 'nativo' }, native: true },
    { name: { pt: 'Inglês', en: 'English', es: 'Inglés' }, level: { pt: 'avançado', en: 'advanced', es: 'avanzado' } },
    { name: { pt: 'Espanhol', en: 'Spanish', es: 'Español' }, level: { pt: 'básico', en: 'basic', es: 'básico' } }
  ]
};
