// ============================================================
// src/data/projects.ts
// All project entries for the Projects page and
// the featured projects section on the Home page.
// ============================================================

import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'library-management-system',
    title: 'Library Management System',
    description:
      'A console-based Library Management System built in C++ using Object-Oriented Programming principles. Supports book inventory management, member registration, borrowing and returning books, and fine calculation.',
    features: [
      'Add, search, and delete books from inventory',
      'Member registration and management',
      'Borrow and return books with due-date tracking',
      'Automatic fine calculation for overdue returns',
      'File-based data persistence using file I/O',
    ],
    techStack: [
      { label: 'C++',  variant: 'cpp'     },
      { label: 'OOP',  variant: 'default' },
      { label: 'File I/O', variant: 'default' },
      { label: 'STL',  variant: 'default' },
    ],
    githubUrl: 'https://github.com/', // TODO: Replace with actual repo URL
    featured: false,
  },
  {
    id: 'portfolio-website',
    title: 'Personal Portfolio Website',
    description:
      'A responsive and modern portfolio website built with React, TypeScript, and Vite. Features dark/light mode, smooth animations via Framer Motion, and a fully accessible, SEO-optimised design.',
    features: [
      'Fully responsive across all device sizes',
      'Dark and light mode with localStorage persistence',
      'Smooth page transitions and scroll animations',
      'Accessible — WCAG 2.1 AA compliant',
      'Optimised for Lighthouse 90+ scores',
    ],
    techStack: [
      { label: 'React',         variant: 'default' },
      { label: 'TypeScript',    variant: 'ts'      },
      { label: 'Vite',          variant: 'default' },
      { label: 'Framer Motion', variant: 'default' },
      { label: 'CSS Variables', variant: 'css'     },
    ],
    liveUrl: '/',
    githubUrl: 'https://github.com/', // TODO: Replace with actual repo URL
    featured: true,
  },
];
