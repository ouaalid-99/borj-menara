
import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    project: "",
    city: "",
    message: "",
  });

  const whatsappNumber = "212661078732";

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const message = `
Bonjour BORJ MENARA, je souhaite discuter d'un projet.

Nom : ${formData.name}
Téléphone : ${formData.phone}
Email : ${formData.email}
Type de projet : ${formData.project}
Ville : ${formData.city}

Description :
${formData.message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-header">
        <span>CONTACTEZ-NOUS</span>
        <h1>Parlons de votre projet</h1>
        <p>
          Vous avez un projet de construction, de rénovation
          ou d'aménagement ? Notre équipe est à votre écoute.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Construisons votre projet ensemble.</h2>

          <p>
            Contactez BORJ MENARA pour discuter de vos besoins
            et découvrir comment nous pouvons vous accompagner.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
          >
            Discuter sur WhatsApp
          </a>

          <div className="contact-detail">
            <strong>Téléphone / WhatsApp</strong>
            <p>+212 661 078 732</p>
          </div>

          <div className="contact-detail">
            <strong>Localisation</strong>
            <p>Marrakech, Maroc</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Demander un devis</h2>
          <p>Présentez-nous votre projet en quelques lignes.</p>

          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Nom et prénom"
              value={formData.name}
              onChange={handleChange}
              maxLength={80}
              autoComplete="name"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Numéro de téléphone"
              value={formData.phone}
              onChange={handleChange}
              pattern="(\+212|0)[67][0-9]{8}"
              maxLength={13}
              title="Exemple : 0661078732 ou +212661078732"
              autoComplete="tel"
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Adresse e-mail"
            value={formData.email}
            onChange={handleChange}
            maxLength={254}
            autoComplete="email"
          />

          <div className="form-row">
            <select
              name="project"
              value={formData.project}
              onChange={handleChange}
              required
            >
              <option value="">Type de projet</option>
              <option value="Construction">Construction</option>
              <option value="Rénovation">Rénovation</option>
              <option value="Aménagement">Aménagement</option>
              <option value="Travaux de finition">Travaux de finition</option>
              <option value="Travaux publics">Travaux publics</option>
              <option value="Autre">Autre</option>
            </select>

            <input
              type="text"
              name="city"
              placeholder="Ville du projet"
              value={formData.city}
              onChange={handleChange}
              maxLength={80}
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Décrivez votre projet..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            maxLength={1500}
            required
          />

          <button type="submit">
            Envoyer ma demande
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
