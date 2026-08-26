import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { LemonMark } from './art/Art.jsx';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Our Story', to: '/about' },
  { label: 'Reservation', to: '/booking' },
];

/** Routes whose hero is dark — the header stays transparent over them. */
const DARK_HERO_ROUTES = new Set(['/', '/about', '/menu']);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Transparent + light only at the very top over a dark hero.
  const transparent = !scrolled && DARK_HERO_ROUTES.has(pathname);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${transparent ? ' is-transparent' : ' is-solid'}${menuOpen ? ' is-menu-open' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Little Lemon — back to home">
          <LemonMark size={30} className="brand__mark" />
          <span className="brand__text">
            Little <em>Lemon</em>
          </span>
        </Link>

        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} id="site-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-cta">
          <Link to="/booking" className="btn nav-cta" onClick={closeMenu}>
            Reserve a Table
          </Link>
          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' is-active' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
          </button>
        </div>
      </div>
    </header>
  );
}
