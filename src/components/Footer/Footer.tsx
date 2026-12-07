import { ArrowUpRight } from "lucide-react";
import { Brand } from "../Navbar/Navbar";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Brand footer />
            <p>
              Engenharia digital para ideias que querem ir mais longe.
            </p>
          </div>

          <div className="footer-navigation">
            <span className="footer-section-label">NAVEGAÇÃO</span>
            <div className="footer-links-grid">
              <a href="#solucoes">O que fazemos</a>
              <a href="#processo">Nosso processo</a>
              <a href="#projetos">Projetos</a>
              <a href="#clientes">Relacionamentos</a>
              <a href="#contato">
                Contato <ArrowUpRight size={12} />
              </a>
              <a href="#inicio">Voltar ao topo</a>
            </div>
          </div>

          <div className="footer-cta-column">
            <span className="footer-section-label">VAMOS CONSTRUIR?</span>
            <p>Tem uma ideia ou projeto em mente? Vamos conversar.</p>
            <a href="#contato">
              Fale com a gente
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} NWARELINK. TODOS OS DIREITOS
            RESERVADOS.
          </span>

          <div className="footer-socials">
            <a href="https://www.linkedin.com/company/nwarelink" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.42h2.67ZM7 8.25a1.55 1.55 0 1 1 .02-3.1 1.55 1.55 0 0 1-.02 3.1ZM18.34 18h-2.67v-4.17c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.2V18h-2.67V9.42h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1Z" />
              </svg>
            </a>

            <a href="https://www.instagram.com/nware_link" aria-label="Instagram">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;