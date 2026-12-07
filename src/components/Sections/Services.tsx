import { Canvas } from "@react-three/fiber";
import { Monitor, Server, Smartphone, Layers } from "lucide-react";
import Globe from "../Globe/GlobeScene";
import "./Services.css";

const services = [
  {
    icon: Monitor,
    title: "Landing Pages & Web",
    text: "Sites institucionais, portfólios e landing pages de alta conversão. Design moderno, animações fluidas e otimização para motores de busca (SEO).",
  },
  {
    icon: Server,
    title: "Sistemas & Backend",
    text: "Painéis administrativos, ERPs e APIs robustas. Arquitetura escalável, banco de dados seguro e integrações com serviços de terceiros.",
  },
  {
    icon: Smartphone,
    title: "Aplicativos Mobile",
    text: "Aplicativos nativos e híbridos para iOS e Android. Interfaces intuitivas, notificações em tempo real e sincronização perfeita com a nuvem.",
  },
  {
    icon: Layers,
    title: "Softwares Desktop",
    text: "Aplicações corporativas para Windows e macOS. Alto desempenho, operação offline e segurança avançada para fluxos de trabalho pesados.",
  },
];

export default function Services() {
  return (
    <section className="section services-section" id="solucoes">
      <div className="services-container">
        <div className="services-header">
          <h2>
            Tecnologia que <span>transforma</span>
            <br />
            ideias em <span>soluções.</span>
          </h2>

          <p>
            Desenvolvemos <span>software de ponta a ponta</span> para transformar
            as ideias do seu negócio em <span>produtos digitais</span> de{" "}
            <span>alta performance.</span>
          </p>

          <div className="services-header-divider">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div
          className="services-globe-wrapper"
          style={{
            position: "relative",
            width: "100%",
            height: "450px",
          }}
        >
          <Canvas
            camera={{ position: [0, 0, 6], fov: 45 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
            style={{
              width: "600px",
              height: "500px",
              display: "block",
              background: "transparent",
            }}
          >
            <Globe />
          </Canvas>
        </div>

        <div className="services-grid">
          <span className="grid-detail grid-detail-tl" aria-hidden="true" />
          <span className="grid-detail grid-detail-tr" aria-hidden="true" />
          <span className="grid-detail grid-detail-bl" aria-hidden="true" />
          <span className="grid-detail grid-detail-br" aria-hidden="true" />

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>
                <span className="service-corner service-corner-tl" aria-hidden="true" />
                <span className="service-corner service-corner-tr" aria-hidden="true" />

                <div className="service-icon-wrapper">
                  <div className="service-icon-halo" aria-hidden="true" />
                  <Icon
                    className="service-icon-svg"
                    size={34}
                    strokeWidth={1.5}
                  />
                </div>

                <span className="service-divider" aria-hidden="true" />

                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}