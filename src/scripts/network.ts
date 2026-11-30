/* Rede de pontos do início: dados (pontos) que se conectam (IA).
   Pausa fora da tela, com a aba oculta e quando o movimento está reduzido. */
import { motionReduced } from './prefs';

export function initNetwork(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, raf = 0, running = false, color = '91,43,196', spark = '120,160,20';
  type N = { x: number; y: number; vx: number; vy: number; r: number; s: boolean };
  let nodes: N[] = [];

  const readColor = () => {
    const cs = getComputedStyle(document.documentElement);
    color = cs.getPropertyValue('--net').trim() || color;
    spark = cs.getPropertyValue('--net-node').trim() || spark;
  };

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(60, (w * h) / 18000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.6 + 0.8,
      s: Math.random() < 0.14 // alguns pontos em lima: a faísca da marca
    }));
    draw();
  }

  function draw() {
    ctx!.clearRect(0, 0, w, h);
    const max = Math.min(130, w / 7);
    for (let a = 0; a < nodes.length; a++) {
      const p = nodes[a];
      for (let b = a + 1; b < nodes.length; b++) {
        const q = nodes[b], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < max) {
          ctx!.strokeStyle = `rgba(${color},${(1 - d / max) * 0.25})`;
          ctx!.beginPath(); ctx!.moveTo(p.x, p.y); ctx!.lineTo(q.x, q.y); ctx!.stroke();
        }
      }
      ctx!.fillStyle = p.s ? `rgba(${spark},.85)` : `rgba(${color},.5)`;
      ctx!.beginPath(); ctx!.arc(p.x, p.y, p.s ? p.r + 1.2 : p.r, 0, Math.PI * 2); ctx!.fill();
    }
  }

  function step() {
    for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    draw();
    raf = requestAnimationFrame(step);
  }

  let inView = true;
  const play = () => { if (!running && inView && !motionReduced() && !document.hidden) { running = true; raf = requestAnimationFrame(step); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  readColor();
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? play() : stop(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  document.addEventListener('prefschange', () => { readColor(); stop(); draw(); play(); });
}
