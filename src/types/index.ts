// ============================================================
// src/types/index.ts
// Central type definitions for the entire application.
// All shared interfaces and types are exported from here so
// components never need to re-define the same shapes.
// ============================================================

// --- Theme ---------------------------------------------------

/** The two supported color themes. */
export type Theme = 'light' | 'dark';

// --- Navigation ----------------------------------------------

/** A single navigation link item. */
export interface NavLink {
  label: string;
  path: string;
}

// --- Skills --------------------------------------------------

/** A single skill category containing a title and list of tags. */
export interface SkillCategory {
  title: string;
  skills: string[];
}

// --- Projects ------------------------------------------------

/** Tech badge color variants for project cards. */
export type TechVariant = 'cpp' | 'html' | 'css' | 'js' | 'ts' | 'python' | 'default';

/** A single technology tag on a project card. */
export interface TechTag {
  label: string;
  variant: TechVariant;
}

/** A single project entry. */
export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  techStack: TechTag[];
  githubUrl?: string;
  liveUrl?: string;
  reportUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

// --- Experience ----------------------------------------------

/** A single competitive programming platform entry. */
export interface Platform {
  name: string;
  url: string;
  iconType: 'lucide' | 'image';
  iconSrc?: string; // for image-based icons
}

/** A single stat displayed in the stats grid. */
export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

/** A single technical growth item. */
export interface GrowthItem {
  title: string;
  description: string;
}

// --- Education -----------------------------------------------

/** A single education entry. */
export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  coursework: string[];
}

/** A single achievement item. */
export interface Achievement {
  text: string;
}

// --- Contact -------------------------------------------------

/** Shape of the contact form fields. */
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

/** Possible states of the contact form submission. */
export type FormStatus = 'idle' | 'loading' | 'success' | 'error';

// --- Social Links --------------------------------------------

/** A single social/platform link in the footer. */
export interface SocialLink {
  label: string;       // Used as aria-label for accessibility
  url: string;
  iconType: 'lucide' | 'image';
  iconSrc?: string;    // Path for image-based icons
  lucideIcon?: string; // Name reference for lucide icons
}
