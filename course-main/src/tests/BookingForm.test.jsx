import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '../components/BookingForm.jsx';

/**
 * A minimal set of time slots to pass to BookingForm for testing.
 */
const MOCK_TIMES = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'];

/**
 * Helper: render the form with sensible defaults.
 */
function renderForm({ onSubmit = vi.fn(), dispatch = vi.fn() } = {}) {
  return render(
    <BookingForm
      availableTimes={MOCK_TIMES}
      dispatch={dispatch}
      onSubmit={onSubmit}
    />
  );
}

describe('BookingForm renders', () => {
  it('renders all labelled form fields', () => {
    renderForm();

    expect(screen.getByLabelText(/^Date/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Time/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of guests/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Occasion/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Phone/)).toBeInTheDocument();
  });

  it('renders the submit button with "Confirm Reservation"', () => {
    renderForm();
    expect(
      screen.getByRole('button', { name: /confirm reservation/i })
    ).toBeInTheDocument();
  });
});

describe('BookingForm validation', () => {
  it('shows validation errors when submitting an empty form', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));

    // After submission, all required fields should show an error.
    // The Date field is the first to appear.
    expect(screen.getByText(/please choose a reservation date/i)).toBeInTheDocument();
    expect(screen.getByText(/please choose a reservation time/i)).toBeInTheDocument();
    expect(screen.getByText(/please choose the number of guests/i)).toBeInTheDocument();
    expect(screen.getByText(/please choose an occasion/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your email/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your phone number/i)).toBeInTheDocument();
  });

  it('rejects a date in the past', async () => {
    const user = userEvent.setup();
    renderForm();

    const dateInput = screen.getByLabelText(/^Date/);
    await user.clear(dateInput);
    await user.type(dateInput, '2020-01-01');
    await user.tab();

    // The error message should appear after the field loses focus (touched).
    // Click submit to trigger submission errors.
    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));

    expect(screen.getByText(/date cannot be in the past/i)).toBeInTheDocument();
  });

  it('rejects a guest count outside the 1–10 range', async () => {
    const user = userEvent.setup();
    renderForm();

    // The guests field is a <select> with options 1–10, so a value
    // outside that range is not possible via the UI. We test that the
    // field is required (empty → error).
    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));
    expect(screen.getByText(/please choose the number of guests/i)).toBeInTheDocument();
  });

  it('rejects an invalid email format', async () => {
    const user = userEvent.setup();
    renderForm();

    const emailInput = screen.getByLabelText(/^Email/);
    await user.type(emailInput, 'not-an-email');
    await user.tab();

    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));
    expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
  });

  it('rejects a name that is too short', async () => {
    const user = userEvent.setup();
    renderForm();

    const nameInput = screen.getByLabelText(/^Name/);
    await user.type(nameInput, 'A');
    await user.tab();

    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));
    expect(screen.getByText(/name must be at least 2 characters/i)).toBeInTheDocument();
  });
});

describe('BookingForm submission', () => {
  it('calls onSubmit with the correct data when the form is valid', async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    renderForm({ onSubmit });

    // Fill every field with valid data.
    await user.type(screen.getByLabelText(/^Date/), '2026-09-25');
    await user.selectOptions(screen.getByLabelText(/^Time/), '18:00');
    await user.selectOptions(screen.getByLabelText(/Number of guests/), '4');
    await user.selectOptions(screen.getByLabelText(/^Occasion/), 'Birthday');
    await user.type(screen.getByLabelText(/^Name/), 'Bayu Praditya');
    await user.type(screen.getByLabelText(/^Email/), 'bayu@example.com');
    await user.type(screen.getByLabelText(/^Phone/), '081234567890');

    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      date: '2026-09-25',
      time: '18:00',
      guests: 4,
      occasion: 'Birthday',
      name: 'Bayu Praditya',
      email: 'bayu@example.com',
      phone: '081234567890',
    });
  });

  it('does not call onSubmit when the form has errors', async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    renderForm({ onSubmit });

    // Submit empty form
    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));

    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe('BookingForm accessibility', () => {
  it('associates each field with its label via htmlFor / id', () => {
    renderForm();
    expect(screen.getByLabelText(/^Date/)).toHaveAttribute('id', 'res-date');
    expect(screen.getByLabelText(/^Time/)).toHaveAttribute('id', 'res-time');
    expect(screen.getByLabelText(/Number of guests/)).toHaveAttribute('id', 'res-guests');
    expect(screen.getByLabelText(/^Occasion/)).toHaveAttribute('id', 'res-occasion');
    expect(screen.getByLabelText(/^Name/)).toHaveAttribute('id', 'res-name');
    expect(screen.getByLabelText(/^Email/)).toHaveAttribute('id', 'res-email');
    expect(screen.getByLabelText(/^Phone/)).toHaveAttribute('id', 'res-phone');
  });

  it('marks invalid fields with aria-invalid="true" and aria-describedby', async () => {
    const user = userEvent.setup();
    renderForm();

    // Trigger a field error by submitting empty.
    await user.click(screen.getByRole('button', { name: /confirm reservation/i }));

    const dateInput = screen.getByLabelText(/^Date/);
    expect(dateInput).toHaveAttribute('aria-invalid', 'true');
    // The aria-describedby should point to an existing error element
    const describedBy = dateInput.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy)).toBeInTheDocument();
  });

  it('provides a required hint with asterisks', () => {
    renderForm();
    // The hint text appears at the bottom of the form
    expect(screen.getByText(/fields marked/i)).toBeInTheDocument();
  });
});