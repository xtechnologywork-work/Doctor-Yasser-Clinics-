import { useEffect } from 'react';

/**
 * Staggered entrances: any element with [data-reveal] rises in once when it enters the viewport.
 * Content is only hidden when the `js` class is present (set in index.html), so it never stays
 * hidden without script. Siblings inside [data-reveal-group] are staggered automatically.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __revealReady?: boolean }).__revealReady = true;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
    document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
      group.querySelectorAll<HTMLElement>(':scope > [data-reveal], :scope [data-reveal-item]').forEach((el, i) => {
        el.style.setProperty('--i', String(i));
      });
    });
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    root.classList.add('reveal-ready');
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
