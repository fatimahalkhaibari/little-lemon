import { useInView } from '../hooks/useInView.js';

/**
 * Reveal — fades and rises its children into view when scrolled to.
 * Pure CSS transition driven by an IntersectionObserver (see useInView).
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {number} [props.delay] stagger delay in ms
 * @param {number} [props.threshold] how much of the element must be visible
 * @param {string} [props.className]
 */
export default function Reveal({ children, delay = 0, threshold, className = '' }) {
  const { ref, inView } = useInView(threshold ? { threshold } : undefined);

  return (
    <div
      ref={ref}
      className={`reveal${inView ? ' is-in' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}
