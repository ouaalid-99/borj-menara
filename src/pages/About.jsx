
import "./About.css";

function About() {
  const values = [
    {
      number: "01",
      title: "Qualité",
      description:
        "Accorder une attention particulière à la qualité des travaux et aux exigences de chaque projet."
    },
    {
      number: "02",
      title: "Expérience",
      description:
        "S'appuyer sur une solide expérience dans le secteur du bâtiment et des travaux publics."
    },
    {
      number: "03",
      title: "Engagement",
      description:
        "Accompagner chaque client avec sérieux, écoute et implication."
    },
    {
      number: "04",
      title: "Confiance",
      description:
        "Construire des relations professionnelles fondées sur la transparence et le respect des engagements."
    }
  ];

  return (
    <main className="about-page">

      {/* PAGE HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <span>À PROPOS DE NOUS</span>

          <h1>
            Construire avec
            <br />
            <em>vision et expertise.</em>
          </h1>

          <p>
            Découvrez BORJ MENARA, une entreprise
            engagée dans les domaines de la construction,
            du BTP et de la rénovation.
          </p>

          <div className="about-breadcrumb">
            Accueil <span>/</span> À propos
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="about-introduction" id="about-company">

        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
            alt="Architecture moderne"
          />

          <div className="experience-card">
            <strong>40+</strong>
            <span>Ans d'expérience du directeur dans le BTP</span>
          </div>
        </div>

        <div className="about-intro-content">
          <span className="section-eyebrow">
            QUI SOMMES-NOUS ?
          </span>

          <h2>
            Un savoir-faire au service
            de vos projets.
          </h2>

          <p>
            BORJ MENARA est une entreprise basée à
            Marrakech, intervenant dans le secteur
            du bâtiment et des travaux publics.
          </p>

          <p>
            Elle accompagne les projets de construction,
            de rénovation, de réhabilitation et
            d'aménagement, dans les secteurs public
            et privé.
          </p>

          <p>
            Son approche repose sur l'expérience,
            le sérieux et l'attention portée aux
            besoins de chaque client.
          </p>

          <a href="#about-values" className="about-discover">
            Découvrir nos valeurs <span>↗</span>
          </a>
        </div>

      </section>

      {/* EXPERIENCE */}
      <section className="about-experience">

        <div className="experience-content">
          <span className="section-eyebrow">
            NOTRE EXPÉRIENCE
          </span>

          <h2>
            L'expérience comme
            fondement de notre expertise.
          </h2>

          <p>
            Le directeur de BORJ MENARA possède
            plus de 40 ans d'expérience dans le
            secteur du bâtiment et des travaux publics.
          </p>

          <p>
            Cette expérience constitue un atout
            dans l'accompagnement et le suivi
            des différents projets de l'entreprise.
          </p>
        </div>

        <div className="experience-number">
          <strong>40+</strong>
          <span>ANNÉES D'EXPÉRIENCE</span>
          <div className="experience-line"></div>
          <p>Une expertise construite au fil des années.</p>
        </div>

      </section>

      {/* VALUES */}
      <section className="about-values" id="about-values">

        <div className="values-heading">
          <span className="section-eyebrow">
            CE QUI NOUS GUIDE
          </span>

          <h2>
            Nos valeurs,
            <br />
            notre engagement.
          </h2>

          <p>
            Des principes essentiels qui orientent
            notre manière d'aborder chaque projet.
          </p>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.number}>
              <span className="value-number">
                {value.number}
              </span>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

              <span className="value-arrow">↗</span>
            </article>
          ))}
        </div>

      </section>

      {/* PUBLIC AND PRIVATE PROJECTS */}
      <section className="about-sectors">

        <div className="sectors-image">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5"
            alt="Chantier de construction"
          />
        </div>

        <div className="sectors-content">
          <span className="section-eyebrow">
            NOS DOMAINES D'INTERVENTION
          </span>

          <h2>
            Des projets publics
            aux réalisations privées.
          </h2>

          <div className="sector-item">
            <span>01</span>
            <div>
              <h3>Projets publics</h3>
              <p>
                Une expérience dans la réalisation
                de projets relevant de la commande publique.
              </p>
            </div>
          </div>

          <div className="sector-item">
            <span>02</span>
            <div>
              <h3>Projets privés</h3>
              <p>
                Un accompagnement des particuliers
                et des entreprises dans leurs projets
                de construction et de rénovation.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">
        <span>VOTRE PROJET COMMENCE ICI</span>

        <h2>
          Construisons ensemble
          <br />
          votre prochain projet.
        </h2>

        <p>
          Vous avez un projet de construction,
          de rénovation ou d'aménagement ?
          Parlons-en.
        </p>

        <a href="#contact">
          Contactez-nous <span>↗</span>
        </a>
      </section>

    </main>
  );
}

export default About;
