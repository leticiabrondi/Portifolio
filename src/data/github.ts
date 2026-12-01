/* Painel "GitHub ao vivo" (seção Projetos).
   Só entram os repositórios desta lista, escolhidos pela Letícia. Repositórios privados nunca aparecem.
   Só entram commits feitos por uma das duas contas abaixo (trabalhos em grupo mostram só a parte dela). */
export const githubAccounts = [
  { login: 'leticiabrondi', tag: { pt: 'pessoal', en: 'personal', es: 'personal' } },
  { login: 'brondileticia', tag: { pt: 'IFSP', en: 'IFSP', es: 'IFSP' } }
] as const;

/* "dono/repositório". Para incluir outro, é só acrescentar aqui. */
export const githubRepos: string[] = [
  'leticiabrondi/Portifolio'
];

export interface GhCommit { repo: string; login: string; msg: string; date: string; url: string }
export interface GhSnapshot { updated: string; commits: GhCommit[]; languages: string[] }
