import { motion } from 'framer-motion';
import styles from './TechIllustration.module.css';

function Hexagon({ className, style }) {
  return (
    <svg viewBox="0 0 100 115" className={className} style={style}>
      <polygon
        points="50,2 95,27 95,77 50,102 5,77 5,27"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function TechIllustration() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.glow} />
      <div className={styles.glowSecondary} />

      <motion.div
        className={styles.hexLarge}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <Hexagon />
      </motion.div>

      <motion.div
        className={styles.hexMedium}
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Hexagon />
      </motion.div>

      <motion.div
        className={styles.hexSmall}
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Hexagon />
      </motion.div>

      <div className={styles.core}>
        <div className={styles.coreRing} />
        <div className={styles.coreInner}>
          <div className={styles.codeBlock}>
            <div className={styles.codeLine}>
              <span className={styles.keyword}>const</span>
              <span className={styles.var}> solution</span>
              <span className={styles.op}> = </span>
              <span className={styles.fn}>build</span>
              <span className={styles.paren}>()</span>
            </div>
            <div className={styles.codeLine}>
              <span className={styles.keyword}>await</span>
              <span className={styles.var}> solution</span>
              <span className={styles.op}>.</span>
              <span className={styles.fn}>deploy</span>
              <span className={styles.paren}>()</span>
            </div>
            <div className={styles.codeLine}>
              <span className={styles.comment}>// NwareLink Engine</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.lines}>
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.line}
            style={{ top: `${15 + i * 18}%`, animationDelay: `${i * 0.3}s` }}
            animate={{ scaleX: [0.3, 1, 0.3], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </div>

      <div className={styles.dots}>
        {[...Array(8)].map((_, i) => (
          <motion.span
            key={i}
            className={styles.dot}
            style={{
              left: `${10 + (i % 4) * 25}%`,
              top: `${20 + Math.floor(i / 4) * 50}%`,
            }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
          />
        ))}
      </div>
    </div>
  );
}
