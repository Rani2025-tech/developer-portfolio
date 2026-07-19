// ============================================================
// src/data/skills.ts
// Technical skills organized by category.
// The Skills section component maps over this array.
// ============================================================

import type { SkillCategory } from '../types';

export const SKILLS: SkillCategory[] = [
  {
    title: 'Frontend Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Design'],
  },
  {
    title: 'Programming Languages',
    skills: ['C++', 'C', 'Python', 'TypeScript'],
  },
  {
    title: 'Core Competencies',
    skills: [
      'Data Structures',
      'Algorithms',
      'Problem Solving',
      'Competitive Programming',
      'OOP',
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
];
