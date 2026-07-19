// ============================================================
// src/main.tsx
// Application entry point.
// Wraps the app in all required context providers:
//   - BrowserRouter    — enables React Router
//   - ThemeProvider    — global dark/light theme state
//   - HelmetProvider   — enables per-page SEO meta tags
// ============================================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';

// Global styles — must be imported here so they apply everywhere
import './styles/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    'Root element with id="root" not found. Check index.html.'
  );
}

createRoot(rootElement).render(
  <StrictMode>
    {/* BrowserRouter must wrap everything that uses React Router hooks */}
    <BrowserRouter>
      {/* HelmetProvider enables react-helmet-async on all pages */}
      <HelmetProvider>
        {/* ThemeProvider reads localStorage and sets data-theme on <html> */}
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </HelmetProvider>
    </BrowserRouter>
  </StrictMode>
);
