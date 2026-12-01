/* Galerias dos estudos de caso + foto ampliada (lightbox). */
import { tc } from './i18n';

type Item = { src: string; title: string; alt: string; caption: string };

export function initGallery() {
  const dlg = document.getElementById('lightbox') as HTMLDialogElement | null;
  if (!dlg) return;
  const img = dlg.querySelector<HTMLImageElement>('[data-lb-img]')!;
  const cap = dlg.querySelector<HTMLElement>('[data-lb-caption]')!;
  const ttl = dlg.querySelector<HTMLElement>('[data-lb-title]')!;
  const count = dlg.querySelector<HTMLElement>('[data-lb-count]')!;
  const prev = dlg.querySelector<HTMLButtonElement>('[data-lb-prev]')!;
  const next = dlg.querySelector<HTMLButtonElement>('[data-lb-next]')!;
  const full = dlg.querySelector<HTMLAnchorElement>('[data-lb-full]');
  let items: Item[] = [], name = '', i = 0, opener: HTMLElement | null = null;

  function show(n: number) {
    i = Math.max(0, Math.min(items.length - 1, n));
    const it = items[i];
    img.src = it.src;
    if (full) full.href = it.src;
    img.alt = it.alt;
    ttl.textContent = it.title;
    cap.textContent = it.caption || it.alt;
    count.textContent = tc('imageOf', { name, i: i + 1, n: items.length });
    prev.disabled = i === 0;
    next.disabled = i === items.length - 1;
    const both = items.length > 1;
    prev.hidden = next.hidden = !both;
  }

  document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((g) => {
    const data = JSON.parse(g.querySelector('script[type="application/json"]')?.textContent || '{}');
    g.querySelectorAll<HTMLButtonElement>('.g-thumb').forEach((b) => b.addEventListener('click', () => {
      items = data.items; name = data.name; opener = b;
      show(Number(b.dataset.index));
      dlg.showModal();
    }));
  });

  prev.addEventListener('click', () => show(i - 1));
  next.addEventListener('click', () => show(i + 1));
  dlg.querySelector('[data-lb-close]')!.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
  });
  dlg.addEventListener('close', () => opener?.focus());
}
