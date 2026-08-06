import { motion } from 'framer-motion';
import SectionHeader from '../SectionHeader/SectionHeader';
import styles from './Timeline.module.css';

const steps = [
  {
    number: '01',
    title: 'Descoberta & Planejamento',
    description:
      'Entendemos suas necessidades, definimos escopo, arquitetura e cronograma do projeto.',
  },
  {
    number: '02',
    title: 'Design & Prototipação',
    description:
      'Criamos wireframes, protótipos interativos e design system alinhado à sua marca.',
  },
  {
    number: '03',
    title: 'Desenvolvimento',
    description:
      'Codificamos com as melhores práticas, testes automatizados e entregas incrementais.',
  },
  {
    number: '04',
    title: 'Deploy & Suporte',
    description:
      'Publicamos em produção, monitoramos performance e oferecemos suporte contínuo.',
  },
];

export default function Timeline() {
  return (
    <section className={`section sectionLight ${styles.timeline}`}>
      <div className="container">
        <SectionHeader
          label="Processo"
          title="Como transformamos sua ideia em software"
          description="Um processo estruturado e transparente, do primeiro contato até a entrega final."
        />

        <div className={styles.track}>
          <div className={styles.line} />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className={styles.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className={styles.marker}>
                <span className={styles.markerNumber}>{step.number}</span>
              </div>
              <div className={styles.content}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
