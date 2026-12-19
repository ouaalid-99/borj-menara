import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a href="#accueil" className="footer-brand">BORJ <span>MENARA</span></a>
          <p>Construction, rénovation et aménagement à Marrakech et selon les besoins de vos projets.</p>
        </div>
        <div className="footer-column"><h3>Navigation</h3><a href="#about-company">À propos</a><a href="#services">Nos services</a><a href="#projects">Réalisations</a></div>
        <div className="footer-column"><h3>Contact</h3><a href="tel:+212661078732">+212 661 078 732</a><span>Marrakech, Maroc</span><a href="#contact">Demander un devis</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} BORJ MENARA. Tous droits réservés.</span><a href="#accueil">Retour en haut ↑</a></div>
    </footer>
  );
}

export default Footer;
