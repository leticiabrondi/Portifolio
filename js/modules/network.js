/* ============================================================
   REDE NEURAL DO INÍCIO — pontos (dados) que se conectam (IA).
   Leve: pausa fora da tela, na aba oculta e com movimento reduzido.
   ============================================================ */
export function initNetwork() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let w = 0, h = 0, dpr = 1, nodes = [], raf = 0, running = false;
  let node = '109,40,217', line = '14,116,144';
  const pointer = { x: -9999, y: -9999 };

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    node = cs.getPropertyValue('--net-node').trim() || node;
    line = cs.getPropertyValue('--net-line').trim() || line;
  };

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(70, (w * h) / 16000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28,
      r: Math.random() * 1.6 + .8
    }));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const max = Math.min(140, w / 7);
    for (let a = 0; a < nodes.length; a++) {
      const p = nodes[a];
      for (let b = a + 1; b < nodes.length; b++) {
        const q = nodes[b];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < max) {
          ctx.strokeStyle = `rgba(${line},${(1 - d / max) * .28})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const near = Math.hypot(p.x - pointer.x, p.y - pointer.y) < 120;
      ctx.fillStyle = `rgba(${node},${near ? .95 : .55})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, near ? p.r + 1.2 : p.r, 0, Math.PI * 2); ctx.fill();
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

  const play = () => { if (!running && !reduce.matches && !document.hidden) { running = true; raf = requestAnimationFrame(step); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  readColors();
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  reduce.addEventListener?.('change', () => (reduce.matches ? stop() : play()));
  document.addEventListener('themechange', () => { readColors(); draw(); });
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener('pointerleave', () => { pointer.x = pointer.y = -9999; });
}
