import { useEffect, useRef } from 'react';

/** Elements that show a word inside the ring: [selector, label]. `data-cursor` wins. */
const LABELS = [
  ['.explore-list li', 'Open'],
  ['.shop-picker-card', 'Visit'],
  ['.blog-card', 'Read'],
];
const INTERACTIVE = 'a, button, [role="button"], summary, label';
const MAGNETIC = '.btn, [data-magnetic]';

function labelFor(target) {
  const own = target.closest('[data-cursor]');
  if (own) return own.dataset.cursor;
  return LABELS.find(([selector]) => target.closest(selector))?.[1] ?? '';
}

/**
 * Site-wide pointer polish for mouse users: a ring that trails the cursor and reacts to
 * links, and buttons that lean towards it. The native cursor stays visible.
 */
export function CursorFollower() {
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const goal = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;
    let magnet = null;

    const tick = () => {
      at.x += (goal.x - at.x) * 0.2;
      at.y += (goal.y - at.y) * 0.2;
      ring.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      frame = Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) > 0.2 ? window.requestAnimationFrame(tick) : 0;
    };

    const release = () => {
      magnet?.style.removeProperty('--tx');
      magnet?.style.removeProperty('--ty');
      magnet = null;
    };

    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      goal.x = event.clientX;
      goal.y = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      if (!ring.classList.contains('is-on')) {
        at.x = goal.x;
        at.y = goal.y;
        ring.classList.add('is-on');
      }
      const label = labelFor(target);
      labelRef.current.textContent = label;
      ring.classList.toggle('has-label', Boolean(label));
      ring.classList.toggle('is-link', Boolean(target.closest(INTERACTIVE)));
      ring.classList.toggle('is-hidden', Boolean(target.closest('input, textarea, select, iframe')));
      if (!frame) frame = window.requestAnimationFrame(tick);

      const pull = target.closest(MAGNETIC);
      if (pull !== magnet) release();
      if (pull) {
        magnet = pull;
        const box = pull.getBoundingClientRect();
        pull.style.setProperty('--tx', `${((event.clientX - box.left - box.width / 2) * 0.18).toFixed(1)}px`);
        pull.style.setProperty('--ty', `${((event.clientY - box.top - box.height / 2) * 0.28).toFixed(1)}px`);
      }
    };

    const onLeave = () => {
      ring.classList.remove('is-on');
      release();
    };
    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(frame);
      release();
    };
  }, []);

  return (
    <div ref={ringRef} className="cursor-ring" aria-hidden="true">
      <span ref={labelRef} />
    </div>
  );
}
