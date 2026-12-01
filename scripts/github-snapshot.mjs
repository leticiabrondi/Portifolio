/* Guarda uma cópia da atividade pública no GitHub a cada build (plano B do painel "GitHub ao vivo").
   Se a API falhar, mantém a cópia anterior e o build segue. */
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/data/github.ts', import.meta.url), 'utf8');
const logins = [...src.matchAll(/login: '([^']+)'/g)].map((m) => m[1]);
const reposBlock = src.slice(src.indexOf('githubRepos'));
const repos = [...reposBlock.slice(0, reposBlock.indexOf('];')).matchAll(/'([^'\/]+\/[^']+)'/g)].map((m) => m[1]);
const out = new URL('../src/data/github-snapshot.json', import.meta.url);

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const get = async (path) => {
  const r = await fetch(`https://api.github.com/${path}`, { headers, signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.json();
};

try {
  const commits = [], bytes = {};
  for (const repo of repos) {
    const list = await get(`repos/${repo}/commits?per_page=30`);
    for (const c of list) {
      const login = c.author?.login;
      if (!logins.some((l) => l.toLowerCase() === login?.toLowerCase())) continue;
      commits.push({ repo, login, msg: c.commit.message.split('\n')[0].slice(0, 140), date: c.commit.author.date, url: c.html_url });
    }
    for (const [lang, n] of Object.entries(await get(`repos/${repo}/languages`))) bytes[lang] = (bytes[lang] || 0) + n;
  }
  commits.sort((a, b) => b.date.localeCompare(a.date));
  const languages = Object.entries(bytes).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([l]) => l);
  writeFileSync(out, JSON.stringify({ updated: new Date().toISOString(), commits: commits.slice(0, 10), languages }, null, 2) + '\n');
  console.log(`Atividade do GitHub salva: ${commits.length} commit(s) de ${repos.length} repositório(s).`);
} catch (e) {
  console.warn(`Não deu para atualizar a atividade do GitHub (${e.message}). Mantendo a cópia anterior.`);
}
