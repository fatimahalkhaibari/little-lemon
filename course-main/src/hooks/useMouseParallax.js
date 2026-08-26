import { useEffect, useRef } from 'react';

/**
 * useMouseParallax — extremely subtle parallax that follows the cursor.
 *
 * Transforms the target element by a few pixels, lerped each frame for a
 * smooth, weighty feel. Disabled on touch devices and for reduced-motion
 * users so nothing jitters or causes vestibular issues.
 *
 * @param {number} strength max translation in px
 * @returns {React.RefObject} attach to the element that should move
 */
export function useMouseParallax(strength = 16) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const coarse =
      ('matchMedia' in window &&
        window.matchMedia('(pointer: coarse)').matches) ||
      ('matchMedia' in window &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (coarse) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      tx = ((event.clientX - cx) / rect.width) * strength;
      ty = ((event.clientY - cy) / rect.height) * strength;
    };

    const loop = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    loop();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      el.style.transform = '';
    };
  }, [strength]);

  return ref;
}
