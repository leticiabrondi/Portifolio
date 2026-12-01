/* Painel "GitHub ao vivo": gráfico de commits por período, linguagens e commits recentes.
   Busca na hora do clique (API pública do GitHub). Se falhar, usa a cópia salva no build ("Atualizado em"). */
import { tc } from './i18n';

type Commit = { repo: string; login: string; msg: string; date: string; url: string };
type Snap = { updated: string; dates: string[]; recent: Commit[]; languages: { name: string; bytes: number }[] };
type Config = { accounts: { login: string; tag: string }[]; snapshot: Snap; lang: string };
type Range = 'd30' | 'w12' | 'm12';
type Bucket = { start: Date; label: string; n: number };

const CACHE = 'gh-live-v2';
const DAY = 86400000;
const SVGNS = 'http://www.w3.org/2000/svg';

export function initGithub() {
  const panel = document.getElementById("ghPanel") as HTMLElement | null;
  const data = document.getElementById('ghData');
  if (!panel || !data) return { load: async () => '' };
  const root: HTMLElement = panel;
  const cfg: Config = JSON.parse(data.textContent || '{}');
  const locale = ({ pt: 'pt-BR', en: 'en', es: 'es' } as Record<string, string>)[cfg.lang] ?? 'pt-BR';
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const tagOf = new Map(cfg.accounts.map((a) => [a.login.toLowerCase(), a.tag]));
  const repos = (panel.dataset.repos || '').split(' ').filter(Boolean);
  const $ = (sel: string) => panel.querySelector<HTMLElement>(sel)!;
  const svg = panel.querySelector<SVGSVGElement>('[data-gh-svg]')!;
  const tip = $('[data-gh-tip]');
  const chart = $('[data-gh-chart]');
  let dates: Date[] = [];
  let range: Range = 'w12';

  const ago = (iso: string) => {
    const s = (new Date(iso).getTime() - Date.now()) / 1000;
    const units: [Intl.RelativeTimeFormatUnit, number][] = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, n] of units) if (Math.abs(s) >= n) return rtf.format(Math.trunc(s / n), u);
    return rtf.format(0, 'minute');
  };
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, o);

  /* agrupa as datas em dias, semanas (começando na segunda) ou meses */
  function buckets(r: Range): Bucket[] {
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const out: Bucket[] = [];
    if (r === 'd30') {
      for (let k = 29; k >= 0; k--) { const d = new Date(now.getTime() - k * DAY); out.push({ start: d, label: fmt(d, { day: 'numeric', month: 'short' }), n: 0 }); }
    } else if (r === 'w12') {
      const monday = new Date(now.getTime() - ((now.getDay() + 6) % 7) * DAY);
      for (let k = 11; k >= 0; k--) { const d = new Date(monday.getTime() - k * 7 * DAY); out.push({ start: d, label: tc('ghWeekOf', { d: fmt(d, { day: 'numeric', month: 'short' }) }), n: 0 }); }
    } else {
      for (let k = 11; k >= 0; k--) { const d = new Date(now.getFullYear(), now.getMonth() - k, 1); out.push({ start: d, label: fmt(d, { month: 'short', year: 'numeric' }), n: 0 }); }
    }
    for (const d of dates) {
      for (let k = out.length - 1; k >= 0; k--) if (d >= out[k].start) { out[k].n++; break; }
    }
    return out;
  }

  function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
    const n = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    return n;
  }

  function drawChart() {
    const bs = buckets(range);
    const max = Math.max(1, ...bs.map((b) => b.n));
    const W = 600, H = 180, gap = range === 'd30' ? 3 : 6, bw = (W - gap * (bs.length - 1)) / bs.length;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.replaceChildren();
    $('[data-gh-chart-title]').textContent = tc(range === 'd30' ? 'ghChartDay' : range === 'w12' ? 'ghChartWeek' : 'ghChartMonth');
    svg.append(el('line', { class: 'grid', x1: 0, x2: W, y1: 0.5, y2: 0.5 }), el('line', { class: 'grid', x1: 0, x2: W, y1: H / 2, y2: H / 2 }));
    bs.forEach((b, k) => {
      const x = k * (bw + gap), h = b.n ? Math.max(4, (b.n / max) * (H - 8)) : 0;
      const hit = el('rect', { class: 'hit', x, y: 0, width: bw + gap, height: H });
      const bar = el('rect', { class: 'bar', x, y: H - h, width: bw, height: h, rx: Math.min(4, bw / 2) });
      const show = () => {
        bar.classList.add('is-on');
        tip.textContent = tc('ghTip', { p: b.label, n: b.n });
        tip.hidden = false;
        tip.style.left = `${Math.min(82, Math.max(18, ((x + bw / 2) / W) * 100))}%`;
        tip.style.top = `${((H - h) / H) * 100}%`;
      };
      const hide = () => { bar.classList.remove('is-on'); tip.hidden = true; };
      hit.addEventListener('pointerenter', show);
      hit.addEventListener('pointerleave', hide);
      svg.append(hit, bar);
    });
    svg.append(el('line', { class: 'base', x1: 0, x2: W, y1: H - 0.5, y2: H - 0.5 }));
    // rótulos: valor máximo no topo; primeiro, meio e último período embaixo
    chart.querySelector('.gh-ymax')?.remove();
    const ym = document.createElement('span'); ym.className = 'gh-ymax'; ym.textContent = String(max); ym.setAttribute('aria-hidden', 'true');
    chart.append(ym);
    let axis = root.querySelector<HTMLElement>('.gh-axis');
    if (!axis) { axis = document.createElement('div'); axis.className = 'gh-axis'; axis.setAttribute('aria-hidden', 'true'); chart.after(axis); }
    const short = (b: Bucket) => range === 'm12' ? fmt(b.start, { month: 'short' }) : fmt(b.start, { day: 'numeric', month: 'short' });
    axis.replaceChildren(...[bs[0], bs[Math.floor(bs.length / 2)], bs[bs.length - 1]].map((b) => { const s = document.createElement('span'); s.textContent = short(b); return s; }));
    const total = bs.reduce((a, b) => a + b.n, 0);
    const empty = $('[data-gh-empty]');
    empty.hidden = total > 0;
    empty.textContent = tc('ghNoneRange');
    svg.setAttribute('aria-label', `${$('[data-gh-chart-title]').textContent}: ${bs.filter((b) => b.n).map((b) => `${b.label} ${b.n}`).join(', ') || tc('ghNoneRange')}`);
    $('[data-gh-tbody]').replaceChildren(...bs.map((b) => {
      const tr = document.createElement('tr');
      const a = document.createElement('td'); a.textContent = b.label;
      const c = document.createElement('td'); c.textContent = String(b.n);
      tr.append(a, c); return tr;
    }));
    // KPIs: último commit e período mais ativo (sem totais, que convidam a comparação)
    const peak = bs.reduce((p, b) => (b.n > p.n ? b : p), bs[0]);
    const kpis: [string, string][] = [];
    const last = dates[0];
    if (last) kpis.push([tc('ghKpiLast'), ago(last.toISOString())]);
    if (peak.n) kpis.push([tc('ghKpiPeak'), peak.label]);
    $('[data-gh-kpis]').replaceChildren(...kpis.map(([k, v]) => {
      const dl = document.createElement('dl'); dl.className = 'gh-kpi';
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      dl.append(dt, dd); return dl;
    }));
  }

  function drawRest(recent: Commit[], live: boolean, updated: string) {
    const list = $('[data-gh-list]');
    list.replaceChildren(...recent.slice(0, 3).map((c) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = c.url; a.target = '_blank'; a.rel = 'noopener';
      const msg = document.createElement('span'); msg.className = 'msg'; msg.textContent = c.msg;
      const when = document.createElement('time'); when.className = 'when'; when.dateTime = c.date; when.textContent = ago(c.date);
      const repo = document.createElement('span'); repo.className = 'repo'; repo.textContent = c.repo.split('/')[1];
      const tag = document.createElement('span'); tag.className = 'gh-tag'; tag.textContent = tagOf.get(c.login.toLowerCase()) ?? '';
      repo.append(tag);
      a.append(msg, when, repo);
      li.append(a);
      return li;
    }));
    if (!recent.length) { const li = document.createElement('li'); li.className = 'gh-empty'; li.textContent = tc('ghEmpty'); list.append(li); }
    const totalBytes = cfg.snapshot.languages.reduce((a, l) => a + l.bytes, 0) || 1;
    const top = cfg.snapshot.languages.slice(0, 5);
    $('[data-gh-langs]').replaceChildren(...top.map((l) => {
      const pct = Math.round((l.bytes / totalBytes) * 100);
      const li = document.createElement('li');
      const name = document.createElement('span'); name.textContent = l.name;
      const track = document.createElement('span'); track.className = 'track'; track.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span'); fill.className = 'fill'; fill.style.width = `${Math.max(pct, 2)}%`; track.append(fill);
      const p = document.createElement('span'); p.className = 'pct'; p.textContent = `${pct}%`;
      li.append(name, track, p); return li;
    }));
    const state = $('[data-gh-state]');
    state.dataset.mode = live ? 'live' : 'snapshot';
    $('[data-gh-state-text]').textContent = live ? tc('ghLiveNow')
      : updated ? tc('ghUpdated', { d: new Date(updated).toLocaleDateString(locale, { day: 'numeric', month: 'short' }) }) : '';
  }

  function apply(all: Commit[] | null, live: boolean) {
    const src = all ?? null;
    dates = (src ? src.map((c) => c.date) : cfg.snapshot.dates).map((d) => new Date(d)).sort((a, b) => b.getTime() - a.getTime());
    // começa no menor período que tem dados
    const has = (r: Range) => buckets(r).some((b) => b.n);
    range = has('w12') ? 'w12' : has('m12') ? 'm12' : 'w12';
    root.querySelectorAll<HTMLInputElement>('input[name="gh-range"]').forEach((i) => { i.checked = i.value === range; });
    drawChart();
    drawRest(src ? src.slice(0, 3) : cfg.snapshot.recent, live, cfg.snapshot.updated);
  }

  async function fetchLive(): Promise<Commit[]> {
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE) || 'null');
      if (c && Date.now() - c.at < 10 * 60000) return c.commits;
    } catch {}
    const since = new Date(Date.now() - 365 * DAY).toISOString();
    const results = await Promise.all(repos.map(async (repo) => {
      const r = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=100&since=${since}`, { signal: AbortSignal.timeout(6000) });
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

  panel.querySelectorAll<HTMLInputElement>('input[name="gh-range"]').forEach((i) =>
    i.addEventListener('change', () => { if (i.checked) { range = i.value as Range; drawChart(); } })
  );

  let loaded = false;
  async function load(): Promise<string> {
    if (loaded) return tc('ghShown');
    apply(null, false);
    $('[data-gh-state-text]').textContent = tc('ghLoading');
    try { apply(await fetchLive(), true); }
    catch { apply(null, false); }
    loaded = true;
    return tc('ghShown');
  }
  return { load };
}
