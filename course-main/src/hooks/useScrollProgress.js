import { useEffect, useState } from 'react';

const REDUCED_MOTION = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * useScrollProgress — returns a 0→1 value describing how far the given
 * element has travelled through the viewport while scrolling.
 *
 *   0 → the top of the element reaches the bottom edge of the viewport
 *   1 → the bottom of the element reaches the top edge of the viewport
 *
 * Uses requestAnimationFrame throttling; disabled for reduced-motion
 * users (returns 1 immediately) so content is always fully revealed.
 *
 * @param {React.RefObject} ref element to track
 * @returns {number} progress between 0 and 1
 */
export function useScrollProgress(ref) {
  const [progress, setProgress] = useState(() => (REDUCED_MOTION() ? 1 : 0));

  useEffect(() => {
    if (REDUCED_MOTION()) return;

    let raf = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight;
      const total = rect.height + viewport;
      const traveled = viewport - rect.top;
      setProgress(Math.min(1, Math.max(0, traveled / total)));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref]);

  return progress;
}
