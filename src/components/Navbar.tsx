import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Terminal,
  Menu,
  X,
  FileText,
  Calendar,
  Sparkles,
  Github,
  Linkedin,
  Award,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { sendTelegramActionAlert } from '../utils/submissionService';

interface NavbarProps {
  onOpenAiAudit?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAiAudit }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [terminalMode, setTerminalMode] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll detection for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-Spy with IntersectionObserver
  useEffect(() => {
    const sections = ['hero', 'problems', 'projects', 'agentic', 'services', 'process', 'proof', 'radar', 'about', 'contact'];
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

  // Lock body scroll when mobile menu is open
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

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  };

  // Terminal Mode Easter Egg Toggle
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
    { name: t('nav', 'problems', 'Problems'), href: '#problems', id: 'problems' },
    { name: t('nav', 'projects', 'Selected Work'), href: '#projects', id: 'projects' },
    { name: t('nav', 'agentic', 'Live DAG'), href: '#agentic', id: 'agentic' },
    { name: t('nav', 'services', 'Services'), href: '#services', id: 'services' },
    { name: t('nav', 'process', 'Process'), href: '#process', id: 'process' },
    { name: t('nav', 'proof', 'Proof'), href: '#proof', id: 'proof' },
    { name: t('nav', 'radar', 'Tech Radar'), href: '#radar', id: 'radar' },
    { name: t('nav', 'about', 'About'), href: '#about', id: 'about' },
    { name: t('nav', 'contact', 'Contact'), href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/40 py-2.5'
          : 'bg-transparent py-3.5 sm:py-5'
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

          {/* Desktop Navigation Links with Scroll-Spy Active Indicator */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-zinc-900/70 p-1 xl:p-1.5 rounded-full border border-zinc-800/80 backdrop-blur-md shadow-inner shadow-black/40">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-2.5 xl:px-3 py-1 rounded-full text-[11px] xl:text-xs transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-300 font-semibold bg-cyan-950/60 border border-cyan-800/60 shadow-sm shadow-cyan-950/50'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="absolute -bottom-1 left-2.5 right-2.5 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Terminal Mode Toggle Button */}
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
              <span className="text-[10px]">{terminalMode ? t('nav', 'crtOn', 'CRT ON') : t('nav', 'crtOff', 'CRT')}</span>
            </button>

            {/* Language Toggle: Exactly 2 characters (AR / EN) */}
            <button
              onClick={toggleLanguage}
              title={language === 'en' ? 'التحويل للعربية' : 'Switch to English'}
              aria-label="Toggle Language"
              className="px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 hover:border-cyan-500/50 text-cyan-400 hover:text-cyan-300 font-mono text-xs font-bold transition-all select-none"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>

            {/* GitHub Direct Link Button */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-500 rounded-lg transition-colors"
              title="Inspect Mustafa's GitHub Repositories"
              aria-label="Mustafa Ashraf on GitHub"
            >
              <Github className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden xl:inline">GitHub</span>
            </a>

            {/* Resume Button */}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Mustafa-Ashraf-Resume.pdf"
              onClick={() =>
                sendTelegramActionAlert(
                  'تحميل / فتح السيرة الذاتية (CV / Resume)',
                  PERSONAL_INFO.resumeUrl
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/80 rounded-lg transition-colors"
              aria-label="Download Resume"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('nav', 'resume', 'Resume')}</span>
            </a>

            {/* Certificates Button (Wide Screens) */}
            <a
              href={PERSONAL_INFO.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                sendTelegramActionAlert(
                  'فتح الشهادات على Google Drive (Navbar)',
                  PERSONAL_INFO.certificatesUrl
                )
              }
              className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/80 rounded-lg transition-colors"
              aria-label="View Certificates on Google Drive"
            >
              <Award className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('nav', 'certificates', 'Certificates')}</span>
            </a>

            {/* Direct Discovery Call CTA */}
            <a
              href="#contact"
              onClick={() =>
                sendTelegramActionAlert(
                  'الضغط على Book Call في الـ Navbar',
                  'Section 09 Contact'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 border border-cyan-300 rounded-lg shadow-sm shadow-cyan-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('nav', 'bookCall', 'Book Call')}</span>
            </a>
          </div>

          {/* Mobile Menu Actions (44x44px minimum tap targets) */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Language Toggle: Exactly 2 characters (AR / EN) */}
            <button
              onClick={toggleLanguage}
              aria-label="Toggle Language"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center font-mono text-xs font-bold text-cyan-400 bg-zinc-900/90 border border-zinc-800 rounded-xl active:scale-95 transition-all select-none"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>

            <button
              onClick={toggleTerminalMode}
              aria-label="Toggle CRT Terminal Mode"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-zinc-400 hover:text-zinc-200 bg-zinc-900/90 border border-zinc-800 rounded-xl"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
            </button>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-zinc-300 hover:text-white rounded-xl bg-zinc-900/90 border border-zinc-800 active:scale-95 transition-all"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-cyan-400" />
              ) : (
                <Menu className="w-5 h-5 text-zinc-200" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Slide-over Mobile Drawer (Rendered via Portal to break out of containing blocks) */}
      {mounted && mobileMenuOpen && createPortal(
        <div
          className="fixed inset-0 z-[9999] lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop Blur */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Container */}
          <div className="relative z-10 w-[85%] max-w-[320px] h-full bg-zinc-950 border-l border-zinc-800/90 p-5 sm:p-6 flex flex-col justify-between shadow-2xl shadow-black overflow-y-auto">
            <div>
              {/* Drawer Header with 44px close target */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-zinc-100 text-sm">MUSTAFA.AI</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-xl text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-700"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links with 44px tap targets */}
              <nav className="mt-4 space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 font-semibold'
                          : 'text-zinc-300 hover:text-white hover:bg-zinc-900/80'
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
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800/80 hover:bg-cyan-900/60 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>AI Readiness Audit</span>
                </button>
              )}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  sendTelegramActionAlert(
                    'الضغط على Start a Project في قائمة الموبايل',
                    'Mobile Drawer #contact'
                  );
                  handleNavClick('#contact');
                }}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
              >
                <Calendar className="w-4 h-4" />
                <span>{t('nav', 'startProject', 'Start a Project / Book Call')}</span>
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Mustafa-Ashraf-Resume.pdf"
                onClick={() =>
                  sendTelegramActionAlert(
                    'تحميل / فتح السيرة الذاتية (قائمة الموبايل)',
                    PERSONAL_INFO.resumeUrl
                  )
                }
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-all"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>{t('nav', 'resume', 'Resume')} (PDF)</span>
              </a>

              <a
                href={PERSONAL_INFO.certificatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  sendTelegramActionAlert(
                    'فتح الشهادات على Google Drive (قائمة الموبايل)',
                    PERSONAL_INFO.certificatesUrl
                  )
                }
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs text-cyan-300 bg-cyan-950/40 hover:bg-cyan-950/70 border border-cyan-800/60 transition-all"
              >
                <Award className="w-4 h-4 text-cyan-400" />
                <span>{t('nav', 'certificates', 'Certificates')} (Drive)</span>
              </a>

              <div className="flex items-center justify-center gap-3 pt-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-xl transition-colors"
                  aria-label="Mustafa Ashraf on GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-xl transition-colors"
                  aria-label="Mustafa Ashraf on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
};

export default Navbar;
