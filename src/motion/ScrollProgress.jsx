import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Reading-progress bar, plus `data-scrolled` on <html> so the header can compact.
 * The two thresholds stop the header flickering as its own height changes.
 */
export function ScrollProgress() {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (y > 90) root.dataset.scrolled = '';
      else if (y < 10) delete root.dataset.scrolled;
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
    };
  }, [pathname]);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
