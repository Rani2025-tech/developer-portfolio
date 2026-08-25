// ============================================================
// src/data/experience.ts
// Competitive programming stats, platforms, and
// technical growth items for the Experience page.
// ============================================================

import type { Stat, GrowthItem, Platform } from '../types';

export const STATS: Stat[] = [
  { value: 200, suffix: '+', label: 'Problems Solved' },
  { value: 49, label: 'Easy Level'   },
  { value: 51, label: 'Medium Level' },
];

export const PLATFORMS: Platform[] = [
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/Daksha_nayak/',
    iconType: 'image',
    iconSrc: '/logos/leetcode.png',
  },
  {
    name: 'CodeChef',
    url: 'https://www.codechef.com/users/daksha_nayak',
    iconType: 'image',
    iconSrc: '/logos/codechef.avif',
  },
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/profile/dakshanayak16',
    iconType: 'image',
    iconSrc: '/logos/hackerrank.png',
  },
];

export const GROWTH_ITEMS: GrowthItem[] = [
  {
    title: 'Data Structures & Algorithms',
    description: 'Actively learning and implementing DSA concepts in C++',
  },
  {
    title: 'Problem-Solving Skills',
    description:
      'Developed strong analytical and logical thinking through consistent practice',
  },
  {
    title: 'Web Development',
    description: 'Built responsive websites using HTML, CSS, JavaScript, and React',
  },
  {
    title: 'Project Development',
    description:
      'Created academic projects including Library Management System',
  },
];
