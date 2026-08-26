import { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm.jsx';
import { updateTimes, initializeTimes } from '../reducers/timesReducer.js';
import { submitAPI } from '../utils/api.js';
import { CitrusSlice } from '../components/art/Art.jsx';
import './Booking.css';

const INFO_POINTS = [
  'Tables are held for 15 minutes after your chosen time',
  'Parties larger than 10 — please call us directly',
  'Walk-ins always welcome for brunch and lunch',
];

export default function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();

  /**
   * Called by the form once all fields pass validation.
   * Submits to the (mock) API, then navigates to the confirmation page.
   */
  const handleSubmit = (formData) => {
    const success = submitAPI(formData);
    if (success) {
      navigate('/confirmed', { state: { booking: formData } });
    }
  };

  return (
    <section className="booking-page" aria-labelledby="booking-heading">
      <div className="container">
        <header className="booking-page-header">
          <p className="eyebrow">Reservations</p>
          <h1 id="booking-heading" className="display">
            Reserve a table
          </h1>
          <p className="lead">
            Pick a date, a time and your party size — we’ll take care of the
            rest. Confirmations are instant.
          </p>
        </header>

        <div className="booking-page-layout">
          <div className="booking-form-wrapper">
            <BookingForm
              availableTimes={availableTimes}
              dispatch={dispatch}
              onSubmit={handleSubmit}
            />
          </div>

          <aside className="booking-sidebar">
            <div>
              <h3>Good to know</h3>
              <ul>
                {INFO_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Opening hours</h3>
              <ul>
                <li>Mon – Thu · 11:00 – 22:00</li>
                <li>Fri – Sat · 11:00 – 23:00</li>
                <li>Sun · 10:00 – 21:00</li>
              </ul>
            </div>
            <div className="art-wrapper" aria-hidden="true">
              <CitrusSlice />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
