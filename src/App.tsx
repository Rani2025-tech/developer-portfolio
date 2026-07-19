// ============================================================
// src/App.tsx
// Root application component.
// Responsibilities:
//   - Defines all client-side routes via React Router
//   - Wraps routes in the shared Layout (Navbar + Footer)
//   - AnimatePresence enables page exit animations
//   - React.lazy + Suspense for route-level code splitting
//     (each page JS chunk loads only when that route is visited)
// ============================================================

import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/layout';

// --- Route-level code splitting ----------------------------
// Each page is a separate JS chunk. The initial bundle only
// contains the Layout, Navbar, and Footer — not all pages.
const Home       = lazy(() => import('./pages/Home'));
const Education  = lazy(() => import('./pages/Education'));
const Experience = lazy(() => import('./pages/Experience'));
const Projects   = lazy(() => import('./pages/Projects'));
const NotFound   = lazy(() => import('./pages/NotFound'));

// --- Suspense fallback -------------------------------------
// Shown while a lazy page chunk is loading.
// Kept minimal — a full-page skeleton will be added in Sprint 2.
function PageLoader() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 70px)',
        color: 'var(--color-text-muted)',
        fontSize: '0.9375rem',
      }}
      aria-live="polite"
      aria-label="Loading page"
    >
      Loading…
    </div>
  );
}

// --- App ---------------------------------------------------
export default function App() {
  // useLocation is required by AnimatePresence to detect
  // route changes and trigger exit animations on the old page.
  const location = useLocation();

  return (
    <Layout>
      {/*
        AnimatePresence watches for route changes.
        When a route changes, it:
          1. Plays the exit animation on the leaving page
          2. Unmounts the leaving page
          3. Mounts and plays the entrance animation on the new page
        mode="wait" ensures the exit completes before the entrance starts.
      */}
      <AnimatePresence mode="wait" initial={false}>
        <Suspense fallback={<PageLoader />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"           element={<Home />}       />
            <Route path="/education"  element={<Education />}  />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects"   element={<Projects />}   />
            {/* Catch-all — must be last */}
            <Route path="*"           element={<NotFound />}   />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </Layout>
  );
}
