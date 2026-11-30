/* ============================================================
   NAVEGAÇÃO — marca a seção ativa nas duas barras (topo e app)
   e dá borda à barra do topo ao rolar
   ============================================================ */
export function initNav() {
  const links = [...document.querySelectorAll('[data-nav]')];
  const ids = [...new Set(links.map((a) => a.dataset.nav))];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

  const setActive = (id) => {
    links.forEach((a) => {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  // a seção ativa é a que cruza uma linha a 35% da altura da tela
  const update = () => {
    const line = window.innerHeight * 0.35;
    let active = sections[0]?.id;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= line) active = s.id;
    }
    // no fim da página, a última seção fica ativa
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      active = sections[sections.length - 1]?.id;
    }
    setActive(active);
    document.getElementById('topbar')?.classList.toggle('is-scrolled', window.scrollY > 8);
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  // ao navegar por link interno, leva o foco para a seção (leitores de tela e teclado)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    setTimeout(() => target.focus({ preventScroll: true }), 0);
  });
}
