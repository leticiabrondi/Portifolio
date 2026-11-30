/* ============================================================
   TEMA — segue o sistema até a pessoa escolher; guarda a escolha
   ============================================================ */
const KEY = 'theme';
const mq = window.matchMedia('(prefers-color-scheme: dark)');

function current() {
  return document.documentElement.dataset.theme || (mq.matches ? 'dark' : 'light');
}

function syncUI() {
  const t = current();
  const btn = document.getElementById('themeToggle');
  if (btn) btn.setAttribute('aria-label', t === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro');
  const meta = document.querySelectorAll('meta[name="theme-color"]');
  meta.forEach((m) => m.setAttribute('content', t === 'dark' ? '#0b0a12' : '#f7f6fb'));
  document.dispatchEvent(new CustomEvent('themechange', { detail: t }));
}

export function initTheme() {
  const btn = document.getElementById('themeToggle');
  btn?.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch (e) { /* sem storage: só nesta visita */ }
    syncUI();
  });
  mq.addEventListener?.('change', syncUI);
  syncUI();
}
