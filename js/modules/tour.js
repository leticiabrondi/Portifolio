/* ============================================================
   TOUR GUIADO — 4 passos, opcional, oferecido na primeira visita
   ============================================================ */
const SEEN = 'tour-seen';
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const isMobile = () => window.matchMedia('(max-width: 899.98px)').matches;

const STEPS = [
  {
    target: ['[data-tour="snapshot"]'],
    title: 'O essencial em 30 segundos',
    text: 'Momento atual, pesquisa, formação, stack e idiomas num só lugar, com o currículo em PDF a um clique.'
  },
  {
    target: ['[data-tour="pesquisa"] .research__card'],
    title: 'Iniciação científica',
    text: 'Pesquisa com bolsa CNPq no IFSP: IA Generativa para encontrar efeitos adversos de medicamentos relatados em redes sociais.'
  },
  {
    target: ['[data-tour="projetos"] .filters', '[data-tour="projetos"]'],
    title: 'Projetos',
    text: 'Filtre por área (IA e Dados, Front-end, Design) e abra um projeto para ver o que ele demonstra.'
  },
  {
    target: ['[data-tour="cv"]', '#contato .contact__email'],
    title: 'Vamos conversar?',
    text: 'Baixe o currículo ou fale comigo por e-mail e LinkedIn. Obrigada pela visita!'
  }
];

const visible = (n) => n && n.offsetParent !== null && n.getClientRects().length > 0;

function waitForScroll() {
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
  const root = document.getElementById('tour');
  const spot = document.getElementById('tourSpot');
  const pop = document.getElementById('tourPop');
  const invite = document.getElementById('tourInvite');
  if (!root || !pop) return;

  const $ = (id) => document.getElementById(id);
  let i = 0, opener = null, open = false;

  const markSeen = () => { try { localStorage.setItem(SEEN, '1'); } catch (e) {} };

  function place(target) {
    const r = target.getBoundingClientRect();
    const pad = 8;
    const top = Math.max(r.top - pad, 8);
    const bottom = Math.min(r.bottom + pad, window.innerHeight - 8);
    Object.assign(spot.style, {
      top: `${top}px`, left: `${Math.max(r.left - pad, 6)}px`,
      width: `${Math.min(r.width + pad * 2, window.innerWidth - 12)}px`, height: `${Math.max(bottom - top, 40)}px`
    });

    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let x, y;
    if (isMobile()) {
      x = (window.innerWidth - pw) / 2;
      const tabbar = document.querySelector('.tabbar')?.getBoundingClientRect();
      y = (tabbar ? tabbar.top : window.innerHeight) - ph - 12;
    } else {
      x = Math.min(Math.max(r.left, 16), window.innerWidth - pw - 16);
      if (bottom + 14 + ph < window.innerHeight) y = bottom + 14;
      else if (top - 14 - ph > 0) y = top - 14 - ph;
      else { y = window.innerHeight - ph - 24; x = window.innerWidth - pw - 24; }
    }
    pop.style.left = `${x}px`;
    pop.style.top = `${y}px`;
  }

  async function show(n) {
    i = n;
    const s = STEPS[i];
    const target = s.target.map((q) => document.querySelector(q)).find(visible);
    $('tourStep').textContent = `Passo ${i + 1} de ${STEPS.length}`;
    $('tourTitle').textContent = s.title;
    $('tourText').textContent = s.text;
    $('tourPrev').hidden = i === 0;
    $('tourNext').textContent = i === STEPS.length - 1 ? 'Concluir' : 'Próximo';
    if (!target) return;

    const r = target.getBoundingClientRect();
    const fits = r.height < window.innerHeight * 0.55;
    target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: fits ? 'center' : 'start' });
    await waitForScroll();
    place(target);
    $('tourNext').focus();
  }

  function start(e) {
    opener = e?.currentTarget || document.activeElement;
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
    document.querySelector('main')?.removeAttribute('inert');
    opener?.focus?.();
  }

  document.querySelectorAll('[data-tour-start]').forEach((b) => b.addEventListener('click', start));
  $('tourNext').addEventListener('click', () => (i < STEPS.length - 1 ? show(i + 1) : end()));
  $('tourPrev').addEventListener('click', () => i > 0 && show(i - 1));
  $('tourSkip').addEventListener('click', end);
  root.addEventListener('click', (e) => { if (e.target === root) end(); });

  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); end(); }
    if (e.key === 'ArrowRight') $('tourNext').click();
    if (e.key === 'ArrowLeft') $('tourPrev').click();
    if (e.key === 'Tab') {
      const f = [...pop.querySelectorAll('button')].filter((b) => !b.hidden);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => open && show(i));

  // convite discreto na primeira visita, depois de alguns segundos
  let seen = false;
  try { seen = localStorage.getItem(SEEN) === '1'; } catch (e) {}
  if (!seen && invite) {
    setTimeout(() => { if (!open) invite.hidden = false; }, 2500);
    $('tourDismiss')?.addEventListener('click', () => { invite.hidden = true; markSeen(); });
  }
}
