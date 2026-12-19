import "./Home.css";

function Home() {
  return (
    <>
      <section className="hero" id="accueil" aria-labelledby="hero-title">
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-kicker">ENTREPRISE DE BÂTIMENT · MARRAKECH</span>
          <h1 id="hero-title">Bâtir avec sérieux.<br /><em>Construire durablement.</em></h1>
          <p className="hero-description">
            BORJ MENARA accompagne les projets de construction, de rénovation
            et d'aménagement avec une approche fondée sur l'expérience et le suivi du chantier.
          </p>
          <div className="hero-actions">
            <a href="#services" className="hero-button">Découvrir nos services <span aria-hidden="true">↗</span></a>
            <a href="#contact" className="hero-link">Parler de votre projet <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-location"><span /> Marrakech · Maroc</div>
        </div>
        <div className="hero-side-note">CONSTRUCTION · RÉNOVATION · AMÉNAGEMENT</div>
      </section>

      <section className="intro-strip" aria-label="Présentation de l'entreprise">
        <div className="intro-strip-inner">
          <div><strong>40+</strong><span>ans d'expérience du directeur</span></div>
          <div><strong>Public & privé</strong><span>des projets aux besoins variés</span></div>
          <div><strong>Marrakech</strong><span>une entreprise ancrée localement</span></div>
        </div>
      </section>

      <section className="home-intro">
        <div className="home-intro-label"><span className="section-eyebrow">BORJ MENARA</span><span className="intro-rule" /></div>
        <div className="home-intro-copy">
          <h2>Une entreprise de terrain, attentive à chaque étape du projet.</h2>
          <p>
            De la préparation des travaux à leur réalisation, nous accordons
            une attention particulière à la compréhension du besoin, à la qualité
            d'exécution et au suivi des interventions.
          </p>
          <a href="#about-company" className="text-link">En savoir plus sur l'entreprise <span>↗</span></a>
        </div>
      </section>
    </>
  );
}

export default Home;
