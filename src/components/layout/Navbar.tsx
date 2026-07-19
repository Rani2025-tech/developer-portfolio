// ============================================================
// src/components/layout/Navbar.tsx
// Sticky navigation bar with:
//   - Active link detection via React Router useLocation
//   - Glassmorphism backdrop on scroll (via useScrollPosition)
//   - Dark/light mode toggle (via useTheme)
//   - Mobile hamburger menu with Framer Motion animation
//   - Resume download button
//   - Full keyboard and screen reader accessibility
// ============================================================

import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, Download } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { NAV_LINKS } from '../../data/navigation';
import styles from './Navbar.module.css';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const scrollY               = useScrollPosition();
  const location              = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isScrolled = scrollY > 50;

  return (
    <header
      className={[
        styles.navbar,
        isScrolled ? styles.scrolled : '',
      ].filter(Boolean).join(' ')}
      role="banner"
    >
      <div className={styles.inner}>

        {/* ── Logo ─────────────────────────────────────────── */}
        <NavLink to="/" className={styles.logo} aria-label="Rani Nayak — Home">
          Rani<span className={styles.logoAccent}>Nayak</span>
        </NavLink>

        {/* ── Desktop Navigation ───────────────────────────── */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.navList} role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    [styles.navLink, isActive ? styles.active : ''].filter(Boolean).join(' ')
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Desktop Actions ──────────────────────────────── */}
        <div className={styles.actions}>
          {/* Resume Download */}
          <a
            href="/resume.pdf"
            download
            className={styles.resumeBtn}
            aria-label="Download Resume PDF"
          >
            <Download size={16} aria-hidden="true" />
            <span>Resume</span>
          </a>

          {/* Theme Toggle */}
          <motion.button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate:  90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon size={20} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ rotate: 90,  opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun size={20} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Hamburger (mobile only) */}
          <motion.button
            className={styles.hamburger}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate:  90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X size={24} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90,  opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu size={24} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* ── Mobile Menu ──────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{    opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
          >
            <nav aria-label="Mobile navigation">
              <ul className={styles.mobileNavList} role="list">
                {NAV_LINKS.map((link, index) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        [styles.mobileNavLink, isActive ? styles.active : ''].filter(Boolean).join(' ')
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}

                {/* Resume download in mobile menu */}
                <motion.li
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: NAV_LINKS.length * 0.06 }}
                >
                  <a
                    href="/resume.pdf"
                    download
                    className={styles.mobileResumeBtn}
                    aria-label="Download Resume PDF"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download Resume
                  </a>
                </motion.li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
