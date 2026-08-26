import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

/**
 * Render the whole app inside a memory router starting at a given URL.
 */
function renderAppAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe('App routing', () => {
  it('renders the home page at /', () => {
    renderAppAt('/');
    expect(
      screen.getByRole('heading', { name: /mediterranean flavors/i })
    ).toBeInTheDocument();
  });

  it('renders the about page at /about', () => {
    renderAppAt('/about');
    expect(screen.getByRole('heading', { name: /little lemon/i })).toBeInTheDocument();
  });

  it('renders the menu page at /menu', () => {
    renderAppAt('/menu');
    expect(screen.getByRole('heading', { name: /simple, honest, mediterranean/i })).toBeInTheDocument();
  });

  it('renders the booking page at /booking', () => {
    renderAppAt('/booking');
    expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument();
  });

  it('navigates from the home page to the reservation page', async () => {
    const user = userEvent.setup();
    renderAppAt('/');

    // The header has a "Reservation" nav link (the footer has one too).
    const primaryNav = screen.getByRole('navigation', { name: /primary/i });
    await user.click(within(primaryNav).getByRole('link', { name: /^reservation$/i }));

    expect(
      screen.getByRole('heading', { name: /reserve a table/i })
    ).toBeInTheDocument();
  });
});
