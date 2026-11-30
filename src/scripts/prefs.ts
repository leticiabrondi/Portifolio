/* Preferências de tema e acessibilidade: aplicadas no <html> e salvas no navegador. */
import { tc } from './i18n';
export type Prefs = {
  theme?: 'light' | 'dark';
  contrast?: 'high';
  font?: 'legible';
  spacing?: 'wide';
  links?: 'underline';
  motion?: 'reduce';
  scale?: number;
};

const KEY = 'prefs';
const SCALES = [0.875, 1, 1.125, 1.25, 1.375, 1.5];
const root = document.documentElement;
const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');

export function readPrefs(): Prefs {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; }
}
function save(p: Prefs) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* só nesta visita */ }
}

export function apply(p: Prefs) {
  const set = (k: string, v?: string) => (v ? (root.dataset[k] = v) : delete root.dataset[k]);
  set('theme', p.theme);
  set('contrast', p.contrast);
  set('font', p.font);
  set('spacing', p.spacing);
  set('links', p.links);
  set('motion', p.motion);
  if (p.scale && p.scale !== 1) root.style.setProperty('--scale', String(p.scale));
  else root.style.removeProperty('--scale');
  document.dispatchEvent(new CustomEvent('prefschange', { detail: p }));
}

export const currentTheme = (): 'light' | 'dark' =>
  (root.dataset.theme as 'light' | 'dark') || (darkMQ.matches ? 'dark' : 'light');

export const motionReduced = () =>
  root.dataset.motion === 'reduce' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initPrefs() {
  const panel = document.getElementById('a11yPanel') as HTMLDialogElement | null;
  let prefs = readPrefs();

  const sync = () => {
    // botão de tema do topo
    document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((b) =>
      b.setAttribute('aria-label', currentTheme() === 'dark' ? tc('themeToLight') : tc('themeToDark'))
    );
    if (!panel) return;
    const scale = prefs.scale ?? 1;
    const out = panel.querySelector('#scaleValue');
    if (out) out.textContent = `${Math.round(scale * 100)}%`;
    panel.querySelector<HTMLButtonElement>('[data-scale="-1"]')!.disabled = scale <= SCALES[0];
    panel.querySelector<HTMLButtonElement>('[data-scale="1"]')!.disabled = scale >= SCALES[SCALES.length - 1];
    panel.querySelectorAll<HTMLInputElement>('input[name="theme"]').forEach((r) => (r.checked = r.value === (prefs.theme ?? 'system')));
    panel.querySelectorAll<HTMLButtonElement>('[data-pref]').forEach((b) => {
      const k = b.dataset.pref as keyof Prefs;
      b.setAttribute('aria-checked', String(prefs[k] === b.dataset.on));
    });
  };

  const update = (patch: Partial<Prefs>) => {
    prefs = { ...prefs, ...patch };
    (Object.keys(prefs) as (keyof Prefs)[]).forEach((k) => prefs[k] === undefined && delete prefs[k]);
    save(prefs);
    apply(prefs);
    sync();
  };

  document.querySelectorAll('[data-theme-toggle]').forEach((b) =>
    b.addEventListener('click', () => update({ theme: currentTheme() === 'dark' ? 'light' : 'dark' }))
  );

  let opener: HTMLElement | null = null;
  document.querySelectorAll<HTMLElement>('[data-a11y-open]').forEach((b) =>
    b.addEventListener('click', () => { opener = b; sync(); panel?.showModal(); })
  );

  if (panel) {
    panel.querySelector('[data-close]')?.addEventListener('click', () => panel.close());
    panel.addEventListener('click', (e) => { if (e.target === panel) panel.close(); });
    panel.addEventListener('close', () => opener?.focus());
    panel.querySelectorAll<HTMLButtonElement>('[data-scale]').forEach((b) =>
      b.addEventListener('click', () => {
        const i = SCALES.indexOf(prefs.scale ?? 1);
        const next = SCALES[Math.min(SCALES.length - 1, Math.max(0, (i < 0 ? 1 : i) + Number(b.dataset.scale)))];
        update({ scale: next === 1 ? undefined : next });
      })
    );
    panel.querySelectorAll<HTMLInputElement>('input[name="theme"]').forEach((r) =>
      r.addEventListener('change', () => update({ theme: r.value === 'system' ? undefined : (r.value as 'light' | 'dark') }))
    );
    panel.querySelectorAll<HTMLButtonElement>('[data-pref]').forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.pref as keyof Prefs;
        update({ [k]: prefs[k] === b.dataset.on ? undefined : b.dataset.on } as Partial<Prefs>);
      })
    );
    panel.querySelector('[data-reset]')?.addEventListener('click', () => {
      prefs = {};
      save(prefs);
      apply(prefs);
      sync();
    });
  }

  darkMQ.addEventListener('change', () => { sync(); document.dispatchEvent(new CustomEvent('prefschange')); });
  sync();
}
