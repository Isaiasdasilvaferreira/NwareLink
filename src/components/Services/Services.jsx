import { motion } from 'framer-motion';
import {
  Monitor,
  Smartphone,
  Globe,
  Database,
  Palette,
  Shield,
} from 'lucide-react';
import SectionHeader from '../SectionHeader/SectionHeader';
import Card from '../Card';
import styles from './Services.module.css';

const services = [
  {
    icon: Monitor,
    title: 'Desenvolvimento Web',
    description:
      'Sistemas web modernos, responsivos e escaláveis com as melhores práticas do mercado.',
  },
  {
    icon: Smartphone,
    title: 'Aplicativos Mobile',
    description:
      'Apps nativos e híbridos com experiência fluida e performance otimizada.',
  },
  {
    icon: Globe,
    title: 'Landing Pages',
    description:
      'Páginas de conversão com design impactante, acessibilidade e alta performance.',
  },
  {
    icon: Database,
    title: 'Sistemas Corporativos',
    description:
      'ERP, CRM e plataformas internas sob medida para automatizar processos.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Interfaces intuitivas e design systems consistentes para produtos digitais.',
  },
  {
    icon: Shield,
    title: 'Consultoria Técnica',
    description:
      'Arquitetura de software, code review e orientação estratégica em tecnologia.',
  },
];

export default function Services() {
  return (
    <section id="servicos" className={`section sectionGray ${styles.services}`}>
      <div className={styles.bgHex} />

      <div className="container">
        <SectionHeader
          label="Serviços"
          title="Soluções digitais completas para o seu negócio"
          description="Do conceito ao deploy, oferecemos serviços especializados que cobrem todo o ciclo de desenvolvimento de software."
        />

        <div className={styles.grid}>
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className={styles.card}>
                <div className={styles.iconWrap}>
                  <service.icon size={24} />
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
