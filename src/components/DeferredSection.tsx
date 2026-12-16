// Viewport-triggered lazy loader for below-the-fold sections with instant deep-link hash wakeup.

import React, { Suspense, useEffect, useRef, useState } from 'react';

interface DeferredSectionProps {
  id: string;
  aliases?: string[];
  load: () => Promise<{ default: React.ComponentType<any> }>;
  componentProps?: Record<string, unknown>;
  minHeight?: number;
  forceLoad?: boolean;
}

export const DeferredSection: React.FC<DeferredSectionProps> = ({
  id,
  aliases = [],
  load,
  componentProps,
  minHeight = 560,
  forceLoad = false,
}) => {
  const anchorRef = useRef<HTMLDivElement | null>(null);

  const matchesHash = (rawHash: string): boolean => {
    const clean = rawHash.toLowerCase().replace(/^#/, '');
    if (!clean) return false;
    if (clean === id.toLowerCase()) return true;
    if (aliases.some((a) => a.toLowerCase() === clean)) return true;
    if (id === 'work' && (clean.startsWith('project-') || clean === 'arsenal')) return true;
    return false;
  };

  const [shouldLoad, setShouldLoad] = useState(
    () => forceLoad || (typeof window !== 'undefined' && matchesHash(window.location.hash))
  );
  const [LoadedComponent, setLoadedComponent] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      if (matchesHash(window.location.hash)) {
        setShouldLoad(true);
      }
    };
    const handleMountAll = () => setShouldLoad(true);

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('portfolio:mount-all', handleMountAll);

    // Preload below-the-fold sections gently on idle after Hero first paint so anchor navigation never jumps
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleHandle = 0;
    let timeoutHandle = 0;
    if (typeof win.requestIdleCallback === 'function') {
      idleHandle = win.requestIdleCallback(() => setShouldLoad(true), { timeout: 900 });
    } else {
      timeoutHandle = window.setTimeout(() => setShouldLoad(true), 600);
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('portfolio:mount-all', handleMountAll);
      if (idleHandle && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle) window.clearTimeout(timeoutHandle);
    };
  }, [id, aliases]);

  useEffect(() => {
    if (shouldLoad || forceLoad) {
      setShouldLoad(true);
      return;
    }

    const element = anchorRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '1100px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [forceLoad, shouldLoad]);

  useEffect(() => {
    let cancelled = false;
    if (!shouldLoad || LoadedComponent) return;

    load()
      .then((module) => {
        if (!cancelled) setLoadedComponent(() => module.default);
      })
      .catch((error) => {
        console.error(`Failed to load section #${id}:`, error);
      });

    return () => {
      cancelled = true;
    };
  }, [id, load, shouldLoad, LoadedComponent]);

  if (LoadedComponent) {
    return (
      <Suspense fallback={null}>
        <LoadedComponent {...componentProps} />
      </Suspense>
    );
  }

  return (
    <div
      ref={anchorRef}
      aria-hidden="true"
      className="deferred-shell"
      style={{ height: `${minHeight}px` }}
    />
  );
};

export default DeferredSection;
