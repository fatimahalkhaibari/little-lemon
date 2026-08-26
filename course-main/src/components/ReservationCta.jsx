import { Link } from 'react-router-dom';
import { ArrowIcon } from './art/Art.jsx';
import Reveal from './Reveal.jsx';
import './ReservationCta.css';

export default function ReservationCta() {
  return (
    <section className="reserve-cta" aria-labelledby="cta-heading">
      <Reveal threshold={0.2} className="container">
        <div className="reserve-cta-inner">
          <p className="eyebrow eyebrow--dark" aria-hidden="true">Book a table</p>
          <h2 id="cta-heading" className="display reserve-cta-title">
            Your table is waiting
          </h2>
          <p className="lead reserve-cta-lead">
            Reserve in under a minute — pick a date, a time and your party
            size, and we&rsquo;ll take care of the rest.
          </p>
          <Link to="/booking" className="btn btn--dark btn--lg">
            Reserve a Table <ArrowIcon />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}