function Services() {
  const services = [
    "Construction des bâtiments",
    "Travaux publics",
    "Réhabilitation et rénovation",
    "Aménagement",
    "Travaux de finition",
    "Consultation"
  ];

  return (
    <section id="services">
      <h1>Nos services</h1>

      <div>
        {services.map((service, index) => (
          <article key={index}>
            <h3>{service}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;