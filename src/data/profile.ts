import type { Profile } from './types';
import type { Localize } from '../i18n';

export const profile: Localize<Profile> = {
  name: 'Letícia Brondi',
  fullName: 'Letícia Brondi Carvalheiro',
  role: { pt: 'IA Generativa, Dados e Desenvolvimento', en: 'Generative AI, Data and Development', es: 'IA Generativa, Datos y Desarrollo' },
  tagline: { pt: 'Dados com contexto, IA com propósito.', en: 'Data with context, AI with purpose.', es: 'Datos con contexto, IA con propósito.' },
  intro: {
    pt: 'Pesquiso IA generativa com bolsa CNPq, trabalho com dados e requisitos no Bradesco e lidero o front-end de um projeto de extensão no IFSP. Em tudo, começo por quem vai usar: transformo informação desorganizada em decisões claras e em experiências simples, sem perder de vista a pessoa do outro lado.',
    en: 'I research generative AI on a CNPq scholarship, work with data and requirements at Bradesco and lead the front-end of an extension project at IFSP. In all of it, I start with the people who will use it: I turn messy information into clear decisions and simple experiences, never losing sight of the person on the other side.',
    es: 'Investigo IA generativa con beca CNPq, trabajo con datos y requisitos en Bradesco y lidero el front-end de un proyecto de extensión en el IFSP. En todo, empiezo por quien lo va a usar: convierto información desordenada en decisiones claras y en experiencias simples, sin perder de vista a la persona del otro lado.'
  },

  location: { pt: 'Zona Oeste de SP · híbrido ou remoto', en: 'São Paulo (West), Brazil · hybrid or remote', es: 'Zona Oeste de São Paulo · híbrido o remoto' },
  availability: { pt: 'Aberta a estágio e júnior', en: 'Open to internships and junior roles', es: 'Abierta a pasantías y puestos junior' },
  email: 'leticiabrondi06@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/leticiabrondi/',
    github: 'https://github.com/leticiabrondi',
    behance: 'https://www.behance.net/leticiabrondi',
    site: 'https://leticiabrondi.github.io/Portifolio/',
    lattes: 'https://busca-cv-lattes.cnpq.br/curriculo/0260300566950918'
  },
  languages: [
    { name: { pt: 'Português', en: 'Portuguese', es: 'Portugués' }, level: { pt: 'nativo', en: 'native', es: 'nativo' }, native: true, score: 5 },
    { name: { pt: 'Inglês', en: 'English', es: 'Inglés' }, level: { pt: 'avançado', en: 'advanced', es: 'avanzado' }, score: 4 },
    { name: { pt: 'Espanhol', en: 'Spanish', es: 'Español' }, level: { pt: 'básico', en: 'basic', es: 'básico' }, score: 1 }
  ]
};
