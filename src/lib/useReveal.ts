import { useEffect, useRef, useState } from 'react';

interface RevealOptions {
  /** IntersectionObserver threshold (0–1). Default 0.15. */
  threshold?: number;
  /** Animate only once. Default true. */
  once?: boolean;
  /** Root margin string. Default '0px 0px -10% 0px'. */
  rootMargin?: string;
}

/**
 * Returns a ref + boolean. The boolean flips true the first time the element
 * intersects the viewport, so consumers can switch from `opacity-0` to an
 * entrance animation class.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {},
): [React.RefObject<T | null>, boolean] {
  const { threshold = 0.15, once = true, rootMargin = '0px 0px -10% 0px' } = options;
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No IntersectionObserver / users who prefer reduced motion → show immediately.
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (typeof IntersectionObserver === 'undefined' || reducedMotion) {
      setVisible(true);
      return;
    }

    // Synchronous viewport check — covers above-the-fold content + screenshot/print
    // tools that don't drive the observer.
    const rect = node.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
    if (inViewport) {
      setVisible(true);
      if (once) return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);

    // Safety net: if the observer hasn't fired within 1.5s (e.g. headless screenshot
    // tools), reveal everything so the page is never left blank.
    const safetyTimer = window.setTimeout(() => setVisible(true), 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [threshold, once, rootMargin]);

  return [ref, visible];
}
