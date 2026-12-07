import React, { useState } from 'react';
import content from './content.json';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'About', href: '#about' },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand-link" href="#home" aria-label="Meera Works home" onClick={closeMenu}>
          <img src="/assets/logo.svg" alt="Meera Works" className="brand-logo" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /> <span /> <span />
        </button>
        <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1 id="hero-title">{content.headline}</h1>
          <p className="hero-description">{content.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#features">{content.cta}</a>
            <a className="button button-text" href="#about">{content.secondary}</a>
          </div>
        </div>
        <div className="hero-art-wrap">
          <img className="hero-art" src="/assets/workspace.svg" alt="Illustration of a shared team workspace with a weekly workflow, task checklist and progress chart" />
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features-section" id="features" aria-labelledby="features-title">
      <div className="container">
        <h2 id="features-title">{content.featureHeading}</h2>
        <div className="feature-grid">
          {content.features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <p className="feature-number">{feature.number}</p>
              <h3>{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="container footer-inner">
        <p>{content.footer}</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
      </main>
      <Footer />
    </>
  );
}
