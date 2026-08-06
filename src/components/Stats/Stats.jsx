import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import styles from './Stats.module.css';

const stats = [
  { value: 4, suffix: '+', label: 'Projetos realizados' },
  { value: 9, suffix: '', label: 'Meses de experiência' },
  { value: 100, suffix: '%', label: 'Zelo e dedicação' },
];

function AnimatedNumber({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const start = performance.now();

          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={styles.number}>
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className={`section sectionDark ${styles.stats}`}>
      <div className={styles.bgGlow} />
      <div className={styles.bgHex} />

      <div className="container">
        <motion.div
          className={styles.grid}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className={styles.stat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <span className={styles.label}>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
