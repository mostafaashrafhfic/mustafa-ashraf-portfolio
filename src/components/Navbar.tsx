// Streamlined top navigation bar for the 6 crisp engineering sections.

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Terminal,
  Menu,
  X,
  FileText,
  Calendar,
  Github,
  Linkedin,
  Award,
  Search,
  Sliders,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { sendTelegramActionAlert } from '../utils/submissionService';

interface NavbarProps {
  onOpenAiAudit?: () => void;
  onOpenCommandPalette?: () => void;
  onOpenArsenal?: () => void;
}

const NAV_SECTION_IDS = [
  'hero',
  'work',
  'architecture',
  'capabilities',
  'engagements',
  'contact',
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const isAr = language === 'ar';
  const { config, isLocalStudioAllowed, setIsStudioOpen, hasUnsavedLocalDraft } = usePortfolioConfig();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const drawerPanelRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(mobileMenuOpen, drawerPanelRef, () => setMobileMenuOpen(false));

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Accurate scroll-position spy across dynamically mounted / lazy sections
  useEffect(() => {
    let rafId = 0;
    const syncActiveSection = () => {
      const offsetTop = 148;
      let current: string = NAV_SECTION_IDS[0];
      for (const id of NAV_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offsetTop) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    const handleScrollSpy = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncActiveSection);
    };

    syncActiveSection();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    window.addEventListener('resize', handleScrollSpy, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleScrollSpy) : null;
    resizeObserver?.observe(document.documentElement);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollSpy);
      window.removeEventListener('resize', handleScrollSpy);
      resizeObserver?.disconnect();
    };
  }, []);

  const navigateToSection = (href: string) => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
    const id = href.replace('#', '');
    setActiveSection(id);
    window.dispatchEvent(new CustomEvent('portfolio:mount-all'));
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}${href}`
    );

    const alignScroll = (behavior: ScrollBehavior) => {
      const element = document.getElementById(id);
      if (element) {
        const y = element.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: Math.max(0, y), behavior });
      }
    };

    alignScroll('smooth');
    window.setTimeout(() => alignScroll('smooth'), 160);
  };

  const navLinks = [
    { name: t('nav', 'work', isAr ? 'الأعمال' : 'Work'), href: '#work', id: 'work' },
    {
      name: t('nav', 'architecture', isAr ? 'المعمارية' : 'Architecture'),
      href: '#architecture',
      id: 'architecture',
    },
    {
      name: t('nav', 'capabilities', isAr ? 'القدرات' : 'Capabilities'),
      href: '#capabilities',
      id: 'capabilities',
    },
    {
      name: t('nav', 'engagements', isAr ? 'التعاقد والخبرة' : 'Engagements'),
      href: '#engagements',
      id: 'engagements',
    },
    { name: t('nav', 'contact', isAr ? 'تواصل' : 'Contact'), href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 pt-[env(safe-area-inset-top)] ${
        scrolled
          ? 'bg-zinc-950/92 backdrop-blur-md border-b border-zinc-800/85 shadow-lg shadow-black/40 py-2'
          : 'bg-zinc-950/75 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none border-b border-zinc-900/60 lg:border-b-0 py-2.5 sm:py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group cursor-pointer shrink-0 min-h-[44px]"
            aria-label={isAr ? 'مصطفى أشرف - الصفحة الرئيسية' : 'Mustafa Ashraf Home'}
          >
            <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400/70 transition-colors">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-start">
              <span
                dir="ltr"
                className="ltr-isolate font-mono text-xs sm:text-sm font-bold text-zinc-100 tracking-wider group-hover:text-cyan-300 transition-colors leading-tight"
              >
                MUSTAFA.AI
              </span>
              <span className="text-[10px] font-mono text-zinc-400 leading-tight">
                {isAr ? 'هندسة أنظمة AI' : 'SYSTEMS ENG'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links — 5 Crisp Section Anchors */}
          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary Navigation'}
            className="hidden lg:flex items-center gap-1 bg-zinc-900/85 p-1 rounded-full border border-zinc-800/90 backdrop-blur-md"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(link.href);
                  }}
                  className={`relative whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs transition-all duration-150 ${
                    isActive
                      ? 'text-cyan-300 font-semibold bg-cyan-950/75 border border-cyan-800/70'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/60 border border-transparent'
                  }`}
                >
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Action Bar: Ctrl+K, EN/AR, Local DEV Studio, Resume, Primary CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {isLocalStudioAllowed && (
              <button
                type="button"
                onClick={() => setIsStudioOpen(true)}
                title={isAr ? 'فتح لوحة إدارة المشاريع والتعديل (محلي فقط — Ctrl+Shift+E)' : 'Open Developer Studio (/studio — Localhost Only)'}
                aria-label={isAr ? 'فتح لوحة المطور' : 'Open Developer Studio'}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-amber-500/40 bg-amber-950/35 hover:bg-amber-950/60 hover:border-amber-400/70 text-amber-200 hover:text-white text-xs font-mono transition-colors whitespace-nowrap"
              >
                <Sliders className="w-3.5 h-3.5 text-amber-300" />
                <span>{isAr ? 'لوحة المطور' : 'DEV Studio'}</span>
                {hasUnsavedLocalDraft && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
                )}
              </button>
            )}
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                title={isAr ? 'لوحة الأوامر والبحث السريع (Ctrl+K)' : 'Quick Command Palette (Ctrl+K)'}
                aria-label={isAr ? 'فتح لوحة الأوامر السريعة' : 'Open Command Palette'}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-mono transition-colors whitespace-nowrap"
              >
                <Search className="w-3.5 h-3.5 text-cyan-400" />
                <kbd
                  dir="ltr"
                  className="ltr-isolate text-[10px] text-zinc-400 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-800"
                >
                  Ctrl K
                </kbd>
              </button>
            )}

            <button
              type="button"
              onClick={toggleLanguage}
              title={language === 'en' ? 'التحويل للعربية' : 'Switch to English'}
              aria-label={language === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
              className="min-h-[38px] min-w-[42px] px-2.5 py-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800 hover:border-cyan-500/50 text-cyan-400 hover:text-cyan-300 font-mono text-xs font-bold transition-colors select-none whitespace-nowrap"
            >
              {language === 'en' ? 'عربي' : 'EN'}
            </button>

            <a
              href={config.contact.resumeUrl || PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Mustafa-Ashraf-Resume.pdf"
              onClick={() =>
                sendTelegramActionAlert(
                  'Resume Download',
                  config.contact.resumeUrl || PERSONAL_INFO.resumeUrl
                )
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-zinc-200 hover:text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('nav', 'resume', 'Resume')}</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('#contact');
              }}
              className="cta-sheen min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('nav', 'bookCall', 'Start Project')}</span>
            </a>
          </div>

          {/* Mobile & Tablet Header Actions (>= 44x44px tap targets) */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label={isAr ? 'البحث السريع ولوحة الأوامر' : 'Quick Search & Commands'}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-cyan-400 bg-zinc-900/90 border border-zinc-800 active:scale-95 transition-transform"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === 'en' ? 'التحويل للعربية' : 'Switch to English'}
              className="min-h-[44px] min-w-[44px] px-2.5 flex items-center justify-center font-mono text-xs font-bold text-cyan-400 bg-zinc-900/90 border border-zinc-800 rounded-xl active:scale-95 transition-transform select-none"
            >
              {language === 'en' ? 'عربي' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-zinc-200 hover:text-white rounded-xl bg-zinc-900/90 border border-zinc-800 active:scale-95 transition-transform"
              aria-label={
                mobileMenuOpen
                  ? isAr
                    ? 'إغلاق القائمة'
                    : 'Close Menu'
                  : isAr
                  ? 'فتح القائمة'
                  : 'Open Menu'
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Slide-over Drawer (Portal) */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] lg:hidden flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'قائمة التنقل' : 'Navigation Menu'}
          >
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-200"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <div
              ref={drawerPanelRef}
              className="relative z-10 w-[86%] max-w-[340px] h-full bg-zinc-950 border-s border-zinc-800/90 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col justify-between shadow-2xl shadow-black overflow-y-auto overscroll-contain"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400">
                      <Terminal className="w-4 h-4" />
                    </div>
                    <span
                      dir="ltr"
                      className="ltr-isolate font-mono font-bold text-zinc-100 text-sm"
                    >
                      MUSTAFA.AI
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-xl text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800"
                    aria-label={isAr ? 'إغلاق القائمة' : 'Close Navigation Menu'}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-4 space-y-1.5">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToSection(link.href);
                        }}
                        className={`min-h-[46px] flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 font-semibold'
                            : 'text-zinc-300 hover:text-white hover:bg-zinc-900/80 border border-transparent'
                        }`}
                      >
                        {link.name}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 mt-4 border-t border-zinc-800 space-y-2.5">
                {isLocalStudioAllowed && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsStudioOpen(true);
                    }}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold text-amber-200 bg-amber-950/40 hover:bg-amber-950/70 border border-amber-500/40 transition-colors"
                  >
                    <Sliders className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{isAr ? 'فتح لوحة المطور (إدارة المشاريع)' : 'Open DEV Studio (/studio)'}</span>
                  </button>
                )}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('#contact');
                  }}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t('nav', 'startProject', 'Start a Project / Book Call')}</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={config.contact.resumeUrl || PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Mustafa-Ashraf-Resume.pdf"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-medium text-xs text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{t('nav', 'resume', 'Resume')}</span>
                  </a>

                  <a
                    href={config.contact.certificatesUrl || PERSONAL_INFO.certificatesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-medium text-xs text-cyan-300 bg-cyan-950/40 hover:bg-cyan-950/70 border border-cyan-800/60 transition-colors"
                  >
                    <Award className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{t('nav', 'certificates', 'Certificates')}</span>
                  </a>
                </div>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <a
                    href={config.contact.github || PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-xl transition-colors"
                    aria-label="Mustafa Ashraf on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={config.contact.linkedin || PERSONAL_INFO.linkedin}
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
