import { useEffect, useRef, useState } from 'react';
import { PHOTO_PRESETS, createPhotoFx } from '../motion/photoFx.js';

/**
 * Wraps a service photo so it moves: unveils on scroll, drifts slowly, leans towards the
 * pointer and carries steam, suds or glints. Still image with reduced motion.
 */
export function LivingPhoto({ className = '', children, ...props }) {
  const ref = useRef(null);
  const fxRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const card = ref.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!('ResizeObserver' in window && 'IntersectionObserver' in window)) return undefined;
    const img = card.querySelector('img');
    if (!img) return undefined;

    const emitters = PHOTO_PRESETS[img.getAttribute('src').split('/').pop()];
    const fx = emitters ? createPhotoFx(card.querySelector('canvas'), img, emitters) : null;
    fxRef.current = fx;
    card.classList.add('is-moving');

    let reveal = null;
    if (card.getBoundingClientRect().top > window.innerHeight * 0.9) {
      card.classList.add('is-waiting');
      reveal = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          card.classList.replace('is-waiting', 'is-revealed');
          reveal.disconnect();
        },
        { rootMargin: '0px 0px -12% 0px' },
      );
      reveal.observe(card);
    }

    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--rx', `${((0.5 - (event.clientY - box.top) / box.height) * 7).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(((event.clientX - box.left) / box.width - 0.5) * 9).toFixed(2)}deg`);
    };
    const onLeave = () => {
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    };
    const onDown = (event) => {
      if (!event.target.closest('button')) fx?.burst(event.clientX, event.clientY);
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave);
    card.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      reveal?.disconnect();
      fx?.destroy();
      fxRef.current = null;
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
      card.removeEventListener('pointerdown', onDown);
      card.classList.remove('is-moving', 'is-waiting', 'is-revealed');
    };
  }, []);

  useEffect(() => {
    fxRef.current?.setPaused(paused);
    // classList rather than className, so React does not wipe the reveal classes.
    ref.current?.classList.toggle('is-paused', paused);
  }, [paused]);

  return (
    <div {...props} ref={ref} className={`${className} living`}>
      <div className="living-frame">
        {children}
        <canvas aria-hidden="true" />
      </div>
      <button
        type="button"
        className="living-pause"
        aria-label={paused ? 'Play animation' : 'Pause animation'}
        onClick={() => setPaused((value) => !value)}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M8 5l12 7-12 7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
        </svg>
      </button>
    </div>
  );
}
