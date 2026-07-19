// ============================================================
// src/context/ThemeContext.tsx
// Provides global theme state (light/dark) to the entire app.
//
// Responsibilities:
//   - Read initial theme from localStorage (persists across sessions)
//   - Fall back to the user's OS preference via prefers-color-scheme
//   - Apply [data-theme] attribute to <html> so CSS variables switch
//   - Expose { theme, toggleTheme } via useTheme hook
// ============================================================

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Theme } from '../types';

// --- Context Shape -------------------------------------------

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

// --- Context Creation ----------------------------------------

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// --- Helper: Detect System Preference ------------------------

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

// --- Helper: Read Persisted Theme ----------------------------

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem('portfolio-theme') as Theme | null;
  // Validate the stored value is one of our known themes
  if (stored === 'light' || stored === 'dark') return stored;
  return getSystemTheme();
}

// --- Provider ------------------------------------------------

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Apply [data-theme] to <html> whenever theme changes.
  // This is what triggers all CSS custom property switches.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// --- Consumer Hook -------------------------------------------

/**
 * useTheme — access the current theme and toggle function.
 * Must be used inside a <ThemeProvider>.
 *
 * @example
 * const { theme, toggleTheme } = useTheme();
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
