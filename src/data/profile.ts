import type { Profile } from './types';

export const profile: Profile = {
  name: 'Letícia Brondi',
  fullName: 'Letícia Brondi Carvalheiro',
  role: 'IA Generativa, Dados e Desenvolvimento',
  tagline: 'IA que entende pessoas.',
  intro:
    'Estudo Análise e Desenvolvimento de Sistemas no IFSP e uso IA generativa, agentes, machine learning e Python para transformar problemas reais em soluções, sem perder de vista quem vai usá-las.',
  location: 'Carapicuíba, SP · híbrido ou remoto',
  availability: 'Aberta a vagas júnior em IA, Dados e Desenvolvimento',
  // CONFIRMAR: LinkedIn usa leticia.brondi@outlook.com e o currículo leticiacarvalheiro@outlook.com
  email: 'leticiabrondi06@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/leticiabrondi/',
    github: 'https://github.com/leticiabrondi',
    behance: 'https://www.behance.net/leticiabrondi',
    site: 'https://leticiabrondi.github.io/Portifolio/'
  },
  // CONFIRMAR: LinkedIn diz inglês profissional e espanhol elementar
  languages: [
    { name: 'Português', level: 'nativo' },
    { name: 'Inglês', level: 'avançado' },
    { name: 'Espanhol', level: 'intermediário' }
  ]
};
