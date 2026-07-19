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
  { text: 'Solved 90+ problems on competitive programming platforms' },
  { text: 'Active on LeetCode, CodeChef, and HackerRank' },
  { text: 'Developed multiple web development projects' },
  { text: 'Strong foundation in DSA and problem-solving' },
];
