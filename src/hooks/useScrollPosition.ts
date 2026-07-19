// ============================================================
// src/hooks/useScrollPosition.ts
// Tracks the current vertical scroll position of the window.
//
// Used by the Navbar to switch between transparent and
// frosted-glass backgrounds based on scroll depth.
// ============================================================

import { useEffect, useState } from 'react';

export function useScrollPosition(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Throttle scroll events using requestAnimationFrame
    // to avoid performance issues on rapid scrolling.
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
}
