import { Link } from 'react-router-dom';
import { HeroArt, ArrowIcon } from './art/Art.jsx';
import { useMouseParallax } from '../hooks/useMouseParallax.js';
import './Hero.css';

const STATS = [
  { value: '4.8★', label: 'Google rating' },
  { value: '120+', label: 'Seasonal dishes' },
  { value: 'Since 1999', label: 'Chicago, IL' },
];

export default function Hero() {
  const parallaxRef = useMouseParallax(18);

  return (
    <section className="hero section--dark" aria-label="Hero">
      <div className="container hero-inner">
        {/* --- Copy column --- */}
        <div className="hero-copy">
          <p className="eyebrow eyebrow--light rise delay-1" aria-hidden="true">
            Little Lemon · Chicago
          </p>

          <h1 className="display hero-title">
            <span className="h-line">
              <span style={{ '--line-delay': '0.15s' }}>
                Mediterranean flavors,
              </span>
            </span>
            <span className="h-line">
              <span style={{ '--line-delay': '0.35s' }}>
                served with <em>sunshine</em>.
              </span>
            </span>
          </h1>

          <p className="lead rise delay-2">
            A family-owned kitchen crafting seasonal dishes from recipes passed
            down through generations. Fresh, honest, and always made with love.
          </p>

          <div className="hero-actions rise delay-3">
            <Link to="/booking" className="btn btn--lg">
              Reserve a Table <ArrowIcon />
            </Link>
            <Link to="/menu" className="text-link text-link--light">
              Explore the Menu <ArrowIcon />
            </Link>
          </div>

          <dl className="hero-stats rise delay-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <dt className="hero-stat__value">{stat.value}</dt>
                <dd className="hero-stat__label">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* --- Art column --- */}
        <div className="hero-art-wrap" ref={parallaxRef}>
          <div className="hero-art">
            <HeroArt />
          </div>
        </div>
      </div>
    </section>
  );
}