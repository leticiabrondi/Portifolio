/* Idiomas do site. O português fica na raiz (/Portifolio/); inglês e espanhol em /en/ e /es/.
   Todo texto traduzível é um objeto { pt, en, es }; `loc` resolve a estrutura inteira para um idioma. */
export const LANGS = ['pt', 'en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export type T3 = { pt: string; en: string; es: string };
export type L = string | T3;

/* Mesmo formato de T, mas cada texto pode vir nos três idiomas. */
export type Localize<T> = T extends string
  ? L
  : T extends readonly (infer U)[]
    ? Localize<U>[]
    : T extends object
      ? { [K in keyof T]: Localize<T[K]> }
      : T;

const isT3 = (v: unknown): v is T3 =>
  !!v && typeof v === 'object' && !Array.isArray(v) && 'pt' in v && 'en' in v && 'es' in v && Object.keys(v).length === 3;

export function loc<T>(v: Localize<T>, lang: Lang): T {
  const walk = (x: unknown): unknown => {
    if (isT3(x)) return x[lang];
    if (Array.isArray(x)) return x.map(walk);
    if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, val]) => [k, walk(val)]));
    return x;
  };
  return walk(v) as T;
}

export const LANG_META: Record<Lang, { html: string; og: string; short: string; name: string }> = {
  pt: { html: 'pt-BR', og: 'pt_BR', short: 'PT', name: 'Português' },
  en: { html: 'en', og: 'en_US', short: 'EN', name: 'English' },
  es: { html: 'es', og: 'es_ES', short: 'ES', name: 'Español' }
};

export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
/** Caminho de uma página no idioma: home('en') → /Portifolio/en/ */
export const pagePath = (lang: Lang, path = '') => BASE + (lang === 'pt' ? '' : `${lang}/`) + path;
/** Nome do PDF do currículo em cada idioma. */
export const cvFile = (lang: Lang) => (lang === 'pt' ? 'curriculo-leticia-brondi.pdf' : `cv-leticia-brondi-${lang}.pdf`);

const MONTHS: Record<Lang, string[]> = {
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
};
export const fmtMonth = (ym: string, lang: Lang) => {
  const [y, m] = ym.split('-');
  return lang === 'en' ? `${MONTHS.en[Number(m) - 1]} ${y}` : `${MONTHS[lang][Number(m) - 1]}/${y}`;
};

export { ui, clientUi } from './ui';

import { ui as UI, clientUi as CUI } from './ui';
/** Textos de interface já no idioma. */
export const useT = (lang: Lang) => loc<Record<keyof typeof UI, string>>(UI as never, lang);
export const clientStrings = (lang: Lang) => loc<Record<keyof typeof CUI, string>>(CUI as never, lang);
