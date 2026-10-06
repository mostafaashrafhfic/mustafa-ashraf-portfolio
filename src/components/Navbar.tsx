import React, { useState, useEffect } from 'react';
import { Terminal, Github, Linkedin, FileText, Menu, X, ArrowUpRight, Calendar, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

interface NavbarProps {
  onOpenAiAudit?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAiAudit }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [terminalMode, setTerminalMode] = useState(false);

  // Scroll detection for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-Spy with IntersectionObserver (IMP-13)
  useEffect(() => {
    const sections = ['hero', 'problems', 'services', 'process', 'projects', 'agentic', 'about', 'skills', 'contact'];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveSection(id);
              }
            });
          },
          { rootMargin: '-20% 0px -70% 0px' }
        );
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Lock body scroll when mobile menu is open (IMP-15)
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Terminal Mode Easter Egg Toggle (IMP-22)
  const toggleTerminalMode = () => {
    const nextState = !terminalMode;
    setTerminalMode(nextState);
    if (nextState) {
      document.documentElement.classList.add('theme-crt-terminal');
    } else {
      document.documentElement.classList.remove('theme-crt-terminal');
    }
  };

  const navLinks = [
    { name: 'Problems', href: '#problems', id: 'problems' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Agentic Track', href: '#agentic', id: 'agentic' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/40 py-2.5'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="Mustafa Ashraf Home"
          >
            <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400/80 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.35)] transition-all">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-bold text-zinc-100 tracking-wider group-hover:text-cyan-400 transition-colors">
                MUSTAFA.AI
              </span>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest -mt-1">
                SYSTEMS ENG
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with Scroll-Spy Active Indicator (IMP-13) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-zinc-900/70 p-1 xl:p-1.5 rounded-full border border-zinc-800/80 backdrop-blur-md shadow-inner shadow-black/40">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-2.5 xl:px-3.5 py-1 xl:py-1.5 rounded-full text-[11px] xl:text-xs transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-300 font-semibold bg-cyan-950/60 border border-cyan-800/60 shadow-sm shadow-cyan-950/50'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="absolute -bottom-1 left-2.5 right-2.5 xl:left-3 xl:right-3 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Terminal Mode Toggle Button (IMP-22) */}
            <button
              onClick={toggleTerminalMode}
              title="Toggle CRT Terminal Mode (Hacker Easter Egg)"
              aria-label="Toggle CRT Terminal Mode"
              className={`px-2.5 py-1.5 rounded-lg border transition-all text-xs font-mono flex items-center gap-1.5 ${
                terminalMode
                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-400 shadow-md shadow-emerald-950/50'
                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px]">{terminalMode ? 'CRT ON' : 'CRT'}</span>
            </button>

            {/* AI Audit Modal Trigger (IMP-47) */}
            {onOpenAiAudit && (
              <button
                onClick={onOpenAiAudit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-cyan-300 bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-800/70 rounded-lg transition-colors"
                title="Run Interactive AI Readiness Audit"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI Audit</span>
              </button>
            )}

            {/* Resume Button */}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Mustafa-Ashraf-Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/80 rounded-lg transition-colors"
              aria-label="Download Resume"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Resume</span>
            </a>

            {/* Direct Discovery Call CTA (IMP-37) */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 border border-cyan-300 rounded-lg shadow-sm shadow-cyan-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Call</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTerminalMode}
              aria-label="Toggle CRT Terminal Mode"
              className="p-2 text-zinc-400 hover:text-zinc-200 bg-zinc-900 border border-zinc-800 rounded-lg"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-zinc-400 hover:text-white rounded-lg bg-zinc-900 border border-zinc-800"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Glassmorphic Slide-over Mobile Drawer (IMP-15) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop Blur */}
          <div
            className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Container */}
          <div className="fixed top-0 right-0 bottom-0 w-4/5 max-w-xs bg-zinc-900/95 border-l border-zinc-800/80 p-5 sm:p-6 flex flex-col justify-between shadow-2xl backdrop-blur-xl overflow-y-auto">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-5 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-cyan-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-zinc-100 text-sm">Navigation</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-zinc-800/80 hover:bg-zinc-700"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-4 space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 font-semibold'
                          : 'text-zinc-300 hover:text-white hover:bg-zinc-800/60'
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer Actions */}
            <div className="pt-4 border-t border-zinc-800 space-y-2.5">
              {onOpenAiAudit && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAiAudit();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Readiness Audit</span>
                </button>
              )}

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Discovery Call</span>
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Mustafa-Ashraf-Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-medium text-xs text-zinc-300 bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700 transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                <span>Resume (PDF)</span>
              </a>

              <div className="flex items-center justify-center gap-3 pt-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-zinc-400 hover:text-white bg-zinc-800/80 rounded-lg"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-zinc-400 hover:text-white bg-zinc-800/80 rounded-lg"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
