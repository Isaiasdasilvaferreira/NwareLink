import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  FolderOpen,
  Layers,
  Menu,
  Users,
  Workflow,
  X,
} from "lucide-react";
import brandLogo from "../../assets/images/Repositório de Designs (NwareLink).png";
import "./Navbar.css";

const links = [
  {
    label: "O que fazemos",
    href: "#solucoes",
    icon: Layers,
  },
  {
    label: "Nosso processo",
    href: "#processo",
    icon: Workflow,
  },
  {
    label: "Projetos",
    href: "#projetos",
    icon: FolderOpen,
  },
  {
    label: "Clientes",
    href: "#clientes",
    icon: Users,
  },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand${footer ? " brand-footer" : ""}`}
      href="#inicio"
      aria-label="wareLink — início"
    >
      <span className="brand-mark">
        <img className="brand-logo" src={brandLogo} alt="" />
      </span>
      <span className="brand-word">wareLink</span>
    </a>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(`#${visibleSection.target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header className={`navbar${menuOpen ? " navbar-menu-open" : ""}`}>
      <div className="navbar-inner">
        <Brand />

        <nav
          id="primary-navigation"
          className={`nav-links${menuOpen ? " nav-links-open" : ""}`}
          aria-label="Navegação principal"
        >
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.href;

            return (
              <a
                href={link.href}
                key={link.href}
                className={`nav-link${isActive ? " nav-link-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  setActiveSection(link.href);
                  closeMenu();
                }}
              >
                <span className="nav-link-icon-wrap">
                  <Icon
                    className="nav-link-icon"
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <span className="nav-link-label">{link.label}</span>
              </a>
            );
          })}

          <a
            href="#contato"
            className="nav-mobile-cta"
            onClick={closeMenu}
          >
            <span className="nav-mobile-cta-label">
              Entrar em Contato
            </span>
            <span className="nav-mobile-cta-icon">
              <ArrowUpRight size={16} strokeWidth={2} />
            </span>
          </a>
        </nav>

        <div className="navbar-actions">
          <a
            href="#contato"
            className="nav-cta"
            onClick={closeMenu}
          >
            <span className="nav-cta-label">Entrar em Contato</span>
            <span className="nav-cta-icon">
              <ArrowUpRight size={16} strokeWidth={2} />
            </span>
          </a>

          <button
            className="mobile-menu"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.8} />
            ) : (
              <Menu size={20} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export { Brand };
export default Navbar;