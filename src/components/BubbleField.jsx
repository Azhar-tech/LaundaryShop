import { useEffect, useRef } from 'react';

const SPRITE_SIZE = 96;

/** One soap bubble, drawn once and re-used for every particle. */
function makeSprite() {
  const sprite = document.createElement('canvas');
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const ctx = sprite.getContext('2d');
  const c = SPRITE_SIZE / 2;

  const body = ctx.createRadialGradient(c, c, c * 0.45, c, c, c - 2);
  body.addColorStop(0, 'rgba(170, 215, 255, 0)');
  body.addColorStop(0.75, 'rgba(150, 205, 255, 0.14)');
  body.addColorStop(1, 'rgba(190, 245, 230, 0.55)');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(c, c, c - 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(c, c, c * 0.68, Math.PI * 1.1, Math.PI * 1.42);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.beginPath();
  ctx.arc(c * 1.38, c * 1.38, 3.5, 0, Math.PI * 2);
  ctx.fill();
  return sprite;
}

function spawn(width, height, anywhere) {
  const r = 4 + Math.random() ** 2 * 26;
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : height + r + Math.random() * 80,
    r,
    speed: 14 + Math.random() * 34,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.6,
    pushX: 0,
    pushY: 0,
  };
}

/** Rising soap bubbles that drift away from the cursor. Decorative and client-only. */
export function BubbleField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement?.parentElement;
    if (!canvas || !host) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const sprite = makeSprite();
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let bubbles = [];
    let frame = 0;
    let previous = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(48, Math.max(16, width / 30)));
      bubbles = Array.from({ length: count }, () => spawn(width, height, true));
    };

    const draw = (now) => {
      const dt = Math.min((now - (previous || now)) / 1000, 0.05);
      previous = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < bubbles.length; i += 1) {
        const b = bubbles[i];
        b.y -= b.speed * dt;
        b.phase += dt * 1.4;

        const dx = b.x + b.pushX - pointer.x;
        const dy = b.y + b.pushY - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0.1) {
          const force = ((130 - dist) / 130) * 260 * dt;
          b.pushX += (dx / dist) * force;
          b.pushY += (dy / dist) * force;
        }
        b.pushX *= 0.96;
        b.pushY *= 0.96;

        if (b.y < -b.r * 2) bubbles[i] = spawn(width, height, false);

        const x = b.x + Math.sin(b.phase) * 10 + b.pushX;
        const y = b.y + b.pushY;
        ctx.globalAlpha = b.alpha;
        ctx.drawImage(sprite, x - b.r, y - b.r, b.r * 2, b.r * 2);
      }
      ctx.globalAlpha = 1;
      frame = visible ? window.requestAnimationFrame(draw) : 0;
    };

    const start = () => {
      if (frame || !visible) return;
      previous = 0;
      frame = window.requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    start();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    viewObserver.observe(canvas);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    return () => {
      visible = false;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className="hx-bubbles" />;
}
