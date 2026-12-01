import type { Profile } from './types';
import type { Localize } from '../i18n';

export const profile: Localize<Profile> = {
  name: 'Letícia Brondi',
  fullName: 'Letícia Brondi Carvalheiro',
  role: { pt: 'IA Generativa, Dados e Desenvolvimento', en: 'Generative AI, Data and Development', es: 'IA Generativa, Datos y Desarrollo' },
  tagline: { pt: 'Dados com contexto, IA com propósito.', en: 'Data with context, AI with purpose.', es: 'Datos con contexto, IA con propósito.' },
  intro: {
    pt: 'Pesquiso IA generativa com bolsa CNPq, trabalho com dados e requisitos no Bradesco e lidero o front-end de um projeto de extensão no IFSP. O que conecta tudo: transformar informação desorganizada em decisões claras.',
    en: 'I research generative AI on a CNPq scholarship, work with data and requirements at Bradesco and lead the front-end of an extension project at IFSP. What ties it together: turning messy information into clear decisions.',
    es: 'Investigo IA generativa con beca CNPq, trabajo con datos y requisitos en Bradesco y lidero el front-end de un proyecto de extensión en el IFSP. Lo que lo conecta todo: convertir información desordenada en decisiones claras.'
  },
  location: { pt: 'Zona Oeste de SP · híbrido ou remoto', en: 'São Paulo (West), Brazil · hybrid or remote', es: 'Zona Oeste de São Paulo · híbrido o remoto' },
  availability: { pt: 'Disponível para vagas júnior', en: 'Available for junior roles', es: 'Disponible para puestos junior' },
  email: 'leticiabrondi06@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/leticiabrondi/',
    github: 'https://github.com/leticiabrondi',
    behance: 'https://www.behance.net/leticiabrondi',
    site: 'https://leticiabrondi.github.io/Portifolio/',
    lattes: '' // TODO: link do Currículo Lattes (aparece no contato e no PDF quando preenchido)
  },
  languages: [
    { name: { pt: 'Português', en: 'Portuguese', es: 'Portugués' }, level: { pt: 'nativo', en: 'native', es: 'nativo' }, native: true, score: 5 },
    { name: { pt: 'Inglês', en: 'English', es: 'Inglés' }, level: { pt: 'avançado', en: 'advanced', es: 'avanzado' }, score: 4 },
    { name: { pt: 'Espanhol', en: 'Spanish', es: 'Español' }, level: { pt: 'básico', en: 'basic', es: 'básico' }, score: 1 }
  ]
};
