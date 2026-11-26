/**
 * Soap bubbles on a 2D canvas. They drift upwards, dodge nothing, and pop when the
 * pointer touches them. A click on empty space blows a small burst.
 */

const TAU = Math.PI * 2;

export function createBubbles(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let paused = false;
  let visible = true;
  let bubbles = [];
  let drops = [];

  const rand = (a, b) => a + Math.random() * (b - a);

  const spawn = (x, y, r = rand(5, 24), extra = false) => ({
    // Weighted to the right so the headline stays clear.
    x: x ?? width * (Math.random() < 0.72 ? rand(0.52, 1) : rand(0, 0.52)),
    y: y ?? height + rand(0, height * 0.6),
    r,
    vy: rand(18, 52),
    sway: rand(8, 28),
    phase: rand(0, TAU),
    hue: rand(185, 285),
    born: 0,
    extra,
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const first = !width;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (first) {
      const count = width < 700 ? 10 : 22;
      bubbles = Array.from({ length: count }, () => spawn(undefined, rand(0, height * 1.3)));
    }
  };

  const pop = (b) => {
    const n = 9;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const speed = rand(60, 140);
      drops.push({ x: b.x + Math.cos(a) * b.r, y: b.y + Math.sin(a) * b.r, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: 1, hue: b.hue });
    }
  };

  const drawBubble = (b, x) => {
    const alpha = Math.min(b.born * 2, 1) * Math.min(Math.max(b.y / (height * 0.25), 0), 1);
    ctx.globalAlpha = alpha;
    const body = ctx.createRadialGradient(x, b.y, b.r * 0.35, x, b.y, b.r);
    body.addColorStop(0, `hsla(${b.hue}, 100%, 85%, 0)`);
    body.addColorStop(0.82, `hsla(${b.hue}, 100%, 82%, .08)`);
    body.addColorStop(1, `hsla(${b.hue + 40}, 100%, 86%, .5)`);
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(x, b.y, b.r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.lineWidth = Math.max(1, b.r * 0.09);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, b.y, b.r * 0.68, Math.PI * 1.08, Math.PI * 1.42);
    ctx.stroke();
    ctx.globalAlpha = 1;
  };

  const render = (now) => {
    frame = window.requestAnimationFrame(render);
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    const step = paused ? 0 : dt;
    ctx.clearRect(0, 0, width, height);

    bubbles = bubbles.flatMap((b) => {
      b.born += dt;
      b.y -= b.vy * step;
      b.phase += step * 1.2;
      if (b.y < -b.r * 2) return b.extra ? [] : [spawn()];
      drawBubble(b, b.x + Math.sin(b.phase) * b.sway);
      return [b];
    });

    drops = drops.filter((d) => {
      d.life -= dt * 2.2;
      if (d.life <= 0) return false;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.vy += 220 * dt;
      ctx.fillStyle = `hsla(${d.hue}, 100%, 88%, ${d.life})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 2.2 * d.life + 0.4, 0, TAU);
      ctx.fill();
      return true;
    });
  };

  const start = () => {
    if (!frame && visible) {
      last = 0;
      frame = window.requestAnimationFrame(render);
    }
  };
  const stop = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
  };

  const surface = canvas.closest('section') ?? canvas;
  const locate = (event) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const popAt = ({ x, y }) => {
    let hit = false;
    bubbles = bubbles.flatMap((b) => {
      const bx = b.x + Math.sin(b.phase) * b.sway;
      if (b.born < 0.4 || Math.hypot(bx - x, b.y - y) > b.r + 6) return [b];
      hit = true;
      pop({ ...b, x: bx });
      return b.extra ? [] : [spawn()];
    });
    return hit;
  };
  const onMove = (event) => popAt(locate(event));
  const onDown = (event) => {
    if (event.target.closest('a, button')) return;
    const p = locate(event);
    if (popAt(p) || bubbles.length > 60) return;
    for (let i = 0; i < 7; i++) {
      bubbles.push(spawn(p.x + rand(-50, 50), p.y + rand(-30, 30), rand(4, 16), true));
    }
  };
  surface.addEventListener('pointermove', onMove, { passive: true });
  surface.addEventListener('pointerdown', onDown, { passive: true });

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  sight.observe(canvas);

  resize();
  start();

  return {
    setPaused(value) {
      paused = value;
    },
    destroy() {
      stop();
      sizes.disconnect();
      sight.disconnect();
      surface.removeEventListener('pointermove', onMove);
      surface.removeEventListener('pointerdown', onDown);
    },
  };
}
