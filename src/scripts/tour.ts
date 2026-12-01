/* Tour guiado: destaca 4 pontos da jornada do recrutador. */
import { motionReduced } from './prefs';
import { tc } from './i18n';

const SEEN = 'tour-seen';
const isMobile = () => window.matchMedia('(max-width: 899.98px)').matches;

const STEPS: { panel?: string; target: string[]; key: string }[] = [
  { target: ['[data-tour="snapshot"]'], key: 't1' },
  { target: ['[data-tour="pesquisa"]'], key: 't2' },
  { panel: 'panel-trilha', target: ['[data-tour="trilha"]', '[data-tour="carreira"]'], key: 't3' },
  { target: ['[data-tour="cv"]', '[data-tour="contato"]'], key: 't4' }
];

const visible = (n: Element | null): n is HTMLElement => !!n && (n as HTMLElement).getClientRects().length > 0;

function waitForScroll(): Promise<void> {
  return new Promise((resolve) => {
    let last = -1, still = 0, frames = 0;
    const tick = () => {
      const y = window.scrollY;
      still = y === last ? still + 1 : 0;
      last = y;
      if (still >= 4 || ++frames > 90) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

export function initTour() {
  const $ = (id: string) => document.getElementById(id)!;
  const root = $('tour'), spot = $('tourSpot'), pop = $('tourPop'), invite = $('tourInvite');
  const next = $('tourNext') as HTMLButtonElement, prev = $('tourPrev') as HTMLButtonElement;
  let i = 0, open = false, opener: HTMLElement | null = null;

  const markSeen = () => { try { localStorage.setItem(SEEN, '1'); } catch {} };

  function place(target: HTMLElement) {
    const r = target.getBoundingClientRect(), pad = 8;
    const top = Math.max(r.top - pad, 8);
    // no celular o destaque para acima da gaveta do tour, para os dois nunca se sobreporem
    const floor = isMobile() ? window.innerHeight - pop.offsetHeight - 10 : window.innerHeight - 8;
    const bottom = Math.min(r.bottom + pad, floor);
    Object.assign(spot.style, {
      top: `${top}px`, left: `${Math.max(r.left - pad, 6)}px`,
      width: `${Math.min(r.width + pad * 2, window.innerWidth - 12)}px`, height: `${Math.max(bottom - top, 40)}px`
    });
    if (isMobile()) return; // no celular o balão é uma gaveta fixa embaixo
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let x = Math.min(Math.max(r.left, 16), window.innerWidth - pw - 16), y: number;
    if (bottom + 14 + ph < window.innerHeight) y = bottom + 14;
    else if (top - 14 - ph > 0) y = top - 14 - ph;
    else { y = window.innerHeight - ph - 24; x = window.innerWidth - pw - 24; }
    pop.style.left = `${x}px`;
    pop.style.top = `${y}px`;
  }

  async function show(n: number) {
    i = n;
    const s = STEPS[i];
    if (s.panel) document.dispatchEvent(new CustomEvent('showpanel', { detail: s.panel }));
    const target = s.target.map((q) => document.querySelector(q)).find(visible);
    $('tourStep').textContent = tc('stepOf', { i: i + 1, n: STEPS.length });
    $('tourTitle').textContent = tc(`${s.key}Title`);
    $('tourText').textContent = tc(`${s.key}Text`);
    prev.hidden = i === 0;
    next.textContent = i === STEPS.length - 1 ? tc('finish') : tc('next');
    if (!target) return;
    const fits = target.getBoundingClientRect().height < window.innerHeight * 0.5;
    target.scrollIntoView({ behavior: motionReduced() ? 'auto' : 'smooth', block: isMobile() ? 'start' : fits ? 'center' : 'start' });
    await waitForScroll();
    place(target);
    next.focus();
  }

  function start(e?: Event) {
    opener = (e?.currentTarget as HTMLElement) || (document.activeElement as HTMLElement);
    invite.hidden = true;
    markSeen();
    root.hidden = false;
    open = true;
    document.body.style.overflow = 'hidden';
    document.querySelector('main')?.setAttribute('inert', '');
    show(0);
  }

  function end() {
    if (!open) return;
    open = false;
    root.hidden = true;
    document.body.style.overflow = '';
    const main = document.querySelector<HTMLElement>('main');
    main?.removeAttribute('inert');
    // ao terminar (ou pular), a navegação sempre recomeça do topo da página
    window.scrollTo({ top: 0, behavior: motionReduced() ? 'auto' : 'smooth' });
    if (opener && opener.getClientRects().length && !opener.closest('[hidden]')) opener.focus({ preventScroll: true });
    else main?.focus({ preventScroll: true });
  }

  document.querySelectorAll('[data-tour-start]').forEach((b) => b.addEventListener('click', start));
  next.addEventListener('click', () => (i < STEPS.length - 1 ? show(i + 1) : end()));
  prev.addEventListener('click', () => i > 0 && show(i - 1));
  $('tourSkip').addEventListener('click', end);
  root.addEventListener('click', (e) => { if (e.target === root) end(); });

  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); end(); }
    if (e.key === 'ArrowRight') next.click();
    if (e.key === 'ArrowLeft' && !prev.hidden) prev.click();
    if (e.key === 'Tab') {
      const f = [...pop.querySelectorAll<HTMLButtonElement>('button')].filter((b) => !b.hidden);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => open && show(i));

  let seen = false;
  try { seen = localStorage.getItem(SEEN) === '1'; } catch {}
  if (!seen) {
    setTimeout(() => { if (!open) invite.hidden = false; }, 2500);
    $('tourDismiss').addEventListener('click', () => { invite.hidden = true; markSeen(); });
  }
}
