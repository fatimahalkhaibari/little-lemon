import { StarIcon } from './art/Art.jsx';
import { useMouseParallax } from '../hooks/useMouseParallax.js';
import Reveal from './Reveal.jsx';
import './Reviews.css';

const TESTIMONIALS = [
  {
    quote: 'The best Greek salad in the city — crisp, fresh and generously portioned. This place is a gem.',
    name: 'Aisha B.',
    detail: 'Chicago, IL',
    color: '#E7C8B4',
  },
  {
    quote: 'Bruschetta was the star. We ended up booking again the very next week. Highly recommend the patio.',
    name: 'Marco P.',
    detail: 'Lakeview',
    color: '#C9D6D2',
  },
  {
    quote: 'The lemon dessert alone is worth the trip. Warm service and a gorgeous little dining room.',
    name: 'Sofia R.',
    detail: 'The Loop',
    color: '#EFE3B9',
  },
];

export default function Reviews() {
  const parallaxRef = useMouseParallax(10);

  return (
    <section className="section reviews" aria-labelledby="reviews-heading" ref={parallaxRef}>
      <div className="container">
        <div className="section-head">
          <div className="section-head__copy">
            <p className="eyebrow eyebrow--dark" aria-hidden="true">Guest reviews</p>
            <h2 id="reviews-heading" className="h2">
              <span className="h-line"><span>Loved by our neighborhood</span></span>
            </h2>
          </div>
        </div>

        <div className="reviews-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 120} threshold={0.15}>
              <figure className="review-card">
                <div className="review-stars" aria-label="Rated 5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, j) => (
                    <StarIcon key={j} />
                  ))}
                </div>
                <blockquote className="review-quote">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="review-author">
                  <span className="review-avatar" style={{ backgroundColor: t.color }} aria-hidden="true">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.detail}</small>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}