/* ============================================================
   PROJETOS — cards, filtros e detalhes (diálogo / bottom sheet)
   ============================================================ */
import { PROJECTS } from '../data/projects.js';

const FILTER_LABEL = { todos: 'todos', ia: 'IA e Dados', front: 'Front-end', design: 'Design' };

function el(tag, attrs = {}, text) {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  if (text != null) n.textContent = text;
  return n;
}

export function initProjects() {
  const list = document.getElementById('projectList');
  const dialog = document.getElementById('projectDialog');
  if (!list || !dialog) return;

  PROJECTS.forEach((p) => {
    const li = el('li', { class: 'project reveal', 'data-cat': p.cat.join(' ') });
    const btn = el('button', { type: 'button', class: 'project__btn', 'aria-haspopup': 'dialog', 'data-id': p.id });
    btn.innerHTML = `
      <span class="project__media"><img src="${p.img}" alt="" loading="lazy" decoding="async" width="1200" height="700"></span>
      <span class="project__body">
        <span class="project__meta">${p.year} · ${p.kind}</span>
        <span class="project__title"></span>
        <span class="project__desc"></span>
        <span class="project__more">Ver detalhes <svg class="i" aria-hidden="true"><use href="#i-arrow"/></svg></span>
      </span>`;
    btn.querySelector('.project__title').textContent = p.name;
    btn.querySelector('.project__desc').textContent = p.summary;
    li.append(btn);
    list.append(li);
  });

  // filtros
  const chips = [...document.querySelectorAll('[data-filter]')];
  const status = document.getElementById('filterStatus');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    let shown = 0;
    list.querySelectorAll('.project').forEach((li) => {
      const show = f === 'todos' || li.dataset.cat.split(' ').includes(f);
      li.hidden = !show;
      if (show) { shown++; li.classList.add('is-in'); }
    });
    if (status) status.textContent = `${shown} projeto${shown === 1 ? '' : 's'} em ${FILTER_LABEL[f]}`;
  }));

  // detalhes
  let opener = null;
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.project__btn');
    if (!btn) return;
    const p = PROJECTS.find((x) => x.id === btn.dataset.id);
    if (!p) return;
    opener = btn;
    dialog.querySelector('#pdImg').src = p.img;
    dialog.querySelector('#pdImg').alt = `Tela do projeto ${p.name}`;
    dialog.querySelector('#pdMeta').textContent = `${p.year} · ${p.kind}`;
    dialog.querySelector('#pdTitle').textContent = p.name;
    dialog.querySelector('#pdDesc').textContent = p.desc;
    const shows = dialog.querySelector('#pdShows');
    shows.replaceChildren(...p.shows.map((s) => el('li', {}, s)));
    const tags = dialog.querySelector('#pdTags');
    tags.replaceChildren(...p.tags.map((t) => el('li', {}, t)));
    dialog.querySelector('.sheet__inner').scrollTop = 0;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });

  const close = () => dialog.close();
  dialog.querySelector('[data-close]')?.addEventListener('click', close);
  // clique fora do conteúdo fecha
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    opener?.focus();
  });

  // arrastar para baixo fecha o bottom sheet (celular)
  let startY = null;
  const inner = dialog.querySelector('.sheet__inner');
  dialog.addEventListener('touchstart', (e) => {
    startY = inner.scrollTop <= 0 ? e.touches[0].clientY : null;
  }, { passive: true });
  dialog.addEventListener('touchmove', (e) => {
    if (startY == null) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0) dialog.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  dialog.addEventListener('touchend', (e) => {
    if (startY == null) return;
    const dy = e.changedTouches[0].clientY - startY;
    dialog.style.transform = '';
    startY = null;
    if (dy > 110) close();
  });
}
