import { Link } from 'react-router-dom';
import { AboutArt, ArrowIcon } from './art/Art.jsx';
import Reveal from './Reveal.jsx';
import './StorySection.css';

const TIMELINE = [
  { year: '1999', label: 'Grandma opens the first Little Lemon on California Avenue.' },
  { year: '2005', label: 'We start pressing our own olive oil — a game-changer.' },
  { year: '2012', label: 'The lemon dessert lands on the menu. It never leaves.' },
  { year: '2020', label: 'The neighborhood carries us. We owe them everything.' },
  { year: 'Now', label: 'Still cooking, still learning, still squeezing every lemon by hand.' },
];

export default function StorySection() {
  return (
    <section className="section story-section" aria-labelledby="story-heading">
      <div className="container story-grid">
        <div className="story-copy">
          <p className="eyebrow" aria-hidden="true">Our story</p>
          <h2 id="story-heading" className="h2">
            A little lemon, a little love, since 1999
          </h2>
          <p className="lead">
            Little Lemon was born in a tiny kitchen on Chicago&rsquo;s North Side
            with nothing but Grandma&rsquo;s recipes and a stubborn belief that good
            food brings people together.
          </p>
          <p>
            Today we still press our own olive oil, bake our bread every
            morning, and squeeze every lemon by hand — just like day one.
          </p>
          <Link to="/about" className="btn btn--dark">
            Read our story <ArrowIcon />
          </Link>
        </div>

        <div className="story-art">
          <AboutArt />
        </div>
      </div>

      {/* Timeline */}
      <div className="container story-timeline" role="list" aria-label="Little Lemon history">
        {TIMELINE.map((item, i) => (
          <Reveal key={item.year} delay={i * 80} threshold={0.2}>
            <div className="tl-item" role="listitem">
              <span className="tl-dot" aria-hidden="true" />
              <span className="tl-year">{item.year}</span>
              <span className="tl-label">{item.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}