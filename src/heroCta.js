import { createContext, useContext, useEffect } from 'react';

/**
 * On the homepage the hero has its own "Book pickup" button, so the header button and the
 * mobile booking bar stay hidden until that button scrolls out of view.
 */
export const HeroCtaContext = createContext(() => {});

/**
 * Report whether the element in `ref` (the hero booking button) is on screen.
 * Reports null on unmount, so the next visit starts hidden again.
 */
export function useReportHeroCta(ref) {
  const report = useContext(HeroCtaContext);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      report(false);
      return () => report(null);
    }
    // The sticky header covers the top of the page, so "under the header" counts as gone.
    const header = document.querySelector('.site-header')?.offsetHeight || 0;
    const observer = new IntersectionObserver(([entry]) => report(entry.isIntersecting), {
      rootMargin: `-${header}px 0px 0px 0px`,
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      report(null);
    };
  }, [ref, report]);
}
