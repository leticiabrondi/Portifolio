/* Painel "GitHub ao vivo": busca os commits na hora do clique (API pública do GitHub).
   Se a API falhar ou limitar, mostra a cópia salva no build, com "Atualizado em". Nunca fica vazio por erro. */
import { tc } from './i18n';

type Commit = { repo: string; login: string; msg: string; date: string; url: string };
type Config = { accounts: { login: string; tag: string }[]; snapshot: { updated: string; commits: Commit[]; languages: string[] }; lang: string };

const CACHE = 'gh-live';
const MAX = 5;
const RECENT_DAYS = 45; // "Último commit há…" só aparece em destaque se for recente

export function initGithub() {
  const panel = document.getElementById('ghPanel');
  const data = document.getElementById('ghData');
  if (!panel || !data) return { load: async () => '' };
  const cfg: Config = JSON.parse(data.textContent || '{}');
  const locale = { pt: 'pt-BR', en: 'en', es: 'es' }[cfg.lang] ?? 'pt-BR';
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const tagOf = new Map(cfg.accounts.map((a) => [a.login.toLowerCase(), a.tag]));
  const repos = [...new Set(cfg.snapshot.commits.map((c) => c.repo))];
  const reposFromConfig = (panel.dataset.repos || '').split(' ').filter(Boolean);
  const allRepos = reposFromConfig.length ? reposFromConfig : repos;
  const $ = (sel: string) => panel.querySelector<HTMLElement>(sel)!;

  const ago = (iso: string) => {
    const s = (new Date(iso).getTime() - Date.now()) / 1000;
    const units: [Intl.RelativeTimeFormatUnit, number][] = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, n] of units) if (Math.abs(s) >= n) return rtf.format(Math.trunc(s / n), u);
    return rtf.format(0, 'minute');
  };

  function render(commits: Commit[], live: boolean, updated: string) {
    const list = $('[data-gh-list]');
    const top = commits.slice(0, MAX);
    list.replaceChildren(...top.map((c) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = c.url; a.target = '_blank'; a.rel = 'noopener';
      const msg = document.createElement('span'); msg.className = 'msg'; msg.textContent = c.msg;
      const when = document.createElement('time'); when.className = 'when'; when.dateTime = c.date; when.textContent = ago(c.date);
      when.title = new Date(c.date).toLocaleString(locale);
      const repo = document.createElement('span'); repo.className = 'repo'; repo.textContent = c.repo.split('/')[1];
      const tag = document.createElement('span'); tag.className = 'gh-tag'; tag.textContent = tagOf.get(c.login.toLowerCase()) ?? '';
      repo.append(tag);
      a.append(msg, when, repo);
      li.append(a);
      return li;
    }));
    if (!top.length) {
      const li = document.createElement('li'); li.className = 'gh-empty'; li.textContent = tc('ghEmpty'); list.append(li);
    }
    const last = top[0];
    const recent = last && Date.now() - new Date(last.date).getTime() < RECENT_DAYS * 86400000;
    $('[data-gh-last]').textContent = recent ? tc('ghLast', { t: ago(last.date) }) : '';
    $('[data-gh-langs]').replaceChildren(...cfg.snapshot.languages.map((l) => { const li = document.createElement('li'); li.textContent = l; return li; }));
    const state = $('[data-gh-state]');
    state.dataset.mode = live ? 'live' : 'snapshot';
    $('[data-gh-state-text]').textContent = live ? tc('ghLiveNow')
      : updated ? tc('ghUpdated', { d: new Date(updated).toLocaleDateString(locale, { day: 'numeric', month: 'short' }) }) : '';
  }

  async function fetchLive(): Promise<Commit[]> {
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE) || 'null');
      if (c && Date.now() - c.at < 10 * 60000) return c.commits;
    } catch {}
    const results = await Promise.all(allRepos.map(async (repo) => {
      const r = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=15`, { signal: AbortSignal.timeout(6000) });
      if (!r.ok) throw new Error(String(r.status));
      const list = await r.json();
      return list
        .filter((x: any) => tagOf.has(String(x.author?.login).toLowerCase()))
        .map((x: any): Commit => ({ repo, login: x.author.login, msg: String(x.commit.message).split('\n')[0].slice(0, 140), date: x.commit.author.date, url: x.html_url }));
    }));
    const commits = results.flat().sort((a, b) => b.date.localeCompare(a.date));
    try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), commits })); } catch {}
    return commits;
  }

  let loaded = false;
  async function load(): Promise<string> {
    if (loaded) return tc('ghShown');
    render(cfg.snapshot.commits, false, cfg.snapshot.updated);
    $('[data-gh-state-text]').textContent = tc('ghLoading');
    try {
      render(await fetchLive(), true, '');
    } catch {
      render(cfg.snapshot.commits, false, cfg.snapshot.updated);
    }
    loaded = true;
    return tc('ghShown');
  }
  return { load };
}
