// ============================================================
// src/utils/animations.ts
// Framer Motion variant definitions used across the app.
// Centralising variants ensures every component uses identical
// easing curves, durations, and stagger timings.
// ============================================================

import type { Variants, TargetAndTransition } from 'framer-motion';

// Cubic-bezier easing tuples typed correctly for Framer Motion v12
const EASE_OUT:  [number, number, number, number] = [0, 0, 0.2, 1];
const EASE_IN:   [number, number, number, number] = [0.4, 0, 1, 1];

// --- Fade In Up (standard entrance for most elements) --------
export const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

// --- Fade In (simple opacity entrance) -----------------------
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: EASE_OUT },
  },
};

// --- Scale In (for profile photo and cards) ------------------
export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: EASE_OUT },
  },
};

// --- Stagger Container (parent that staggers children) -------
export const staggerContainer: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// --- Hero Stagger (slower stagger for hero entrance) ---------
export const heroStaggerContainer: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

// --- Slide In From Left --------------------------------------
export const slideInLeft: Variants = {
  hidden:  { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

// --- Slide In From Right -------------------------------------
export const slideInRight: Variants = {
  hidden:  { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

// --- Page Transition (used by AnimatePresence) ---------------
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: EASE_IN },
  },
};

// --- Card Hover ----------------------------------------------
export const cardHover: TargetAndTransition = {
  y: -4,
  transition: { duration: 0.2, ease: EASE_OUT },
};

// --- Button Hover --------------------------------------------
export const buttonHover: TargetAndTransition = {
  y: -2,
  transition: { duration: 0.15, ease: EASE_OUT },
};
