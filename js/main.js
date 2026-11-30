/* ============================================================
   MAIN — ponto de entrada: inicializa cada módulo
   ============================================================ */
import { initTheme } from './modules/theme.js';
import { initNav } from './modules/nav.js';
import { initProjects } from './modules/projects.js';
import { initCerts } from './modules/certs.js';
import { initTour } from './modules/tour.js';
import { initNetwork } from './modules/network.js';
import { initReveal, initCopy, initYear } from './modules/ui.js';

initTheme();
initCerts();
initProjects();
initNav();
initReveal();
initCopy();
initYear();
initTour();
initNetwork();

// funciona como app instalável e abre offline depois da primeira visita
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
