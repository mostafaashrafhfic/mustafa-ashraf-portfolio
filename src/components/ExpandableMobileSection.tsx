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

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === targetId || (hash === 'radar' && targetId === 'skills')) {
        setIsExpanded(true);
        // Add a slight delay to allow rendering before scrolling
        setTimeout(() => {
          const el = document.getElementById(targetId) || document.getElementById(id ? `${id}-wrapper` : '');
          if (el) {
            // Adjust scroll position slightly to account for fixed headers
            const y = el.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 150);
      }
    };

    // Check on mount
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [targetId, id]);
  
  return (
    <div className="w-full md:contents" id={id ? `${id}-wrapper` : undefined}>
      <div className="md:hidden px-4 sm:px-6 w-full max-w-7xl mx-auto mb-4 mt-6">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={id ? `${id}-content` : undefined}
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex flex-col p-4 sm:p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 text-left active:scale-[0.985] transition-all shadow-sm"
        >
          <div className="w-full flex items-start justify-between">
            <div className="pr-4">
              <strong className="block font-mono text-[13px] text-cyan-400 mb-1.5 tracking-tight">{title}</strong>
              <span className="block text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed mb-2">{description}</span>
            </div>
            <div className="p-2 rounded-full bg-zinc-950 border border-zinc-800 shrink-0 shadow-inner mt-1">
              <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </div>
          </div>
          {actionText && (
            <span className="block w-full text-xs font-mono font-semibold text-emerald-400 mt-2 border-t border-zinc-800/60 pt-3">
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
