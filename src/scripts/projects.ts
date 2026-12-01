/* Filtros e diálogos (bottom sheet no celular) dos projetos. */
import { tc } from './i18n';
const label = (f: string) => tc(f === 'todos' ? 'fall' : `f${f}`);

export function initProjects() {
  const list = document.getElementById('projList');
  if (!list) return;
  const items = [...list.querySelectorAll<HTMLElement>('.item')];
  const chips = [...document.querySelectorAll<HTMLButtonElement>('#projetos [data-filter]')];
  const status = document.getElementById('projStatus');

  /* Paginação: 5 por página. Com o SIMAD (que ocupa 2 colunas) na 1ª página, 5 cards fecham
     duas linhas exatas no desktop. Filtro volta para a página 1. Sem JS, tudo aparece. */
  const PER = 5;
  const pager = document.getElementById('projPager');
  const pgList = pager?.querySelector('.pg-list');
  const prev = pager?.querySelector<HTMLButtonElement>('[data-pg="prev"]');
  const next = pager?.querySelector<HTMLButtonElement>('[data-pg="next"]');
  const pageWord = pager?.dataset.labelPage ?? '';
  let filter = 'todos', page = 1;

  const matches = (it: HTMLElement) => {
    // "IA e Dados" inclui as duas áreas
    const areas = it.dataset.areas!.split(' ');
    return filter === 'todos' || areas.includes(filter) || (filter === 'ia' && areas.includes('dados'));
  };

  function render(announce: string | null, focusList = false) {
    const visible = items.filter(matches);
    const pages = Math.max(1, Math.ceil(visible.length / PER));
    page = Math.min(page, pages);
    items.forEach((it) => {
      const idx = visible.indexOf(it);
      it.hidden = idx === -1;
      it.toggleAttribute('data-page-hidden', idx !== -1 && Math.floor(idx / PER) + 1 !== page);
    });
    if (pager && pgList && prev && next) {
      pager.hidden = pages <= 1;
      pgList.replaceChildren(...Array.from({ length: pages }, (_, k) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'pg'; b.textContent = String(k + 1);
        b.setAttribute('aria-label', `${pageWord} ${k + 1}`);
        if (k + 1 === page) b.setAttribute('aria-current', 'page');
        b.addEventListener('click', () => go(k + 1));
        li.append(b);
        return li;
      }));
      prev.disabled = page === 1;
      next.disabled = page === pages;
    }
    if (status && announce !== null) status.textContent = [announce, pages > 1 ? tc('pageOf', { i: page, n: pages }) : ''].filter(Boolean).join(' · ');
    if (focusList) {
      document.getElementById('projetos')?.scrollIntoView({ block: 'start' });
      visible[(page - 1) * PER]?.querySelector<HTMLElement>('.card')?.focus({ preventScroll: true });
    }
    return visible.length;
  }

  function go(p: number) { page = p; render('', true); }
  prev?.addEventListener('click', () => go(page - 1));
  next?.addEventListener('click', () => go(page + 1));

  chips.forEach((chip) => chip.addEventListener('click', () => {
    filter = chip.dataset.filter!;
    page = 1;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    const n = items.filter(matches).length;
    render(tc('projCount', { n, f: label(filter) }));
  }));
  render(null);

  // mais de um botão pode abrir o mesmo estudo de caso (ex.: SIMAD na pesquisa e em projetos)
  const opener = new WeakMap<HTMLDialogElement, HTMLElement>();
  document.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((btn) => {
    const dlg = document.getElementById(btn.dataset.open!) as HTMLDialogElement | null;
    if (!dlg) return;
    btn.addEventListener('click', () => {
      opener.set(dlg, btn);
      dlg.showModal();
      dlg.querySelector('.sheet__inner')?.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';
    });
  });
  document.querySelectorAll<HTMLDialogElement>('dialog.sheet').forEach((dlg) =>
    dlg.addEventListener('close', () => { document.body.style.overflow = ''; opener.get(dlg)?.focus(); })
  );

  document.querySelectorAll<HTMLDialogElement>('dialog.sheet').forEach((dlg) => {
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    // arrastar para baixo fecha a gaveta
    const inner = dlg.querySelector<HTMLElement>('.sheet__inner')!;
    let y0: number | null = null;
    dlg.addEventListener('touchstart', (e) => { y0 = inner.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
    dlg.addEventListener('touchmove', (e) => {
      if (y0 === null) return;
      const dy = e.touches[0].clientY - y0;
      if (dy > 0) dlg.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    dlg.addEventListener('touchend', (e) => {
      if (y0 === null) return;
      const dy = e.changedTouches[0].clientY - y0;
      dlg.style.transform = '';
      y0 = null;
      if (dy > 110) dlg.close();
    });
  });
}
