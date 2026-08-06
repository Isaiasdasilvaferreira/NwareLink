import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../Button';
import TechIllustration from '../TechIllustration/TechIllustration';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bgShapes}>
        <div className={styles.shape1} />
        <div className={styles.shape2} />
        <div className={styles.shape3} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.span
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Desenvolvimento de Sistemas • Web • Apps
          </motion.span>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Transforme ideias em{' '}
            <span className={styles.highlight}>experiências digitais</span>{' '}
            inesquecíveis
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A NwareLink dedica-se à criação de soluções tecnológicas de alta
            performance. Do planejamento estratégico ao deploy, entregamos
            sistemas modernos, seguros e altamente escaláveis.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button href="#produtos" size="lg">
              Conheça nossos produtos
              <ArrowRight size={18} />
            </Button>
            <Button href="#contato" variant="outline" size="lg">
              Fale conosco
            </Button>
          </motion.div>
        </div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <TechIllustration />
        </motion.div>
      </div>

      <div className={styles.scrollHint}>
        <motion.div
          className={styles.scrollLine}
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </section>
  );
}
