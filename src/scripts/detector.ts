/* Mini detector (demonstração por dicionário, roda no navegador).
   Acha medicamentos e efeitos ditos de forma informal e mostra o termo padrão. */
import { tc } from './i18n';

type Lexicon = { drugs: string[]; effects: { says: string[]; term: string }[]; examples: string[] };
type Hit = { start: number; end: number; kind: 'drug' | 'effect'; text: string; term?: string };

/* minúsculas e sem acento, mantendo 1 caractere por caractere (posições batem com o original) */
const fold = (s: string) => [...s].map((c) => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()[0] ?? c).join('').replace(/[’]/g, "'");
const isLetter = (c: string | undefined) => !!c && /[\p{L}\p{N}]/u.test(c);

function detect(text: string, lex: Lexicon): Hit[] {
  const t = fold(text);
  const cands: Hit[] = [];
  const scan = (needle: string, kind: Hit['kind'], term?: string) => {
    const n = fold(needle);
    for (let i = t.indexOf(n); i !== -1; i = t.indexOf(n, i + 1)) {
      if (isLetter(t[i - 1]) || isLetter(t[i + n.length])) continue;
      cands.push({ start: i, end: i + n.length, kind, text: text.slice(i, i + n.length), term });
    }
  };
  lex.drugs.forEach((d) => scan(d, 'drug'));
  lex.effects.forEach((e) => e.says.forEach((s) => scan(s, 'effect', e.term)));
  // fica com o trecho mais longo quando há sobreposição
  cands.sort((a, b) => a.start - b.start || b.end - a.end);
  const out: Hit[] = [];
  for (const c of cands) if (!out.length || c.start >= out[out.length - 1].end) out.push(c);
  return out;
}

export function initDetector(root: HTMLElement) {
  const lex: Lexicon = JSON.parse(root.querySelector('script[type="application/json"]')!.textContent || '{}');
  const input = root.querySelector<HTMLTextAreaElement>('textarea')!;
  const view = root.querySelector<HTMLElement>('[data-view]')!;
  const list = root.querySelector<HTMLElement>('[data-list]')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;

  function run() {
    const text = input.value.trim();
    const hits = detect(text, lex);
    view.replaceChildren();
    let pos = 0;
    for (const h of hits) {
      view.append(text.slice(pos, h.start));
      const m = document.createElement('mark');
      m.className = h.kind;
      m.textContent = h.text;
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = h.kind === 'drug' ? tc('detDrug') : tc('detEffect');
      m.append(' ', tag);
      view.append(m);
      pos = h.end;
    }
    view.append(text.slice(pos));
    list.replaceChildren(...hits.map((h) => {
      const li = document.createElement('li');
      li.className = h.kind;
      const k = document.createElement('span'); k.className = 'k'; k.textContent = h.kind === 'drug' ? tc('detDrug') : tc('detEffect');
      const v = document.createElement('span'); v.className = 'v';
      v.textContent = h.kind === 'drug' ? h.text.toLowerCase() : `“${h.text}” → ${h.term}`;
      li.append(k, v);
      return li;
    }));
    root.toggleAttribute('data-empty', !hits.length);
    status.textContent = hits.length ? tc('detFound', { n: hits.length }) : tc('detNone');
  }

  root.querySelector('form')!.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  root.querySelectorAll<HTMLButtonElement>('[data-example]').forEach((b) =>
    b.addEventListener('click', () => { input.value = b.dataset.example!; run(); })
  );
  input.value = lex.examples[0];
  run();
  status.textContent = '';
}
