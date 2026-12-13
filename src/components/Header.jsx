import { useEffect, useState } from 'react';

const navigation = [
  ['Watch', '#video'],
  ['Products', '#products'],
  ['A day with us', '#day'],
  ['Plans', '#plans'],
  ['FAQ', '#faq'],
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 30);
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('scroll', updateHeader);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <header className={`top${scrolled ? ' sc' : ''}`} id="top">
      <div className="wrap nv">
        <a className="brand" href="#main" aria-label="OWLytical home">
          <img
            src="/assets/img/owlytical-logo.png"
            alt=""
            width="240"
            height="240"
          />
          <span>
            OWL<b>ytical</b>
          </span>
        </a>
        <nav
          className={`links${menuOpen ? ' open' : ''}`}
          id="links"
          aria-label="Main"
          onClick={() => setMenuOpen(false)}
        >
          {navigation.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nvr">
          <a
            className="ig"
            href="https://www.instagram.com/owlytical.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="OWLytical on Instagram (opens in a new tab)"
          >
            <InstagramIcon />
          </a>
          <a className="btn" href="#contact">
            Book a free demo
          </a>
          <button
            className="burger"
            id="burger"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
