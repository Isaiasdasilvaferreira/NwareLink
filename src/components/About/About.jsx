import { motion } from 'framer-motion';
import { Target, Users, Rocket } from 'lucide-react';
import SectionHeader from '../SectionHeader/SectionHeader';
import styles from './About.module.css';

const highlights = [
  { icon: Target, label: '4 Projetos Realizados' },
  { icon: Rocket, label: '9 Meses de Experiência' },
  { icon: Users, label: '100% Aprovação' },
];

export default function About() {
  return (
    <section id="sobre" className={`section sectionLight ${styles.about}`}>
      <div className={styles.bgDecor} />

      <div className="container">
        <SectionHeader
          label="Quem somos"
          title="Descubra o processo que transforma ideias em soluções tecnológicas de alto padrão"
          description="A NwareLink nasce da convergência entre tecnologia avançada e design estratégico. Somos uma software house especializada em projetar e desenvolver ecossistemas digitais."
        />

        <div className={styles.grid}>
          <motion.div
            className={styles.textBlock}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <p className={styles.paragraph}>
              Nossa missão é transformar ideias em ativos digitais robustos,
              oferecendo soluções personalizadas que refletem a visão e os
              objetivos de cada cliente.
            </p>
            <p className={styles.paragraph}>
              Integramos alta performance, estética contemporânea e usabilidade
              intuitiva em cada projeto — do conceito inicial ao deploy em
              produção.
            </p>

            <div className={styles.highlights}>
              {highlights.map(({ icon: Icon, label }, i) => (
                <motion.div
                  key={label}
                  className={styles.highlight}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className={styles.highlightIcon}>
                    <Icon size={20} />
                  </div>
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.visualBlock}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.visualCard}>
              <div className={styles.hexGrid}>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className={styles.hexCell} />
                ))}
              </div>
              <div className={styles.visualContent}>
                <span className={styles.visualLabel}>Software House</span>
                <h3 className={styles.visualTitle}>
                  Engenharia + Design = Produtos digitais excepcionais
                </h3>
                <div className={styles.visualBar}>
                  <motion.div
                    className={styles.visualBarFill}
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
