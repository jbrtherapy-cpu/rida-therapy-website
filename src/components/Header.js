import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  // Determine if we are on the homepage to handle anchor links
  const isHomePage = location.pathname === '/';

  return (
    <header className="app-header">
      <div className="container header-content">
        <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">✧</span>
          <span>Rida Therapy</span>
        </Link>

        <button className="hamburger" onClick={toggleMenu} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen} aria-controls="site-navigation">
          <span aria-hidden="true" className="menu-icon"><i /><i /><i /></span>
        </button>

        <nav id="site-navigation" className={isMenuOpen ? "nav-links open" : "nav-links"}>
          {isHomePage ? <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a> : <Link to="/#services" onClick={() => setIsMenuOpen(false)}>Services</Link>}
          <a href="/30-minute-counselling" onClick={() => setIsMenuOpen(false)}>30-minute counselling</a>
          {isHomePage ? <a href="#about" onClick={() => setIsMenuOpen(false)}>About Me</a> : <Link to="/#about" onClick={() => setIsMenuOpen(false)}>About Me</Link>}
          <Link to="/advice-hub" onClick={() => setIsMenuOpen(false)}>Advice Hub</Link>
          {isHomePage ? <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a> : <Link to="/#contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>}
        </nav>
      </div>
    </header>
  );
}

export default Header;
