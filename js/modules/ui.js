/* ============================================================
   PEQUENOS DETALHES — entrada ao rolar, copiar e-mail, toast, ano
   ============================================================ */
export function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('is-on'), 2200);
}

export function initReveal() {
  const targets = document.querySelectorAll(
    '.section__title, .section__lead, .research__card, .timeline__item, .skill-group, .edu-card, .contact__card, .reveal'
  );
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach((t) => { t.classList.add('reveal'); io.observe(t); });
}

export function initCopy() {
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      toast('E-mail copiado');
    } catch (e) {
      toast(b.dataset.copy);
    }
  }));
}

export function initYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
