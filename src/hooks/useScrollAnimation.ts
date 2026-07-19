// ============================================================
// src/hooks/useScrollAnimation.ts
// Custom hook that returns a ref and a boolean indicating
// whether the referenced element has entered the viewport.
//
// Used by section components to trigger Framer Motion
// entrance animations when content scrolls into view.
// ============================================================

import { useEffect, useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  /** 0–1: fraction of element visible before triggering. Default: 0.1 */
  threshold?: number;
  /** Only trigger once (don't re-animate on scroll back). Default: true */
  triggerOnce?: boolean;
  /** Margin around the root. Default: '0px' */
  rootMargin?: string;
}

interface UseScrollAnimationReturn {
  ref: React.RefObject<HTMLDivElement | null>;
  isInView: boolean;
}

export function useScrollAnimation({
  threshold = 0.1,
  triggerOnce = true,
  rootMargin = '0px',
}: UseScrollAnimationOptions = {}): UseScrollAnimationReturn {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Disconnect after first trigger if triggerOnce is true
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, triggerOnce, rootMargin]);

  return { ref, isInView };
}
