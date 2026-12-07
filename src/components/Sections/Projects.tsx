import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Projects.css";

const liveDemos = [
  {
    name: "Glam Planejados",
    url: "https://glamplanejados.com.br",
    displayUrl: "glamplanejados.com.br",
  },
  {
    name: "Prisma",
    url: "https://prisma-frontend-eight.vercel.app",
    displayUrl: "prisma-frontend-eight.vercel.app",
  },
  {
    name: "Metric",
    url: "https://metric-gules.vercel.app",
    displayUrl: "metric-gules.vercel.app",
  },
  {
    name: "Vyral",
    url: "https://vyral-opal.vercel.app",
    displayUrl: "vyral-opal.vercel.app",
  },
];

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionKey, setTransitionKey] = useState(0);

  const activeDemo = liveDemos[activeIndex];

  const changeProject = (index: number) => {
    setActiveIndex(index);
    setTransitionKey((current) => current + 1);
  };

  const previousProject = () => {
    changeProject(
      activeIndex === 0 ? liveDemos.length - 1 : activeIndex - 1
    );
  };

  const nextProject = () => {
    changeProject(
      activeIndex === liveDemos.length - 1 ? 0 : activeIndex + 1
    );
  };

  return (
    <section className="section projects-section" id="projetos">
      <div className="container">
        <div className="projects-content-card reveal">
          <span
            className="projects-grid-detail projects-grid-detail-bl"
            aria-hidden="true"
          />
          <span
            className="projects-grid-detail projects-grid-detail-br"
            aria-hidden="true"
          />

          <div className="projects-card-decoration projects-card-decoration-left">
            <span />
            <span />
            <span />
          </div>

          <div className="projects-card-decoration projects-card-decoration-right">
            <span />
            <span />
            <span />
          </div>

          <div className="projects-intro">
            <h2 className="projects-title">
              Ideias que <span>ganham</span>
              <br />
              forma, função e <span>futuro.</span>
            </h2>

            <p className="projects-description">
              Conheça alguns dos <span>projetos</span> que transformam{" "}
              <span>ideias</span> em <span>experiências digitais.</span>
            </p>

            <div className="projects-intro-divider">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="project-carousel">
            <div className="project-carousel-header">
              <div className="project-carousel-heading">
                <span className="project-carousel-label">
                  PROJETO EM DESTAQUE
                </span>
                <h3>{activeDemo.name}</h3>
              </div>

              <div className="project-carousel-counter">
                <span>{String(activeIndex + 1).padStart(2, "0")}</span>
                <span className="project-counter-divider">/</span>
                <span>{String(liveDemos.length).padStart(2, "0")}</span>
              </div>
            </div>

            <div className="project-demo-browser">
              <div className="project-demo-browser-top">
                <div className="project-demo-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="project-demo-address">
                  <span>{activeDemo.displayUrl}</span>
                </div>
              </div>

              <div
                className="project-demo-viewport"
                key={transitionKey}
              >
                <iframe
                  src={activeDemo.url}
                  title={`Demonstração de ${activeDemo.name}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="project-carousel-arrows">
                <button
                  type="button"
                  className="project-carousel-arrow"
                  onClick={previousProject}
                  aria-label="Ver projeto anterior"
                >
                  <ChevronLeft size={21} strokeWidth={1.8} />
                </button>

                <button
                  type="button"
                  className="project-carousel-arrow"
                  onClick={nextProject}
                  aria-label="Ver próximo projeto"
                >
                  <ChevronRight size={21} strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <div className="project-carousel-controls">
              <div className="project-carousel-indicators">
                {liveDemos.map((demo, index) => (
                  <button
                    key={demo.name}
                    type="button"
                    className={`project-carousel-indicator ${
                      activeIndex === index ? "active" : ""
                    }`}
                    onClick={() => changeProject(index)}
                    aria-label={`Exibir projeto ${demo.name}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;