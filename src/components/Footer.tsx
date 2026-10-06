import React from 'react';
import { Terminal, Github, Linkedin, ArrowUp, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export const Footer: React.FC = () => {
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
          {/* Left: Branding */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTerminalMode}
              title="Toggle CRT Terminal Mode"
              className="w-7 h-7 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400 hover:border-cyan-500/50 transition-colors"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <div>
              <span className="text-zinc-200 font-semibold">{PERSONAL_INFO.name}</span>
              <span className="text-zinc-600 mx-2">|</span>
              <span className="text-zinc-400">{PERSONAL_INFO.title}</span>
            </div>
          </div>

          {/* Center: Notice */}
          <div className="text-center text-zinc-500 text-[10px] sm:text-[11px] flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span>Production Architecture • 100% CI/CD Tested • Cairo (Remote-Ready)</span>
          </div>

          {/* Right: Social & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top of page"
              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
