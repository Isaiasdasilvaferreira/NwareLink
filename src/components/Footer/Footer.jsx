import logo from '../../assets/img.png';
import styles from './Footer.module.css';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaLinkedin } from 'react-icons/fa';

const footerLinks = [
  {
    title: 'Navegação',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Produtos', href: '#produtos' },
      { label: 'Serviços', href: '#servicos' },
      { label: 'Sobre', href: '#sobre' },
    ],
  },
  {
    title: 'Contato',
    links: [
      { label: 'nwarelink26@gmail.com', href: 'mailto:nwarelink26@gmail.com', icon: Mail },
      { label: '(11) 97985-2682', href: 'https://wa.me/5511979852682', icon: FaWhatsapp, external: true },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nwarelink/posts/?feedView=all', icon: FaLinkedin, external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/nware_link/', icon: FaInstagram, external: true },
      { label: 'Itaquaquecetuba / SP', href: '#', icon: MapPin },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#home" className={styles.logo}>
              <img src={logo} alt="NwareLink" className={styles.logoImg} />
              <span>NwareLink</span>
            </a>
            <p className={styles.tagline}>
              Transformando ideias em experiências digitais inesquecíveis.
            </p>
          </div>

          <div className={styles.linksGrid}>
            {footerLinks.map((group) => (
              <div key={group.title} className={styles.linkGroup}>
                <h4 className={styles.linkTitle}>{group.title}</h4>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className={link.icon ? styles.linkWithIcon : undefined}
                      >
                        {link.icon && <link.icon size={16} />}
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {year} NwareLink. Todos os direitos reservados.</p>
          <p className={styles.credit}>Desenvolvido com engenharia e design.</p>
        </div>
      </div>
    </footer>
  );
}
