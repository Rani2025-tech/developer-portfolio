// ============================================================
// src/components/ui/Card.tsx
// Base card container used across all content cards.
// Provides consistent surface styling, border, hover lift,
// and optional click behaviour.
// ============================================================

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cardHover } from '../../utils/animations';
import styles from './Card.module.css';

interface CardProps {
  children:   ReactNode;
  className?: string;
  /** When true, applies the hover lift animation */
  hoverable?: boolean;
  onClick?:   () => void;
}

export function Card({
  children,
  className = '',
  hoverable = true,
  onClick,
}: CardProps) {
  return (
    <motion.div
      className={[styles.card, className].filter(Boolean).join(' ')}
      whileHover={hoverable ? cardHover : undefined}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </motion.div>
  );
}
