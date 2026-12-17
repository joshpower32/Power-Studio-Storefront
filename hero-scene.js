/* =====================================================================
   hero-scene.js — ambient gold-dust drift behind the hero
   Plain Canvas 2D (no WebGL/three.js — this is the storefront, it has to
   render everywhere, instantly, with zero CDN dependency). Time-pure
   motion, pauses off-screen/hidden-tab, and simply never starts for
   prefers-reduced-motion — the existing CSS gradient hero carries those
   visitors with no JS fallback needed.
   ===================================================================== */
(function () {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("heroScene");
  if (!canvas || reduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const hero = canvas.closest(".hero");
  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let running = false;
  let rafId = null;

  function count() {
    return w < 640 ? 34 : w < 1100 ? 55 : 75;
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    const n = count();
    particles = new Array(n).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.8,
      s: 8 + Math.random() * 18,      // px/sec upward drift
      drift: (Math.random() - 0.5) * 6, // px/sec sideways sway
      phase: Math.random() * Math.PI * 2,
      a: 0.15 + Math.random() * 0.4,
    }));
  }

  let last = 0;
  function frame(t) {
    if (!running) return;
    if (!last) last = t;
    const dt = Math.min((t - last) / 1000, 0.05);
    last = t;

    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y -= p.s * dt;
      p.x += Math.sin(t / 1000 + p.phase) * p.drift * dt;
      if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
      if (p.x < -4) p.x = w + 4;
      if (p.x > w + 4) p.x = -4;

      ctx.beginPath();
      ctx.fillStyle = `rgba(212,162,78,${p.a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    last = 0;
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else if (io ? inView : true) start();
  });

  let inView = true;
  let io = null;
  if ("IntersectionObserver" in window && hero) {
    io = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? true;
      if (inView && !document.hidden) start(); else stop();
    }, { threshold: 0 });
    io.observe(hero);
  } else {
    start();
  }
})();
