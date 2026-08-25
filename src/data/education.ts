// ============================================================
// src/data/education.ts
// Education entries and achievements for the Education page.
// ============================================================

import type { EducationEntry, Achievement } from '../types';

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science & Engineering',
    institution: 'NIST University',
    location: 'Odisha, India',
    duration: '2024 – 2028',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Web Technologies',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  { text: 'Solved 200+ DSA questions across competitive programming platforms' },
  { text: 'Active on LeetCode, CodeChef, and HackerRank' },
  { text: 'Prelims participant in ICPC AlgoQueen 2026' },
  { text: 'Developed multiple web development projects' },
  { text: 'Strong foundation in DSA and problem-solving' },
];
