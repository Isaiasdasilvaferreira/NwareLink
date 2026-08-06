import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScroll } from '../../hooks/useScroll';
import Button from '../Button';
import logo from '/src/assets/img.png';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export default function Navbar() {
  const scrolled = useScroll(40);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo}>
          <img src={logo} alt="NwareLink" className={styles.logoImg} />
          <span className={styles.logoText}>NwareLink</span>
        </a>

        <ul className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link} onClick={handleLinkClick}>
                {link.label}
              </a>
            </li>
          ))}
          <li className={styles.mobileCta}>
            <Button href="#contato" size="sm" onClick={handleLinkClick}>
              Entrar em contato
            </Button>
          </li>
        </ul>

        <div className={styles.desktopCta}>
          <Button href="#contato" size="sm">
            Entrar em contato
          </Button>
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
