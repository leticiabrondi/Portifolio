/* Abas da seção Carreira: só no celular (no desktop tudo fica visível). */
export function initCareerTabs() {
  const section = document.getElementById('carreira');
  if (!section) return;
  const tabs = [...section.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...section.querySelectorAll<HTMLElement>('[data-panel]')];
  const mq = window.matchMedia('(max-width: 899.98px)');

  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => p.classList.toggle('is-active', p.id === tab.getAttribute('aria-controls')));
    if (focus) tab.focus();
  };

  const mode = () => {
    const tabbed = mq.matches;
    section.classList.toggle('is-tabbed', tabbed);
    panels.forEach((p) => {
      if (tabbed) { p.setAttribute('role', 'tabpanel'); p.tabIndex = 0; }
      else { p.removeAttribute('role'); p.removeAttribute('tabindex'); }
    });
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { e.preventDefault(); select(tabs[(i + n + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });

  // o tour pode pedir a aba da trilha
  document.addEventListener('showpanel', (e) => {
    const t = tabs.find((x) => x.getAttribute('aria-controls') === (e as CustomEvent).detail);
    if (t) select(t);
  });

  select(tabs[0]);
  mode();
  mq.addEventListener('change', mode);
}
