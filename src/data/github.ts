/* Painel "GitHub ao vivo" (seção Projetos).
   Só entram os repositórios desta lista, escolhidos pela Letícia. Repositórios privados nunca aparecem.
   Só entram commits feitos por uma das duas contas abaixo (trabalhos em grupo mostram só a parte dela). */
export const githubAccounts = [
  { login: 'leticiabrondi', tag: { pt: 'pessoal', en: 'personal', es: 'personal' } },
  { login: 'brondileticia', tag: { pt: 'IFSP', en: 'IFSP', es: 'IFSP' } }
] as const;

/* "dono/repositório". Para incluir outro, é só acrescentar aqui. */
export const githubRepos: string[] = [
  'leticiabrondi/Portifolio',
  'leticiabrondi/RunSemestre',
  'leticiabrondi/Spotify-Americas-Data-Analysis',
  'brondileticia/devweb-servidor-flask'
];

export interface GhCommit { repo: string; login: string; msg: string; date: string; url: string }
/* dates: datas dos commits dela nos últimos 12 meses (para o gráfico); recent: os mais recentes, com mensagem */
export interface GhSnapshot { updated: string; dates: string[]; recent: GhCommit[]; languages: { name: string; bytes: number }[] }
