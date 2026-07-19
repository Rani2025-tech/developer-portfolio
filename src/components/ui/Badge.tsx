// ============================================================
// src/components/ui/Badge.tsx
// Reusable pill-shaped badge for skill tags, tech labels,
// and platform indicators.
// ============================================================

import type { TechVariant } from '../../types';
import styles from './Badge.module.css';

interface BadgeProps {
  label:      string;
  variant?:   TechVariant;
  className?: string;
}

export function Badge({ label, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={[styles.badge, styles[variant], className].filter(Boolean).join(' ')}
    >
      {label}
    </span>
  );
}
