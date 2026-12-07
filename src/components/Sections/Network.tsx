import "./Network.css";
import Prisma from "../../assets/images/Prisma.png";
import GlamPlanejados from "../../assets/images/Glam Planejados.png";
import CriMson from "../../assets/images/CriMson.png";
import Vyral from "../../assets/images/Vyral.png";
import Metric from "../../assets/images/Metric.png";
import TabEngine from "../../assets/images/TabEngine.png";

const partnerLogos = [
  {
    name: "Prisma",
    src: Prisma,
  },
  {
    name: "Glam Planejados",
    src: GlamPlanejados,
  },
  {
    name: "CriMson",
    src: CriMson,
  },
  {
    name: "Vyral",
    src: Vyral,
  },
  {
    name: "Metric",
    src: Metric,
  },
  {
    name: "TabEngine",
    src: TabEngine,
  },
];

function Network() {
  return (
    <section className="network-section section" id="clientes">
      <div className="network-container">
        <div className="network-partners-heading reveal">
          <h2>
            Empresas e equipes que <span>confiaram</span>
            <br />
            no nosso <span>trabalho.</span>
          </h2>

          <p>
            Relações construídas com confiança, colaboração e{" "}
            <span>resultados reais.</span>
          </p>

          <div className="network-heading-divider">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="network-logo-frame reveal">
          <span
            className="network-grid-detail network-grid-detail-tl"
            aria-hidden="true"
          />
          <span
            className="network-grid-detail network-grid-detail-tr"
            aria-hidden="true"
          />
          <span
            className="network-grid-detail network-grid-detail-bl"
            aria-hidden="true"
          />
          <span
            className="network-grid-detail network-grid-detail-br"
            aria-hidden="true"
          />

          <div
            className="network-logos"
            aria-label="Logos de empresas e equipes parceiras"
          >
            <div className="network-logo-track">
              {[0, 1].map((groupIndex) => (
                <div
                  className="network-logo-group"
                  key={groupIndex}
                  aria-hidden={groupIndex === 1}
                >
                  {partnerLogos.map((logo) => (
                    <div
                      className="network-logo-item"
                      key={`${groupIndex}-${logo.name}`}
                    >
                      <img
                        src={logo.src}
                        alt={groupIndex === 0 ? `Logo ${logo.name}` : ""}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                        onError={(event) => {
                          event.currentTarget.hidden = true;
                          event.currentTarget.nextElementSibling?.removeAttribute(
                            "hidden"
                          );
                        }}
                      />

                      <span className="network-logo-fallback" hidden>
                        {logo.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Network;