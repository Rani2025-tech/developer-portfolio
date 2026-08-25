// ============================================================
// src/data/projects.ts
// All project entries for the Projects page and
// the featured projects section on the Home page.
// ============================================================

import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'ai-nist-chatbot',
    title: 'AI NIST Chatbot',
    description:
      'A fully deployed AI-powered chatbot built for NIST University. Answers student queries about the college, courses, facilities, and campus life using a conversational interface.',
    features: [
      'Conversational AI interface for NIST-related queries',
      'Answers questions about courses, facilities, and campus life',
      'Fully deployed and live on Render',
      'Clean and responsive chat UI',
      'Fast response times with reliable uptime',
    ],
    techStack: [
      { label: 'Python',     variant: 'python'  },
      { label: 'AI/ML',      variant: 'default' },
      { label: 'Render',     variant: 'default' },
      { label: 'Chatbot',    variant: 'default' },
    ],
    liveUrl: 'https://ai-chatbot-si7w.onrender.com/',
    githubUrl: 'https://github.com/Rani2025-tech/Ai-chatbot',
    featured: true,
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
    githubUrl: 'https://github.com/Rani2025-tech/developer-portfolio',
    featured: true,
  },
];
