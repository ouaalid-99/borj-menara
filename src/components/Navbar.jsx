import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar">
        <a href="#accueil" className="brand" onClick={closeMenu} aria-label="BORJ MENARA - Accueil">
          <span className="brand-mark">BM</span>
          <span className="brand-name">BORJ <b>MENARA</b><small>CONSTRUCTION · RÉNOVATION · AMÉNAGEMENT</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navigation principale">
          <a href="#accueil" onClick={closeMenu}>Accueil</a>
          <a href="#about-company" onClick={closeMenu}>À propos</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#projects" onClick={closeMenu}>Réalisations</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a href="#contact" className="nav-cta">Demander un devis <span>↗</span></a>
      </div>
    </header>
  );
}

export default Navbar;
