import { useState } from "react";
import "./Projects.css";

const filters = ["Tous", "Construction", "Rénovation", "Aménagement", "Travaux publics"];
const projects = [
  { id: 1, title: "Architecture résidentielle", category: "Construction", location: "Référence illustrative", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85", alt: "Maison contemporaine et façade architecturale" },
  { id: 2, title: "Rénovation d'intérieur", category: "Rénovation", location: "Référence illustrative", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85", alt: "Intérieur rénové aux finitions sobres" },
  { id: 3, title: "Aménagement d'espace", category: "Aménagement", location: "Référence illustrative", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85", alt: "Espace extérieur aménagé" },
  { id: 4, title: "Bâtiment et structure", category: "Construction", location: "Référence illustrative", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85", alt: "Façade d'un bâtiment moderne" },
  { id: 5, title: "Travaux de finition", category: "Rénovation", location: "Référence illustrative", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85", alt: "Séjour avec finitions contemporaines" },
  { id: 6, title: "Travaux d'infrastructure", category: "Travaux publics", location: "Référence illustrative", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=85", alt: "Chantier de construction et travaux publics" },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const visibleProjects = activeFilter === "Tous" ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-heading">
        <div><span className="section-eyebrow">APERÇU DES DOMAINES</span><h2>Nos réalisations<br />et nos références.</h2></div>
        <p>Quelques visuels pour illustrer les types de travaux auxquels nous pouvons contribuer. Ils ne constituent pas des photos de chantiers réalisés par BORJ MENARA.</p>
      </div>
      <div className="projects-filters" aria-label="Filtrer les projets">
        {filters.map((filter) => <button type="button" key={filter} aria-pressed={activeFilter === filter} className={activeFilter === filter ? "filter-btn active" : "filter-btn"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
      </div>
      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-image"><img src={project.image} alt={project.alt} loading="lazy" /><span className="project-category">{project.category}</span></div>
            <div className="project-info"><div><h3>{project.title}</h3><p>{project.location}</p></div><span className="project-arrow" aria-hidden="true">↗</span></div>
          </article>
        ))}
      </div>
      <p className="projects-note">La galerie sera enrichie avec les photographies des chantiers et réalisations validées par l'entreprise.</p>
      <div className="projects-cta"><div><span className="section-eyebrow">UN PROJET À ÉTUDIER ?</span><h3>Parlons de vos besoins.</h3><p>Décrivez-nous votre projet et les travaux envisagés.</p></div><a href="#contact">Demander un devis <span>↗</span></a></div>
    </section>
  );
}

export default Projects;
