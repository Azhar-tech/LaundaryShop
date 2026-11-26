import { useEffect, useRef, useState } from 'react';
import { createBubbles } from '../motion/bubbles.js';
import { createLiquidRenderer } from '../motion/liquidRenderer.js';

/**
 * The moving layer behind the hero copy. The <img> stack is what the server renders and
 * what shows without WebGL or with reduced motion; the canvases take over when they can.
 */
export function HeroBackdrop({ slides, active, paused }) {
  const liquidRef = useRef(null);
  const bubbleRef = useRef(null);
  const engines = useRef([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!('ResizeObserver' in window && 'IntersectionObserver' in window)) return undefined;

    const liquid = createLiquidRenderer(liquidRef.current, slides, {
      onReady: () => setLive(true),
      onLost: () => setLive(false),
    });
    const bubbles = createBubbles(bubbleRef.current);
    engines.current = [liquid, bubbles].filter(Boolean);

    return () => {
      engines.current.forEach((engine) => engine.destroy());
      engines.current = [];
    };
  }, [slides]);

  useEffect(() => {
    engines.current.forEach((engine) => {
      engine.setPaused(paused);
      engine.show?.(active);
    });
  }, [active, paused]);

  return (
    <>
      <div className={`hx-media${live ? ' is-live' : ''}`}>
        {slides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width="1536"
            height="1024"
            style={{
              objectPosition: `${(slide.mirrored ? 1 - slide.focus[0] : slide.focus[0]) * 100}% ${slide.focus[1] * 100}%`,
              scale: slide.mirrored ? '-1 1' : undefined,
            }}
            className={i === active ? 'is-active' : undefined}
            aria-hidden={i !== active}
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
        <canvas ref={liquidRef} aria-hidden="true" />
      </div>
      <canvas ref={bubbleRef} className="hx-bubbles" aria-hidden="true" />
    </>
  );
}
