import { useEffect } from 'react';

/** [selector, animation variant, stagger in ms between siblings] */
const REVEALS = [
  ['.stat-card', 'flip', 120],
  ['.trust-strip .item', 'pop', 100],
  ['.section-head .eyebrow', 'left', 0],
  ['.section-head h2:has(.w)', 'words', 0],
  ['.section-head h2:not(:has(.w))', 'mask', 0],
  ['.section-head .lede', 'up', 0],
  ['.section-head > .btn', 'pop', 0],
  ['.svc-card', 'flip', 110],
  ['.explore-intro', 'left', 0],
  ['.explore-list li', 'right', 100],
  ['.price-intro, .price-foot', 'up', 0],
  ['.price-menu li', 'pop', 80],
  ['.feat', 'flip', 140],
  ['.step', 'up', 140],
  ['.faq-item', 'right', 90],
  ['.section-faq .container > p', 'up', 0],
  ['.testi', 'pop', 130],
  ['.shop-picker-card', 'flip', 160],
  ['.cta', 'pop', 0],
  ['.cta h2:has(.w)', 'words', 0],
  ['.cta p, .cta-actions', 'up', 160],
];

/** Cards that lean towards the pointer, and everything that receives its position. */
const TILT = '.dock-card, .svc-card, .shop-picker-card';
const SPOT = `${TILT}, .stat-card`;

const clamp01 = (n) => Math.max(0, Math.min(n, 1));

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

  // Drop the reveal attributes once finished so hover transitions take over cleanly.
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

/**
 * Everything tied to scroll position: the hero shrinking away, the pickup line filling,
 * the dark band widening and the ribbons speeding up with the visitor.
 */
function setupScroll(root) {
  const hero = root.querySelector('.hx');
  const steps = root.querySelector('.steps');
  const why = root.querySelector('.why');
  const ribbons = root.querySelector('.ribbons');
  let frame = 0;
  let lastY = window.scrollY;
  let speed = 0;

  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    const y = window.scrollY;

    if (hero) hero.style.setProperty('--hp', clamp01(y / (hero.offsetHeight * 0.85)).toFixed(3));

    if (steps) {
      const progress = clamp01((vh * 0.88 - steps.getBoundingClientRect().top) / (vh * 0.5));
      steps.style.setProperty('--progress', progress.toFixed(3));
      const items = steps.children;
      for (let i = 0; i < items.length; i++) items[i].classList.toggle('is-lit', progress > i / items.length + 0.02);
    }

    if (why) why.style.setProperty('--in', clamp01((vh - why.getBoundingClientRect().top) / (vh * 0.75)).toFixed(3));

    speed = Math.max(speed * 0.92, Math.min(Math.abs(y - lastY) / 12, 6));
    lastY = y;
    if (ribbons?.getAnimations) {
      for (const animation of ribbons.getAnimations({ subtree: true })) {
        if (animation.animationName === 'ribbon') animation.playbackRate = 1 + speed;
      }
    }
    // Keep ticking until the ribbons have settled back to their resting speed.
    if (speed > 0.05) frame = window.requestAnimationFrame(update);
    else speed = 0;
  };
  const onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    window.cancelAnimationFrame(frame);
    hero?.style.removeProperty('--hp');
    steps?.style.removeProperty('--progress');
    why?.style.removeProperty('--in');
  };
}

/** Pointer-aware hovers: spotlights, 3D tilt and the side the explore rows flood from. */
function setupPointer(root) {
  const place = (el, event) => {
    const box = el.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    return { px: x / box.width - 0.5, py: y / box.height - 0.5 };
  };

  const reset = (el) => {
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
  };

  const setSide = (event) => {
    const row = event.target.closest?.('.explore-list li');
    if (!row || row.contains(event.relatedTarget)) return;
    const box = row.getBoundingClientRect();
    row.style.setProperty('--from', event.clientY < box.top + box.height / 2 ? '0%' : '100%');
  };

  const onMove = (event) => {
    if (event.pointerType === 'touch') return;
    // The "why" cards share one light, so every card tracks it.
    const grid = event.target.closest('.features-grid');
    if (grid) for (const card of grid.children) place(card, event);

    const el = event.target.closest(SPOT);
    if (!el) return;
    const { px, py } = place(el, event);
    if (el.matches(TILT)) {
      const strength = el.matches('.dock-card') ? 6 : 10;
      el.style.setProperty('--rx', `${(-py * strength).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(px * strength).toFixed(2)}deg`);
    }
  };

  const onOut = (event) => {
    setSide(event);
    const el = event.target.closest?.(TILT);
    if (el && !el.contains(event.relatedTarget)) reset(el);
  };

  // pathLength=1 lets the icon strokes draw themselves with one dash rule.
  root.querySelectorAll('.svc-icon svg *, .feat .ico svg *').forEach((shape) => shape.setAttribute('pathLength', '1'));

  root.addEventListener('pointermove', onMove, { passive: true });
  root.addEventListener('pointerover', setSide);
  root.addEventListener('pointerout', onOut);
  return () => {
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerover', setSide);
    root.removeEventListener('pointerout', onOut);
  };
}

/** Client-only motion for the homepage. Does nothing when the visitor prefers reduced motion. */
export function useHomeMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const cleanups = [setupReveals(root), setupScroll(root), setupPointer(root)];
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [rootRef]);
}
