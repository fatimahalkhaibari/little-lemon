import { useState } from 'react';
import { ErrorIcon, ArrowIcon } from './art/Art.jsx';
import '../pages/Booking.css';

const OCCASIONS = ['Birthday', 'Anniversary', 'Engagement', 'Other'];
const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const EMPTY_FORM = {
  date: '',
  time: '',
  guests: '',
  occasion: '',
  name: '',
  email: '',
  phone: '',
};

/** Local-timezone ISO date string for "today" (YYYY-MM-DD). */
function todayISO() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/**
 * Validate a single field. Returns an error message, or '' when valid.
 */
function validateField(name, value) {
  switch (name) {
    case 'date': {
      if (!value) return 'Please choose a reservation date.';
      const chosen = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) return 'The date cannot be in the past.';
      return '';
    }
    case 'time':
      return value ? '' : 'Please choose a reservation time.';
    case 'guests': {
      const n = Number(value);
      if (value === '' || Number.isNaN(n)) return 'Please choose the number of guests.';
      if (!Number.isInteger(n) || n < 1 || n > 10) return 'Guests must be between 1 and 10.';
      return '';
    }
    case 'occasion':
      return value ? '' : 'Please choose an occasion.';
    case 'name': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    }
    case 'email': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your email.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return '';
    }
    case 'phone': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your phone number.';
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return 'Please enter a valid phone number (7–15 digits).';
      }
      return '';
    }
    default:
      return '';
  }
}

/**
 * Shared field markup: label, control, and inline error with proper
 * accessibility wiring (htmlFor / aria-invalid / aria-describedby).
 */
function Field({
  id,
  label,
  name,
  value,
  error,
  showError,
  onChange,
  onBlur,
  type = 'text',
  options,
  span,
  extra,
}) {
  const describedBy = showError && error ? `${id}-error` : undefined;
  const invalid = showError && error ? 'true' : undefined;
  const ariaLabel = invalid || describedBy ? { 'aria-invalid': invalid, 'aria-describedby': describedBy } : {};

  return (
    <div className={`field${showError && error ? ' field--error' : ''}${span ? ` field--${span}` : ''}`}>
      <label htmlFor={id}>
        {label} <span className="required" aria-hidden="true">*</span>
      </label>

      {options ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required
          {...ariaLabel}
        >
          <option value="" disabled>
            Select…
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          min={name === 'date' ? todayISO() : undefined}
          required
          {...ariaLabel}
        />
      )}

      {extra}

      {showError && error && (
        <p className="field-error" id={`${id}-error`} role="alert">
          <ErrorIcon /> {error}
        </p>
      )}
    </div>
  );
}

export default function BookingForm({ availableTimes = [], dispatch, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Recompute validation for every field on each render.
  const errors = {};
  Object.keys(EMPTY_FORM).forEach((key) => {
    errors[key] = validateField(key, form[key]);
  });
  const hasErrors = Object.values(errors).some(Boolean);

  const show = (name) => Boolean(touched[name] || submitted);
  const noTimes = form.date && availableTimes.length === 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'date' && dispatch) {
      dispatch({ type: 'UPDATE_TIMES', date: value });
    }
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      // A new date means a new set of slots — never keep a stale time.
      if (name === 'date') next.time = '';
      return next;
    });
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors) return;

    // Strip soft validation errors that would fail server-side too.
    onSubmit({
      ...form,
      date: form.date,
      time: form.time,
      guests: Number(form.guests),
      occasion: form.occasion,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    });
  };

  const timeExtra = noTimes ? (
    <p className="field-note" role="status">
      We’re fully booked on this date — please choose another day.
    </p>
  ) : undefined;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="form-section">
        <legend>Reservation details</legend>
        <div className="form-grid">
          <Field
            id="res-date"
            label="Date"
            name="date"
            type="date"
            value={form.date}
            error={errors.date}
            showError={show('date')}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <Field
            id="res-time"
            label="Time"
            name="time"
            options={availableTimes}
            value={form.time}
            error={errors.time}
            showError={show('time')}
            onChange={handleChange}
            onBlur={handleBlur}
            extra={timeExtra}
          />
          <Field
            id="res-guests"
            label="Number of guests"
            name="guests"
            options={GUEST_OPTIONS}
            value={form.guests}
            error={errors.guests}
            showError={show('guests')}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <Field
            id="res-occasion"
            label="Occasion"
            name="occasion"
            options={OCCASIONS}
            value={form.occasion}
            error={errors.occasion}
            showError={show('occasion')}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>Contact details</legend>
        <div className="form-grid">
          <Field
            id="res-name"
            label="Name"
            name="name"
            span="span2"
            value={form.name}
            error={errors.name}
            showError={show('name')}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <Field
            id="res-email"
            label="Email"
            name="email"
            type="email"
            value={form.email}
            error={errors.email}
            showError={show('email')}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <Field
            id="res-phone"
            label="Phone"
            name="phone"
            type="tel"
            value={form.phone}
            error={errors.phone}
            showError={show('phone')}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
      </fieldset>

      <div className="form-actions">
        <p className="form-hint">Fields marked <span className="required">*</span> are required.</p>
        <button type="submit" className="btn btn--lg">
          Confirm Reservation <ArrowIcon />
        </button>
      </div>
    </form>
  );
}
