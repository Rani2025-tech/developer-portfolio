// ============================================================
// src/components/layout/Layout.tsx
// Root layout wrapper rendered by every route.
//
// Structure:
//   <Layout>
//     <Navbar />          ← sticky, always visible
//     <main>              ← page content injected here
//       {children}
//     </main>
//     <Footer />          ← present on every page
//     <ScrollToTop />     ← floating button
//   </Layout>
// ============================================================

import { type ReactNode } from 'react';
import { Navbar }      from './Navbar';
import { Footer }      from './Footer';
import { ScrollToTop } from '../ui/ScrollToTop';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <>
      {/* Skip to main content — first focusable element for keyboard users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className={styles.main} tabIndex={-1}>
        {children}
      </main>

      <Footer />

      {/* Floating scroll-to-top button */}
      <ScrollToTop />
    </>
  );
}
