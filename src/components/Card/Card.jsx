import styles from './Card.module.css';

export default function Card({ children, className = '', variant = 'default', hover = true }) {
  const classes = [
    styles.card,
    styles[variant],
    hover && styles.hover,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
