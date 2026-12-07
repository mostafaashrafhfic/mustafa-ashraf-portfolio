// Clean engineering footer with production-gated localhost Studio trigger and zero CRT button clutter.

import React from 'react';
import { Terminal, Github, Linkedin, ArrowUp, Award, Sliders } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config, setIsStudioOpen, hasUnsavedLocalDraft, isLocalStudioAllowed } =
    usePortfolioConfig();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-10 text-zinc-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-start">
            <div className="w-10 h-10 rounded-xl border border-zinc-800 bg-zinc-900 text-cyan-400 flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="text-zinc-100 font-semibold flex items-center gap-2">
                <span>
                  {isAr
                    ? `© 2026 ${config.hero.nameAr || 'مصطفى أشرف'}`
                    : `© 2026 ${config.hero.nameEn || 'Mustafa Ashraf'}`}
                </span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded hidden sm:inline">
                  {t('footer', 'systemReady', 'VERIFIED BUILD')}
                </span>
              </div>
              <span className="text-zinc-400 text-[11px] font-sans block mt-0.5">
                {isAr ? config.hero.titleAr : config.hero.titleEn || PERSONAL_INFO.title}
              </span>
            </div>
          </div>

          <div className="text-center text-zinc-400 text-[11px] font-sans flex flex-wrap items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span>
              {t(
                'footer',
                'notice',
                'Production AI & Systems Engineering • Automated CI Tests • Cairo & Global Remote'
              )}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {isLocalStudioAllowed && (
              <button
                type="button"
                onClick={() => setIsStudioOpen(true)}
                title={
                  isAr
                    ? 'فتح استوديو الإدارة المحلي (/studio • Ctrl+Shift+E)'
                    : 'Open Local Portfolio Studio (/studio • Ctrl+Shift+E)'
                }
                aria-label={isAr ? 'استوديو إدارة البورتفوليو' : 'Open Portfolio Studio'}
                className="min-h-[44px] px-3 rounded-xl bg-zinc-900/85 hover:bg-zinc-800 text-zinc-300 hover:text-cyan-300 border border-zinc-800 hover:border-cyan-500/40 flex items-center gap-1.5 transition-colors relative"
              >
                <Sliders className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="text-[11px]">{isAr ? 'الاستوديو' : 'Studio'}</span>
                {hasUnsavedLocalDraft && (
                  <span className="w-2 h-2 rounded-full bg-amber-400" title="Local draft active" />
                )}
              </button>
            )}

            <a
              href={config.contact.github || PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-zinc-900/75 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={config.contact.linkedin || PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-zinc-900/75 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={config.contact.certificatesUrl || PERSONAL_INFO.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={isAr ? 'الشهادات المعتمدة على Google Drive' : 'Verified Certificates on Google Drive'}
              title={isAr ? 'الشهادات المعتمدة' : 'Verified Certificates'}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-zinc-900/75 hover:bg-zinc-800 text-cyan-400 hover:text-cyan-300 border border-zinc-800 flex items-center justify-center transition-colors"
            >
              <Award className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={isAr ? 'العودة إلى أعلى الصفحة' : 'Scroll to top of page'}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-zinc-900/75 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
