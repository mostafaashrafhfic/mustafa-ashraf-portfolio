import React, { Suspense, useEffect, useRef, useState } from 'react';

interface DeferredSectionProps {
  id: string;
  load: () => Promise<{ default: React.ComponentType<any> }>;
  componentProps?: Record<string, unknown>;
  minHeight?: number;
  forceLoad?: boolean;
}

export const DeferredSection: React.FC<DeferredSectionProps> = ({
  id,
  load,
  componentProps,
  minHeight = 560,
  forceLoad = false,
}) => {
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const isHashTarget = () => {
    if (typeof window === 'undefined') return false;
    const hash = window.location.hash.toLowerCase().replace('#', '');
    if (!hash) return false;
    if (hash === id.toLowerCase()) return true;
    if (id === 'projects' && hash.startsWith('project-')) return true;
    return false;
  };

  const [shouldLoad, setShouldLoad] = useState(() => forceLoad || isHashTarget());
  const [LoadedComponent, setLoadedComponent] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      if (isHashTarget()) {
        setShouldLoad(true);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [id]);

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
      { rootMargin: '900px 0px' }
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
      id={id}
      aria-hidden="true"
      className="deferred-shell"
      style={{ height: `${minHeight}px` }}
    />
  );
};

export default DeferredSection;
