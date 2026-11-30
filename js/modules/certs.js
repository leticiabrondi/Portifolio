/* ============================================================
   CERTIFICAÇÕES — renderiza a lista a partir de data/certs.js
   ============================================================ */
import { CERTS } from '../data/certs.js';

export function initCerts() {
  const list = document.getElementById('certList');
  if (!list) return;
  CERTS.forEach((c) => {
    const li = document.createElement('li');
    li.className = 'cert reveal';
    const org = document.createElement('span'); org.className = 'cert__org'; org.textContent = c.org;
    const name = document.createElement('span'); name.className = 'cert__name'; name.textContent = c.name;
    const meta = document.createElement('span'); meta.className = 'cert__meta'; meta.textContent = `${c.year} · ${c.meta}`;
    li.append(org, name, meta);
    list.append(li);
  });
}
