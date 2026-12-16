import { useEffect, useRef, useState } from 'react';

/**
 * Mobile & iOS Safari safe reveal hook:
 * Uses threshold 0.01 (never 0.15, which fails mathematically on tall mobile sections
 * when 15% of section height exceeds the visible iPhone Safari viewport height!).
 */
export function useIntersectionReveal(options = { threshold: 0.01, rootMargin: '100px 0px 0px 0px' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const current = ref.current;
    if (!current) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches || typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return;
    }

    // Immediate reveal if already near or inside viewport (e.g. expanded mobile accordion)
    const rect = current.getBoundingClientRect();
    if (rect.height > 0 && rect.top < window.innerHeight + 120) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.intersectionRatio > 0) {
          setIsRevealed(true);
          observer.unobserve(current);
        }
      },
      { threshold: options.threshold, rootMargin: options.rootMargin }
    );

    observer.observe(current);

    const handleScrollReveal = () => {
      const r = current.getBoundingClientRect();
      if (r.top < window.innerHeight + 160 && r.bottom > -120) {
        setIsRevealed(true);
        observer.disconnect();
      }
    };
    window.addEventListener('scroll', handleScrollReveal, { passive: true });
    window.addEventListener('portfolio:mount-all', handleScrollReveal);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollReveal);
      window.removeEventListener('portfolio:mount-all', handleScrollReveal);
    };
  }, [options.threshold, options.rootMargin]);

  return { ref, isRevealed };
}
