import { useLocation, Link } from 'react-router-dom';
import { ConfirmedArt, ArrowIcon } from '../components/art/Art.jsx';
import './Booking.css';

export default function ConfirmedBookingPage() {
  const location = useLocation();
  const booking = location.state?.booking;

  // If someone navigates directly to /confirmed without a booking,
  // show a friendly fallback.
  if (!booking) {
    return (
      <section className="confirmed-page" aria-labelledby="cf-heading">
        <div className="container">
          <h1 id="cf-heading" className="display">
            No reservation yet
          </h1>
          <p className="lead">
            Head to the booking page to reserve your table.
          </p>
          <Link to="/booking" className="btn btn--dark">
            Reserve a Table <ArrowIcon />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="confirmed-page" aria-labelledby="cf-heading">
      <div className="container">
        <div className="confirmed-art">
          <ConfirmedArt />
        </div>

        <p className="eyebrow">Your table is confirmed</p>
        <h1 id="cf-heading" className="display">
          See you soon, <em>{booking.name}&thinsp;!</em>
        </h1>
        <p className="lead">
          We’re looking forward to welcoming you. Here’s a quick recap of your
          reservation.
        </p>

        <dl className="confirmed-details">
          <div>
            <dt>Date</dt>
            <dd>{booking.date}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{booking.time}</dd>
          </div>
          <div>
            <dt>Guests</dt>
            <dd>{booking.guests} {booking.guests > 1 ? 'guests' : 'guest'}</dd>
          </div>
          <div>
            <dt>Occasion</dt>
            <dd>{booking.occasion}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{booking.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{booking.phone}</dd>
          </div>
        </dl>

        <div className="confirmed-actions">
          <Link to="/" className="btn btn--dark">
            Home <ArrowIcon />
          </Link>
          <Link to="/booking" className="btn btn--ghost">
            Make another reservation
          </Link>
        </div>
      </div>
    </section>
  );
}