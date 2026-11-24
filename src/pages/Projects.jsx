
import { useState } from "react";
import "./Projects.css";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filters = [
    "Tous",
    "Construction",
    "Rénovation",
    "Aménagement",
    "Travaux publics",
  ];

  const projects = [
    {
      id: 1,
      title: "Villa contemporaine",
      category: "Construction",
      location: "Marrakech",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    },
    {
      id: 2,
      title: "Rénovation intérieure",
      category: "Rénovation",
      location: "Marrakech",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    },
    {
      id: 3,
      title: "Aménagement moderne",
      category: "Aménagement",
      location: "Marrakech",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    },
    {
      id: 4,
      title: "Projet de bâtiment",
      category: "Construction",
      location: "Marrakech",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900",
    },
    {
      id: 5,
      title: "Travaux de finition",
      category: "Rénovation",
      location: "Marrakech",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    },
    {
      id: 6,
      title: "Infrastructure et travaux",
      category: "Travaux publics",
      location: "Marrakech",
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=900",
    },
  ];

  const filteredProjects =
    activeFilter === "Tous"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <span className="projects-label">NOTRE SAVOIR-FAIRE</span>

        <h1>Nos réalisations</h1>

        <p>
          Découvrez notre univers à travers différents types
          de projets de construction, de rénovation et
          d'aménagement.
        </p>
      </div>

      <div className="projects-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={
              activeFilter === filter ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <div className="project-info">
              <div>
                <h2>{project.title}</h2>
                <p>{project.location}, Maroc</p>
              </div>

              <span className="project-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>

      <div className="projects-note">
        <p>
          Les images présentées sont des exemples visuels temporaires.
          Elles seront remplacées par les réalisations réelles de
          BORJ MENARA après validation.
        </p>
      </div>

      <div className="projects-cta">
        <h2>Vous avez un projet en tête ?</h2>
        <p>Parlons ensemble de vos besoins et de vos objectifs.</p>

        <a href="#contact">Discuter de votre projet</a>
      </div>
    </section>
  );
}

export default Projects;
