/* Filtros e diálogos (bottom sheet no celular) dos projetos. */
import { tc } from './i18n';
const label = (f: string) => tc(f === 'todos' ? 'fall' : `f${f}`);

export function initProjects() {
  const list = document.getElementById('projList');
  if (!list) return;
  const items = [...list.querySelectorAll<HTMLElement>('.item')];
  const chips = [...document.querySelectorAll<HTMLButtonElement>('#projetos [data-filter]')];
  const status = document.getElementById('projStatus');

  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter!;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    let shown = 0;
    items.forEach((it) => {
      // "IA e Dados" inclui as duas áreas
      const areas = it.dataset.areas!.split(' ');
      const show = f === 'todos' || areas.includes(f) || (f === 'ia' && areas.includes('dados'));
      it.hidden = !show;
      if (show) shown++;
    });
    if (status) status.textContent = tc('projCount', { n: shown, f: label(f) });
  }));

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
