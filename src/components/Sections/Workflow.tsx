import {
  Compass,
  DraftingCompass,
  Code2,
  Network,
} from "lucide-react";
import "./Workflow.css";

const steps = [
  {
    icon: Compass,
    title: "Diagnóstico",
    text: "Entendemos os objetivos, os desafios e as necessidades do negócio para identificar oportunidades e definir a melhor solução.",
  },
  {
    icon: DraftingCompass,
    title: "Planejamento",
    text: "Estruturamos a arquitetura, a experiência e as tecnologias necessárias para transformar a ideia em uma solução viável.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento",
    text: "Criamos sites, plataformas e softwares personalizados, priorizando desempenho, qualidade, segurança e experiência.",
  },
  {
    icon: Network,
    title: "Integração & Automação",
    text: "Conectamos sistemas, APIs e ferramentas, automatizando processos para tornar as operações mais inteligentes e eficientes.",
  },
];

function Workflow() {
  return (
    <section className="workflow-section section" id="processo">
      <div className="container">
        <div className="workflow-heading reveal">
          <h2>
            Da ideia à <span>realização.</span>
            <br />
            Tecnologia com <span>propósito.</span>
          </h2>

          <p>
            Da <span>estratégia</span> à <span>implementação</span>,
            transformamos necessidades em <span>soluções digitais</span> por
            meio de engenharia, tecnologia e <span>processos inteligentes.</span>
          </p>

          <div className="workflow-heading-divider">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="workflow-grid">
          <span
            className="workflow-grid-detail workflow-grid-detail-tl"
            aria-hidden="true"
          />
          <span
            className="workflow-grid-detail workflow-grid-detail-tr"
            aria-hidden="true"
          />
          <span
            className="workflow-grid-detail workflow-grid-detail-bl"
            aria-hidden="true"
          />
          <span
            className="workflow-grid-detail workflow-grid-detail-br"
            aria-hidden="true"
          />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="workflow-card" key={step.title}>
                <span
                  className="workflow-corner workflow-corner-tl"
                  aria-hidden="true"
                />
                <span
                  className="workflow-corner workflow-corner-tr"
                  aria-hidden="true"
                />

                <div className="workflow-icon-wrapper">
                  <div
                    className="workflow-icon-halo"
                    aria-hidden="true"
                  />

                  <Icon
                    className="workflow-icon-svg"
                    size={34}
                    strokeWidth={1.5}
                  />
                </div>

                <span
                  className="workflow-divider"
                  aria-hidden="true"
                />

                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Workflow;