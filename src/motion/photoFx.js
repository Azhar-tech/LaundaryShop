/**
 * Cinemagraph-style particles over a still photo: steam off the iron, suds at the
 * cleaning nozzle, glints on fresh laundry. Coordinates are fractions of the photo,
 * so the effects stay put at any size.
 */

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);

/** Keyed by file name. `at` is [x, y]; `spread` is the width of the source. */
export const PHOTO_PRESETS = {
  'SteamPress.webp': [
    { kind: 'steam', at: [0.69, 0.63], spread: 0.14, rate: 12, size: 1 },
    { kind: 'steam', at: [0.7, 0.38], spread: 0.1, rate: 4, size: 0.8 },
  ],
  'dryCleaning.webp': [{ kind: 'steam', at: [0.6, 0.61], spread: 0.1, rate: 10, size: 0.75 }],
  'sofaCleaning.webp': [{ kind: 'suds', at: [0.43, 0.69], spread: 0.12, rate: 11, size: 1 }],
  'carpetCleaning.webp': [{ kind: 'suds', at: [0.45, 0.72], spread: 0.17, rate: 12, size: 1 }],
  'WashandFold.webp': [
    { kind: 'glint', at: [0.16, 0.6], spread: 0.12, rate: 1.2, size: 1 },
    { kind: 'glint', at: [0.38, 0.62], spread: 0.14, rate: 1.4, size: 1 },
    { kind: 'glint', at: [0.54, 0.68], spread: 0.12, rate: 1.2, size: 1 },
    { kind: 'glint', at: [0.77, 0.73], spread: 0.14, rate: 1, size: 0.9 },
  ],
};

/** One soft puff, drawn once and stamped many times. */
function puffSprite() {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 128;
  const ctx = sprite.getContext('2d');
  const fill = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fill.addColorStop(0, 'rgba(255,255,255,.75)');
  fill.addColorStop(0.45, 'rgba(240,247,255,.32)');
  fill.addColorStop(1, 'rgba(240,247,255,0)');
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 128, 128);
  return sprite;
}

/** Each kind knows how a particle is born and how it looks `t` (0 → 1) through its life. */
const KINDS = {
  steam: {
    birth: (x, y, unit) => ({ x, y, vx: rand(-0.018, 0.03) * unit, vy: -rand(0.045, 0.1) * unit, r: rand(0.03, 0.06) * unit, life: rand(2.4, 4) }),
    draw(ctx, p, t, sprite) {
      const r = p.r * (1 + t * 2.4);
      ctx.globalAlpha = Math.sin(Math.PI * Math.min(t * 1.15, 1)) * 0.42;
      ctx.drawImage(sprite, p.x - r + Math.sin(t * 5 + p.seed) * p.r * 0.5, p.y - r, r * 2, r * 2);
    },
  },
  suds: {
    birth: (x, y, unit) => ({ x, y, vx: rand(-0.04, 0.04) * unit, vy: -rand(0.03, 0.11) * unit, r: rand(0.006, 0.022) * unit, life: rand(1.4, 3) }),
    draw(ctx, p, t) {
      const x = p.x + Math.sin(t * 9 + p.seed) * p.r;
      const r = p.r * Math.min(t * 5, 1) * (t > 0.9 ? 1 + (t - 0.9) * 5 : 1);
      ctx.globalAlpha = Math.min((1 - t) * 4, 1);
      ctx.fillStyle = 'rgba(190,225,255,.22)';
      ctx.strokeStyle = 'rgba(255,255,255,.9)';
      ctx.lineWidth = Math.max(0.8, r * 0.12);
      ctx.beginPath();
      ctx.arc(x, p.y, r, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, p.y, r * 0.6, Math.PI * 1.05, Math.PI * 1.45);
      ctx.stroke();
    },
  },
  glint: {
    birth: (x, y, unit) => ({ x, y: y + rand(-0.04, 0.04) * unit, vx: 0, vy: -0.006 * unit, r: rand(0.012, 0.028) * unit, life: rand(0.9, 1.6) }),
    draw(ctx, p, t) {
      const r = p.r * Math.sin(Math.PI * t);
      const w = r * 0.16;
      ctx.globalAlpha = 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(t * 1.4);
      ctx.fillStyle = '#fff';
      ctx.shadowColor = 'rgba(95,242,192,.95)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(w, -w, r, 0);
      ctx.quadraticCurveTo(w, w, 0, r);
      ctx.quadraticCurveTo(-w, w, -r, 0);
      ctx.quadraticCurveTo(-w, -w, 0, -r);
      ctx.fill();
      ctx.restore();
    },
  },
};

export function createPhotoFx(canvas, img, emitters) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const sprite = puffSprite();
  // Attributes, not natural size: lazy images may not have loaded yet.
  const natural = { w: Number(img.getAttribute('width')) || 3, h: Number(img.getAttribute('height')) || 2 };

  let box = { w: 0, h: 0, x: 0, y: 0, dw: 0, dh: 0 };
  let particles = [];
  const due = emitters.map(() => 0);
  let frame = 0;
  let last = 0;
  let paused = false;
  let visible = false;

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Mirror the image's object-fit so particles line up with the photo.
    const contain = window.getComputedStyle(img).objectFit === 'contain';
    const scale = (contain ? Math.min : Math.max)(w / natural.w, h / natural.h);
    const dw = natural.w * scale;
    const dh = natural.h * scale;
    box = { w, h, dw, dh, x: (w - dw) / 2, y: (h - dh) / 2 };
  };

  const add = (kind, x, y, size) => {
    const p = KINDS[kind].birth(x, y, box.dw * size);
    particles.push({ ...p, kind, age: 0, seed: rand(0, TAU) });
  };

  const render = (now) => {
    frame = window.requestAnimationFrame(render);
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    if (paused) return;

    emitters.forEach((e, i) => {
      due[i] += dt * e.rate;
      while (due[i] >= 1) {
        due[i] -= 1;
        const x = box.x + (e.at[0] + rand(-0.5, 0.5) * e.spread) * box.dw;
        add(e.kind, x, box.y + e.at[1] * box.dh, e.size);
      }
    });

    ctx.clearRect(0, 0, box.w, box.h);
    particles = particles.filter((p) => {
      p.age += dt;
      const t = p.age / p.life;
      if (t >= 1) return false;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      KINDS[p.kind].draw(ctx, p, t, sprite);
      return true;
    });
    ctx.globalAlpha = 1;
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

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  sight.observe(canvas);
  resize();

  return {
    setPaused(value) {
      paused = value;
    },
    /** A puff where the visitor taps or clicks. */
    burst(clientX, clientY) {
      if (paused || particles.length > 140) return;
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * box.w;
      const y = ((clientY - rect.top) / rect.height) * box.h;
      const { kind, size } = emitters[0];
      for (let i = 0; i < 9; i++) add(kind, x + rand(-24, 24), y + rand(-18, 18), size);
    },
    destroy() {
      stop();
      sizes.disconnect();
      sight.disconnect();
    },
  };
}
