import { Link } from 'react-router-dom';
import { LemonMark, ArrowIcon } from './art/Art.jsx';
import './Footer.css';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservation', to: '/booking' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-cta">
        <p>
          A table always waiting, a lemon always fresh.
        </p>
        <Link to="/booking" className="btn btn--coral">
          Reserve a Table <ArrowIcon />
        </Link>
      </div>

      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand__logo">
            <LemonMark size={40} />
            <span>Little Lemon</span>
          </div>
          <p>
            A family-owned Mediterranean kitchen in the heart of Chicago.
            Seasonal ingredients, recipes passed down for generations, and a
            table always waiting for you.
          </p>
        </div>

        <nav className="footer-col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            {FOOTER_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h3>Contact</h3>
          <ul>
            <li>12 Lemon Street, Chicago, IL 60611</li>
            <li>
              <a href="tel:+13125550142">(312) 555-0142</a>
            </li>
            <li>
              <a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Hours</h3>
          <ul>
            <li>Mon – Thu · 11:00 – 22:00</li>
            <li>Fri – Sat · 11:00 – 23:00</li>
            <li>Sun · 10:00 – 21:00</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
          <p className="footer-bottom__made">
            Made with <span aria-hidden="true">♥</span> in Chicago
          </p>
        </div>
      </div>
    </footer>
  );
}