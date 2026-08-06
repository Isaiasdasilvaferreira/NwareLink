import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Zap, RefreshCw, Layout } from 'lucide-react';
import SectionHeader from '../SectionHeader/SectionHeader';
import Button from '../Button';
import styles from './Products.module.css';
import imagemTabEngine from '../../assets/tabengine.png';
import imagemPrisma from '../../assets/prisma.png';
import imagemGlam from '../../assets/image.png';

const products = [
  {
    name: 'Prisma',
    category: 'Plataforma Web',
    description:
      'Plataforma de vagas e comunidade de carreira para designers, centralizando oportunidades em um único lugar.',
    tags: ['Design', 'Vagas', 'Carreira'],
    gradient: 'linear-gradient(135deg, #1147d8 0%, #061a42 100%)',
    icon: Zap,
    image: imagemPrisma,
  },
  {
    name: 'TabEngine',
    category: 'Plataforma Web',
    description:
      'Plataforma para automação e gestão de grades horárias escolares, otimização de disponibilidade de professores.',
    tags: ['Automação', 'Gestão Escolar', 'Web Aplication'],
    gradient: 'linear-gradient(135deg, #0b2d78 0%, #1147d8 100%)',
    icon: RefreshCw,
    image: imagemTabEngine,
    imageFit: 'contain',
  },
  {
    name: 'Glam Planejados',
    category: 'Landing Page',
    description:
      'Landing page de móveis planejados com design system acessível, UI refinada e foco em conversão.',
    tags: ['UI Design', 'Design System', 'Acessível'],
    gradient: 'linear-gradient(135deg, #061a42 0%, #0b2d78 100%)',
    icon: Layout,
    image: imagemGlam,
  },
];

export default function Products() {
  const [index, setIndex] = useState(0);
  const total = products.length;

  const goTo = (i) => setIndex((i + total) % total);
  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const current = products[index];
  const Icon = current.icon;

  return (
    <section id="produtos" className={`section sectionLight ${styles.products}`}>
      <div className="container">
        <SectionHeader
          label="Produtos"
          title="Projetos que transformaram ideias em realidade digital"
          description="Conheça alguns dos nossos trabalhos mais recentes — cada um desenvolvido com dedicação e excelência técnica."
        />

        <div className={styles.grid}>
          <AnimatePresence mode="wait">
            <motion.article
              key={current.name}
              className={styles.product}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className={styles.mockup}
                style={{ background: current.gradient }}
              >
                <img
                  src={current.image}
                  alt={current.name}
                  className={styles.mockupImage}
                  style={{ objectFit: current.imageFit || 'cover' }}
                />
              </div>

              <div className={styles.info}>
                <span className={styles.category}>{current.category}</span>
                <h3 className={styles.name}>{current.name}</h3>
                <p className={styles.description}>{current.description}</p>

                <div className={styles.tags}>
                  {current.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <Button variant="ghost" href="#contato" className={styles.link}>
                  Ver detalhes
                  <ArrowUpRight size={18} />
                </Button>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className={styles.nav}>
          <button
            onClick={prev}
            aria-label="Projeto anterior"
            className={styles.navButton}
          >
            <ArrowLeft size={18} />
          </button>

          <div className={styles.dots}>
            {products.map((p, i) => (
              <button
                key={p.name}
                onClick={() => goTo(i)}
                aria-label={`Ir para ${p.name}`}
                aria-current={i === index}
                className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Próximo projeto"
            className={styles.navButton}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}