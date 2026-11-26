import { useEffect } from 'react';

/** [selector, animation variant, stagger in ms between siblings] */
const REVEALS = [
  ['.stat-card', 'pop', 110],
  ['.section-head .eyebrow', 'pop', 0],
  ['.section-head h2', 'wipe', 0],
  ['.section-head .lede', 'up', 0],
  ['.section-head > .btn', 'pop', 0],
  ['.svc-card', 'rise', 90],
  ['#explore-services h2, #explore-services p', 'up', 90],
  ['#explore-services li', 'left', 80],
  ['#pricing .container > p', 'up', 0],
  ['#pricing mark', 'mark', 130],
  ['.feat', 'flip', 110],
  ['.step', 'rise', 120],
  ['.faq-item', 'right', 70],
  ['.section-faq .container > p', 'up', 0],
  ['.testi', 'rise', 110],
  ['.shop-picker-card', 'rise', 130],
  ['.cta', 'zoom', 0],
  ['.cta h2, .cta p, .cta-actions', 'up', 110],
];

const TILT = '.svc-card, .feat, .step, .shop-picker-card, .hx-shop, .testi, .stat-card';
const MAGNET = '.btn';

/** Hides below-the-fold elements, then animates each one as it scrolls into view. */
function setupReveals(root) {
  if (!('IntersectionObserver' in window)) return () => {};
  const pending = [];

  const finish = (el) => {
    delete el.dataset.reveal;
    delete el.dataset.revealed;
    el.style.removeProperty('--d');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.revealed = '';
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );

  // Drop the reveal attributes once finished so hover transforms take over cleanly.
  const onEnd = (event) => {
    if (event.target.dataset?.reveal && event.animationName.startsWith('rv-')) finish(event.target);
  };
  root.addEventListener('animationend', onEnd);

  for (const [selector, variant, stagger] of REVEALS) {
    const siblings = new Map();
    for (const el of root.querySelectorAll(selector)) {
      const index = siblings.get(el.parentElement) ?? 0;
      siblings.set(el.parentElement, index + 1);
      // Anything already on screen stays put, so nothing flashes out on load.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      el.dataset.reveal = variant;
      el.style.setProperty('--d', `${Math.min(index, 8) * stagger}ms`);
      observer.observe(el);
      pending.push(el);
    }
  }

  return () => {
    observer.disconnect();
    root.removeEventListener('animationend', onEnd);
    pending.forEach(finish);
  };
}

/** Draws the line joining the pickup steps as the section scrolls past. */
function setupStepProgress(root) {
  const steps = root.querySelector('.steps');
  if (!steps) return () => {};
  let frame = 0;

  const update = () => {
    frame = 0;
    const { top } = steps.getBoundingClientRect();
    const progress = (window.innerHeight * 0.88 - top) / (window.innerHeight * 0.5);
    steps.style.setProperty('--progress', String(Math.max(0, Math.min(progress, 1))));
  };
  const onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.cancelAnimationFrame(frame);
    steps.style.removeProperty('--progress');
  };
}

/** Card tilt and spotlight, magnetic buttons and hero parallax. */
function setupPointer(root) {
  let tilted = null;
  let magnet = null;
  let last = null;
  let frame = 0;

  const releaseTilt = () => {
    tilted?.style.removeProperty('--rx');
    tilted?.style.removeProperty('--ry');
    tilted = null;
  };
  const releaseMagnet = () => {
    magnet?.style.removeProperty('translate');
    magnet = null;
  };

  const apply = () => {
    frame = 0;
    const { target, x, y } = last;

    const nextTilt = target.closest(TILT);
    if (nextTilt !== tilted) {
      releaseTilt();
      tilted = nextTilt;
    }
    if (tilted) {
      const rect = tilted.getBoundingClientRect();
      const px = (x - rect.left) / rect.width;
      const py = (y - rect.top) / rect.height;
      tilted.style.setProperty('--mx', `${px * 100}%`);
      tilted.style.setProperty('--my', `${py * 100}%`);
      tilted.style.setProperty('--rx', `${(0.5 - py) * 9}deg`);
      tilted.style.setProperty('--ry', `${(px - 0.5) * 11}deg`);
    }

    const nextMagnet = target.closest(MAGNET);
    if (nextMagnet !== magnet) {
      releaseMagnet();
      magnet = nextMagnet;
    }
    if (magnet) {
      const rect = magnet.getBoundingClientRect();
      const dx = (x - rect.left - rect.width / 2) * 0.16;
      const dy = (y - rect.top - rect.height / 2) * 0.26;
      magnet.style.translate = `${dx}px ${dy}px`;
    }

    const hero = target.closest('.hx');
    if (hero) {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--px', String(((x - rect.left) / rect.width) * 2 - 1));
      hero.style.setProperty('--py', String(((y - rect.top) / rect.height) * 2 - 1));
      hero.style.setProperty('--gx', `${x - rect.left}px`);
      hero.style.setProperty('--gy', `${y - rect.top}px`);
    }
  };

  const onMove = (event) => {
    if (!(event.target instanceof Element)) return;
    last = { target: event.target, x: event.clientX, y: event.clientY };
    if (!frame) frame = window.requestAnimationFrame(apply);
  };
  const onLeave = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
    releaseTilt();
    releaseMagnet();
  };

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  return () => {
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    onLeave();
  };
}

/** Client-only motion for the homepage. Does nothing when the visitor prefers reduced motion. */
export function useHomeMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const cleanups = [setupReveals(root), setupStepProgress(root)];
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      cleanups.push(setupPointer(root));
    }
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [rootRef]);
}
