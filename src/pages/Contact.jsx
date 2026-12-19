import { useState } from "react";
import "./Contact.css";

const initialForm = { name: "", phone: "", email: "", project: "", city: "", message: "" };

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const whatsappNumber = "212661078732";

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const message = [
      "Bonjour BORJ MENARA, je souhaite demander un devis.",
      "", `Nom : ${formData.name}`, `Téléphone : ${formData.phone}`,
      `E-mail : ${formData.email || "Non renseigné"}`, `Type de projet : ${formData.project}`,
      `Ville : ${formData.city}`, "", "Description du projet :", formData.message,
    ].join("\n");
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-heading"><span className="section-eyebrow">CONTACT & DEMANDE DE DEVIS</span><h2>Parlons de votre projet.</h2><p>Un projet de construction, de rénovation ou d'aménagement ? Présentez-nous votre besoin afin que nous puissions prendre contact avec vous.</p></div>
      <div className="contact-layout">
        <aside className="contact-info">
          <span className="contact-overline">BORJ MENARA · MARRAKECH</span>
          <h3>Un premier échange pour mieux comprendre vos travaux.</h3>
          <p>Pour une demande d'information ou une étude de projet, contactez directement l'entreprise.</p>
          <div className="contact-detail"><span className="contact-icon">01</span><div><small>TÉLÉPHONE / WHATSAPP</small><a href="tel:+212661078732">+212 661 078 732</a></div></div>
          <div className="contact-detail"><span className="contact-icon">02</span><div><small>LOCALISATION</small><p>Marrakech, Maroc</p><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Marrakech%2C+Maroc" target="_blank" rel="noopener noreferrer">Voir sur Google Maps ↗</a></div></div>
          <div className="contact-aside-note">Les demandes envoyées depuis ce formulaire sont préparées dans WhatsApp. Aucun compte client ni espace de stockage n'est nécessaire.</div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading"><h3>Demander un devis</h3><p>Les champs marqués d'un * sont obligatoires.</p></div>
          <div className="form-row">
            <div className="form-field"><label htmlFor="contact-name">Nom et prénom *</label><input id="contact-name" type="text" name="name" placeholder="Votre nom" value={formData.name} onChange={handleChange} maxLength={80} autoComplete="name" required /></div>
            <div className="form-field"><label htmlFor="contact-phone">Téléphone *</label><input id="contact-phone" type="tel" name="phone" placeholder="06 00 00 00 00" value={formData.phone} onChange={handleChange} maxLength={20} autoComplete="tel" required /></div>
          </div>
          <div className="form-field"><label htmlFor="contact-email">Adresse e-mail</label><input id="contact-email" type="email" name="email" placeholder="exemple@email.com" value={formData.email} onChange={handleChange} maxLength={254} autoComplete="email" /></div>
          <div className="form-row">
            <div className="form-field"><label htmlFor="contact-project">Type de projet *</label><select id="contact-project" name="project" value={formData.project} onChange={handleChange} required><option value="">Sélectionnez une catégorie</option><option value="Construction">Construction</option><option value="Rénovation / Réhabilitation">Rénovation / Réhabilitation</option><option value="Aménagement">Aménagement</option><option value="Travaux publics">Travaux publics</option><option value="Travaux de finition">Travaux de finition</option><option value="Autre">Autre</option></select></div>
            <div className="form-field"><label htmlFor="contact-city">Ville du projet *</label><input id="contact-city" type="text" name="city" placeholder="Ex. : Marrakech" value={formData.city} onChange={handleChange} maxLength={80} required /></div>
          </div>
          <div className="form-field"><label htmlFor="contact-message">Description du projet *</label><textarea id="contact-message" name="message" placeholder="Décrivez brièvement les travaux souhaités, la superficie ou vos besoins..." rows="5" value={formData.message} onChange={handleChange} maxLength={1500} required /></div>
          <button type="submit" className="contact-submit">Envoyer la demande sur WhatsApp <span>↗</span></button>
          <p className="form-privacy">En envoyant, WhatsApp s'ouvrira avec votre message prérempli. Vous pourrez le vérifier avant de l'envoyer.</p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
