import { AboutArt, ArrowIcon } from '../components/art/Art.jsx';
import { Link } from 'react-router-dom';
import '../components/About.css';

export default function AboutPage() {
  return (
    <>
      {/* Dark hero — same language as the homepage & menu pages. */}
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="container about-hero-inner">
          <p className="eyebrow eyebrow--light" aria-hidden="true">Our story</p>
          <h1 id="about-hero-heading" className="display">
            A little lemon, a little <em>love</em>.
          </h1>
          <p className="lead">
            Three generations, one tiny kitchen on Chicago&rsquo;s North Side,
            and a stubborn belief that good food brings people together.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="about-page-heading">
        <div className="container about-grid">
          <div className="about-copy">
            <p className="eyebrow eyebrow--dark" aria-hidden="true">Since 1999</p>
            <h2 id="about-page-heading" className="h2">
              Made by hand, every single day
            </h2>
            <p className="lead">
              Little Lemon was born with nothing but Grandma&rsquo;s recipes and
              a stubborn belief that good food brings people together.
            </p>
            <p>
              Today we still press our own olive oil, bake our bread every
              morning, and squeeze every lemon by hand — just like day one. Our
              menu changes with the seasons because we believe the best meals
              come from the freshest ingredients.
            </p>
            <p>
              Whether you are joining us for a quiet dinner, a celebration with
              friends, or a Sunday lunch with the family — there is a table here
              for you.
            </p>
            <Link to="/booking" className="btn btn--dark">
              Reserve a Table <ArrowIcon />
            </Link>
          </div>
          <div className="about-art">
            <AboutArt />
          </div>
        </div>
      </section>
    </>
  );
}