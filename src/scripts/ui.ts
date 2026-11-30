/* Copiar e-mail com aviso, e o aviso (toast) em si. */
import { tc } from './i18n';
export function toast(msg: string) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('is-on');
  window.clearTimeout(Number(t.dataset.h));
  t.dataset.h = String(window.setTimeout(() => t.classList.remove('is-on'), 2400));
}

export function initCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) =>
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy!); toast(tc('copied')); }
      catch { toast(b.dataset.copy!); }
    })
  );
}
