import "./Services.css";

const services = [
  { number: "01", title: "Construction", text: "Réalisation de bâtiments et travaux de construction adaptés à la nature et aux contraintes de chaque opération.", detail: "Bâtiments · Gros œuvre" },
  { number: "02", title: "Rénovation & réhabilitation", text: "Remise en état, rénovation et réhabilitation de bâtiments, avec une attention portée à l'existant.", detail: "Rénovation · Réhabilitation" },
  { number: "03", title: "Travaux publics", text: "Interventions et travaux d'aménagement liés aux infrastructures et aux espaces extérieurs.", detail: "Aménagement · Infrastructures" },
  { number: "04", title: "Aménagement & finition", text: "Travaux d'aménagement et de finition pour livrer des espaces cohérents, fonctionnels et soignés.", detail: "Finition · Aménagement" },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <div>
          <span className="section-eyebrow">NOS DOMAINES D'INTERVENTION</span>
          <h2>Des compétences pour<br />faire avancer vos projets.</h2>
        </div>
        <p>Nous intervenons sur différents types de travaux, en tenant compte du contexte, du cahier des charges et des attentes du maître d'ouvrage.</p>
      </div>
      <div className="services-list">
        {services.map((service) => (
          <article className="service-item" key={service.number}>
            <span className="service-number">{service.number}</span>
            <div className="service-main"><h3>{service.title}</h3><p>{service.text}</p></div>
            <span className="service-detail">{service.detail}</span>
            <a href="#contact" aria-label={`Demander des informations sur ${service.title}`} className="service-arrow">↗</a>
          </article>
        ))}
      </div>
      <div className="services-bottom"><span>Un besoin particulier ?</span><a href="#contact">Échangeons sur votre projet <span>→</span></a></div>
    </section>
  );
}

export default Services;
