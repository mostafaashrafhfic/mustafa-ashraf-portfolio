import React from 'react';
import { Terminal, Github, Linkedin, ArrowUp, ShieldCheck, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { sendTelegramActionAlert } from '../utils/submissionService';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTerminalMode = () => {
    document.documentElement.classList.toggle('theme-crt-terminal');
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12 text-zinc-500 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Branding & Year */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTerminalMode}
              title="Toggle CRT Terminal Mode"
              aria-label="Toggle CRT Terminal Mode"
              className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400 hover:border-cyan-500/50 hover:bg-zinc-850 transition-colors"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <div>
              <div className="text-zinc-200 font-semibold flex items-center gap-2">
                <span>{language === 'ar' ? '© 2026 مصطفى أشرف' : '© 2026 Mustafa Ashraf'}</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-1.5 py-0.2 rounded hidden sm:inline">
                  {t('footer', 'systemReady', 'SYSTEM READY')}
                </span>
              </div>
              <span className="text-zinc-500 text-[11px]">{t('hero', 'title', PERSONAL_INFO.title)}</span>
            </div>
          </div>

          {/* Center: Notice */}
          <div className="text-center text-zinc-500 text-[11px] flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span>{t('footer', 'notice', 'Production AI Engineering • 100% CI/CD Tested • Cairo (Global Remote)')}</span>
          </div>

          {/* Right: Social & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-9 h-9 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800/80 flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800/80 flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                sendTelegramActionAlert(
                  'فتح الشهادات على Google Drive من الفوتر',
                  PERSONAL_INFO.certificatesUrl
                )
              }
              aria-label="Verified Certificates on Google Drive"
              title="Verified Certificates on Google Drive"
              className="w-9 h-9 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 text-cyan-400 hover:text-cyan-300 border border-zinc-800/80 flex items-center justify-center transition-colors"
            >
              <Award className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top of page"
              className="w-9 h-9 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800/80 flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
