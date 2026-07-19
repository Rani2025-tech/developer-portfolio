// ============================================================
// src/data/social.ts
// Social and competitive programming platform links.
// Used by the Footer component to render social icons.
// ============================================================

import type { SocialLink } from '../types';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rani-nayak-0b615a315/',
    iconType: 'lucide',
    lucideIcon: 'Linkedin',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/', // TODO: Replace with actual GitHub profile URL
    iconType: 'lucide',
    lucideIcon: 'Github',
  },
  {
    label: 'LeetCode',
    url: 'https://leetcode.com/u/Daksha_nayak/',
    iconType: 'lucide',
    lucideIcon: 'LeetCode',
  },
  {
    label: 'CodeChef',
    url: 'https://www.codechef.com/users/daksha_nayak',
    iconType: 'lucide',
    lucideIcon: 'CodeChef',
  },
  {
    label: 'HackerRank',
    url: 'https://www.hackerrank.com/profile/dakshanayak16',
    iconType: 'lucide',
    lucideIcon: 'HackerRank',
  },
];
