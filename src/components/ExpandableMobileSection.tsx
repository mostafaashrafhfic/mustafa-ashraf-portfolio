import React, { useState, ReactNode, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface ExpandableMobileSectionProps {
  id?: string;
  targetId?: string;
  title: string;
  description: string;
  children: ReactNode;
  initiallyExpanded?: boolean;
  actionText?: string;
}

export const ExpandableMobileSection: React.FC<ExpandableMobileSectionProps> = ({
  id,
  targetId,
  title,
  description,
  children,
  initiallyExpanded = false,
  actionText,
}) => {
  const [isExpanded, setIsExpanded] = useState(initiallyExpanded);

  useEffect(() => {
    if (!targetId) return;

    const checkAndOpen = (requestedTarget: string) => {
      const clean = requestedTarget.replace('#', '').toLowerCase();
      if (
        clean === targetId.toLowerCase() ||
        (clean === 'radar' && (targetId === 'skills' || targetId === 'techradar'))
      ) {
        setIsExpanded(true);
      }
    };

    const handleHashChange = () => {
      if (window.location.hash) {
        checkAndOpen(window.location.hash);
      }
    };

    const handleCustomOpen = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        checkAndOpen(customEvent.detail);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('open-mobile-section', handleCustomOpen);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('open-mobile-section', handleCustomOpen);
    };
  }, [targetId]);

  return (
    <div className="w-full md:contents" id={id ? `${id}-wrapper` : undefined}>
      <div className="md:hidden px-4 sm:px-6 w-full max-w-7xl mx-auto mb-3 mt-5">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={id ? `${id}-content` : undefined}
          onClick={() => {
            const next = !isExpanded;
            setIsExpanded(next);
            if (next && targetId) {
              window.dispatchEvent(new CustomEvent('open-mobile-section', { detail: targetId }));
            }
          }}
          className="w-full flex flex-col p-4 sm:p-5 rounded-2xl bg-zinc-900/65 border border-zinc-800/90 hover:border-cyan-500/35 text-start active:scale-[0.99] transition-all shadow-sm"
        >
          <div className="w-full flex items-start justify-between gap-3">
            <div className="pe-2">
              <strong className="block font-mono text-sm text-cyan-400 mb-1">{title}</strong>
              <span className="block text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                {description}
              </span>
            </div>
            <div className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-zinc-950 border border-zinc-800 shrink-0 shadow-inner mt-0.5">
              <ChevronDown
                className={`w-4 h-4 text-cyan-400 transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </div>
          </div>
          {actionText && (
            <span className="block w-full text-xs font-mono font-semibold text-emerald-400 mt-3 border-t border-zinc-800/60 pt-2.5">
              {actionText} {isExpanded ? '↑' : '↓'}
            </span>
          )}
        </button>
      </div>

      <div
        id={id ? `${id}-content` : undefined}
        className={`w-full ${!isExpanded ? 'hidden md:block' : 'block'} animate-fadeIn`}
      >
        {children}
      </div>
    </div>
  );
};
