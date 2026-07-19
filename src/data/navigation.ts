// ============================================================
// src/data/navigation.ts
// Navigation link definitions.
// Single source of truth — edit here to update the entire nav.
// ============================================================

import type { NavLink } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home',       path: '/'           },
  { label: 'Education',  path: '/education'  },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects',   path: '/projects'   },
];
