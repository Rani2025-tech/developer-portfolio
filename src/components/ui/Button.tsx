// ============================================================
// src/components/ui/Button.tsx
// Reusable button component supporting three visual variants,
// two sizes, optional leading/trailing icons, and both
// <button> and <a> (anchor) rendering modes.
// ============================================================

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { buttonHover } from '../../utils/animations';
import styles from './Button.module.css';

// --- Types ---------------------------------------------------

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize    = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?:     ButtonVariant;
  size?:        ButtonSize;
  leftIcon?:    ReactNode;
  rightIcon?:   ReactNode;
  children:     ReactNode;
  className?:   string;
  disabled?:    boolean;
}

// Discriminated union: renders as <a> when href is provided,
// otherwise renders as <button>.
type ButtonProps =
  | (BaseProps & { href: string;  target?: string; rel?: string; download?: boolean; onClick?: never })
  | (BaseProps & { href?: never;  onClick?: () => void; type?: 'button' | 'submit' | 'reset' });

// --- Component -----------------------------------------------

export function Button({
  variant   = 'primary',
  size      = 'md',
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled  = false,
  ...props
}: ButtonProps) {
  const classes = [
    styles.btn,
    styles[variant],
    styles[size],
    disabled ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {leftIcon  && <span className={styles.icon}>{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className={styles.icon}>{rightIcon}</span>}
    </>
  );

  // Render as anchor tag when href is provided
  if ('href' in props && props.href) {
    return (
      <motion.a
        href={props.href}
        target={props.target}
        rel={props.rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined)}
        download={props.download}
        className={classes}
        whileHover={disabled ? undefined : buttonHover}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        aria-disabled={disabled}
      >
        {content}
      </motion.a>
    );
  }

  // Render as button element
  const { onClick, type = 'button' } = props as { onClick?: () => void; type?: 'button' | 'submit' | 'reset' };
  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : buttonHover}
      whileTap={disabled ? undefined : { scale: 0.97 }}
    >
      {content}
    </motion.button>
  );
}
