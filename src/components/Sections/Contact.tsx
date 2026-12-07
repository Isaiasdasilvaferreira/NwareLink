import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  LoaderCircle,
  Mail,
} from "lucide-react";
import avatarAtelie from "../../assets/images/Pessoa 1.png";
import avatarCasa from "../../assets/images/Pessoa 2.png";
import avatarUrban from "../../assets/images/Pessoa 3.png";
import avatarDoce from "../../assets/images/Pessoa 4.png";
import avatarForma from "../../assets/images/Pessoa 5.png";
import "./Contact.css";

const whatsappNumber = "5511916394415";
const whatsappMessage = encodeURIComponent(
  "Olá! Gostaria de conversar sobre um projeto com a NwareLink."
);

const projects = [
  {
    id: "NW-31228",
    name: "Ateliê Aurora",
    request: "Site institucional e catálogo de produtos",
    avatar: avatarAtelie,
  },
  {
    id: "NW-31227",
    name: "Casa Nativa",
    request: "Loja virtual com pagamentos integrados",
    avatar: avatarCasa,
  },
  {
    id: "NW-31226",
    name: "Urban Fit",
    request: "Landing page para nova coleção",
    avatar: avatarUrban,
  },
  {
    id: "NW-31225",
    name: "Doce Encanto",
    request: "Sistema de pedidos personalizados",
    avatar: avatarDoce,
  },
  {
    id: "NW-31224",
    name: "Forma Studio",
    request: "Portfólio digital e formulário de orçamento",
    avatar: avatarForma,
  },
];

type ProjectStatus = "building" | "deployed";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.93-5.35 11.93-11.93a11.85 11.85 0 0 0-3.49-8.42ZM12.08 21.8a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.71.97.99-3.62-.24-.37a9.85 9.85 0 0 1-1.51-5.25c0-5.45 4.43-9.88 9.89-9.88a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.3 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.18-1.42-.08-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function ContactActivity() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const completionTimer = window.setTimeout(() => {
      setIsCompleted(true);
    }, 5000);

    const nextProjectTimer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
      setIsCompleted(false);
    }, 6500);

    return () => {
      window.clearTimeout(completionTimer);
      window.clearTimeout(nextProjectTimer);
    };
  }, [activeIndex]);

  const visibleProjects = Array.from({ length: 4 }, (_, position) => {
    const projectIndex =
      (activeIndex - position + projects.length) % projects.length;

    return {
      ...projects[projectIndex],
      position,
      status: (
        position === 0 && !isCompleted ? "building" : "deployed"
      ) as ProjectStatus,
      updated: position === 0 ? "Agora" : `Há ${position * 3} min`,
    };
  });

  return (
    <div className="contact-activity">
      <div className="contact-deployments">
        <div className="contact-deployments-list">
          {visibleProjects.map((project) => (
            <article
              className={`contact-deployment-row contact-deployment-row--${project.status}`}
              key={`${activeIndex}-${project.id}`}
              style={{
                animationDelay: `${project.position * 65}ms`,
              }}
            >
              <div className="contact-deployment-project">
                <div className="contact-deployment-avatar">
                  <span className="contact-deployment-avatar-fallback">
                    {project.name.charAt(0)}
                  </span>

                  <img
                    src={project.avatar}
                    alt={`Cliente ${project.name}`}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div className="contact-deployment-copy">
                  <div className="contact-deployment-name">
                    <strong>{project.name}</strong>
                    <span>{project.id}</span>
                  </div>

                  <span className="contact-deployment-request">
                    {project.request}
                  </span>
                </div>
              </div>

              <div className="contact-deployment-updated">
                <span>{project.updated}</span>
              </div>

              <div
                className={`contact-deployment-status contact-deployment-status--${project.status}`}
              >
                <span className="contact-deployment-status-label">
                  {project.status === "building"
                    ? "Produzindo"
                    : "Concluído"}
                </span>

                <span className="contact-deployment-status-icon">
                  {project.status === "building" ? (
                    <LoaderCircle size={16} strokeWidth={2} />
                  ) : (
                    <Check size={14} strokeWidth={2.8} />
                  )}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <section className="contact-section section" id="contato">
      <div className="container contact-panel reveal">
        <div className="contact-grid-mark" aria-hidden="true" />

        <div className="contact-content">
          <h2>
            Tem um <span>desafio?</span>
            <br />
            Vamos pensar <span>juntos.</span>
          </h2>

          <p>
            Conte o que você precisa{" "}
            <span>construir, melhorar ou conectar.</span>{" "}
            A conversa começa entendendo o seu cenário.
          </p>

          <div className="contact-heading-divider" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="contact-actions">
            <a
              className="button contact-button contact-button--whatsapp"
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Fale pelo WhatsApp
              <ArrowUpRight size={16} />
            </a>

            <a
              className="button contact-button contact-button--email"
              href="mailto:nwarelink.ofc@gmail.com?subject=Vamos%20conversar%20-%20NwareLink"
            >
              <Mail size={17} />
              Envie um e-mail
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <ContactActivity />
      </div>
    </section>
  );
}

export default Contact;