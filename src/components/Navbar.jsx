import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

const NAV_ITEMS = [
  { num: '01', label: 'About', href: '#about' },
  { num: '02', label: 'Skills', href: '#skills' },
  { num: '03', label: 'S&AI PRs', href: '#contributions' },
  { num: '04', label: 'Projects', href: '#projects' },
  { num: '05', label: 'Education', href: '#education' },
  { num: '06', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav" aria-label="Primary navigation">
      <div className="container nav__inner">
        <a href="#top" className="nav__brand">
          <span className="nav__brand-dot" aria-hidden="true" />
          <span>{profile.displayName}</span>
        </a>

        <ul className="nav__links">
          {NAV_ITEMS.map((item) => (
            <li key={item.num}>
              <a href={item.href} className="nav__link">
                <sup>{item.num}</sup>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="nav__menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="nav__mobile">
          <ul className="nav__mobile-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.num}>
                <a
                  href={item.href}
                  className="nav__mobile-link"
                  onClick={() => setOpen(false)}
                >
                  <span>{item.num}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
