
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="logo">
        BORJ <span>MENARA</span>
      </a>

      <nav>
        <a href="/">Accueil</a>
        <a href="#about-company">À propos</a>
        <a href="#services">Services</a>
        <a href="#projects">Réalisations</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="nav-button">
        Demander un devis
      </a>
    </header>
  );
}

export default Navbar;
