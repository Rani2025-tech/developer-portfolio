// ============================================================
// src/components/ui/SectionTitle.tsx
// Renders the standard section heading + optional subtitle.
// Used at the top of every section to maintain consistent
// visual hierarchy across all pages.
// ============================================================

import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animations';
import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  title:      string;
  subtitle?:  string;
  /** Alignment of the text block. Default: 'center' */
  align?:     'left' | 'center';
  className?: string;
  /** id forwarded to the <h2> for aria-labelledby on the parent section */
  id?:        string;
}

export function SectionTitle({
  title,
  subtitle,
  align     = 'center',
  className = '',
  id,
}: SectionTitleProps) {
  return (
    <motion.div
      className={[styles.wrapper, styles[align], className].filter(Boolean).join(' ')}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <h2 id={id} className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <span className={styles.underline} aria-hidden="true" />
    </motion.div>
  );
}
