import { motion } from 'framer-motion';
import { Sparkles, Award, Accessibility } from 'lucide-react';
import SectionHeader from '../SectionHeader/SectionHeader';
import Card from '../Card';
import styles from './Differentials.module.css';

const items = [
  {
    icon: Sparkles,
    title: 'Projetos Personalizados',
    description:
      'Cada projeto é desenvolvido exclusivamente para atender às necessidades e objetivos do cliente.',
  },
  {
    icon: Award,
    title: 'Alta Qualidade',
    description:
      'Utilizamos as melhores práticas e tecnologias do mercado em cada entrega.',
  },
  {
    icon: Accessibility,
    title: 'Acessibilidade',
    description:
      'Sistemas intuitivos, inclusivos e compatíveis com diferentes dispositivos.',
  },
];

export default function Differentials() {
  return (
    <section className={`section sectionGray ${styles.differentials}`}>
      <div className={styles.glow} />

      <div className="container">
        <SectionHeader
          label="Diferenciais"
          title="Por que escolher a NwareLink?"
          description="Combinamos expertise técnica com visão estratégica para entregar produtos digitais que fazem a diferença."
        />

        <div className={styles.grid}>
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <Card className={styles.card}>
                <div className={styles.number}>0{i + 1}</div>
                <div className={styles.iconWrap}>
                  <item.icon size={28} />
                </div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
