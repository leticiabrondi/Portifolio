/* Marca a seção ativa nas barras de navegação e leva o foco à seção ao navegar. */
export function initNav() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
  const sections = [...new Set(links.map((a) => a.dataset.nav!))]
    .map((id) => document.getElementById(id))
    .filter((s): s is HTMLElement => !!s);

  const update = () => {
    const line = window.innerHeight * 0.35;
    let active = sections[0]?.id;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) active = s.id;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.at(-1)?.id ?? active;
    links.forEach((a) => (a.dataset.nav === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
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

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const target = document.getElementById(a.getAttribute('href')!.slice(1));
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    setTimeout(() => target.focus({ preventScroll: true }), 0);
  });
}
