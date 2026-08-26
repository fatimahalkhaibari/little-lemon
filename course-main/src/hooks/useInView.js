import { useEffect, useRef, useState } from 'react';

/**
 * useInView — observes an element and flips to true once it enters the
 * viewport. Fires once; used to trigger scroll reveals.
 *
 * If the user prefers reduced motion, the element is considered in view
 * immediately so content never stays hidden.
 *
 * @param {object} options IntersectionObserver options
 * @returns {{ ref: React.RefObject, inView: boolean }}
 */
export function useInView({ threshold = 0.18, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null);
  // Users who prefer reduced motion see everything immediately.
  const [inView, setInView] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, threshold, rootMargin]);

  return { ref, inView };
}
