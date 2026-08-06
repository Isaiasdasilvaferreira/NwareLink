import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Button from '../Button';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section id="contato" className={`section ${styles.cta}`}>
      <div className={styles.bgShapes}>
        <div className={styles.shape1} />
        <div className={styles.shape2} />
      </div>

      <div className="container">
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.content}>
            <span className={styles.label}>Contato</span>
            <h2 className={styles.title}>Faça seu orçamento aqui</h2>
            <p className={styles.description}>
              Entre em contato para orçamento ou planejamento de projetos.
              Estamos prontos para transformar sua ideia em realidade.
            </p>

            <Button href="mailto:nwarelink26@gmail.com" size="lg">
              Enviar e-mail
              <ArrowRight size={18} />
            </Button>
          </div>

          <div className={styles.contacts}>
            <a href="mailto:nwarelink26@gmail.com" className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <Mail size={20} />
              </div>
              <div>
                <span className={styles.contactLabel}>E-mail</span>
                <span className={styles.contactValue}>nwarelink26@gmail.com</span>
              </div>
            </a>

            <a href="tel:+5511979852682" className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <Phone size={20} />
              </div>
              <div>
                <span className={styles.contactLabel}>Telefone</span>
                <span className={styles.contactValue}>(11) 97985-2682</span>
              </div>
            </a>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <MapPin size={20} />
              </div>
              <div>
                <span className={styles.contactLabel}>Localização</span>
                <span className={styles.contactValue}>Itaquaquecetuba / SP</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
