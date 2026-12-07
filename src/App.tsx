// Root portfolio application mounting either the dedicated local /studio cockpit or the 6 crisp unified EN/AR sections.

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PortfolioConfigProvider, usePortfolioConfig } from './context/PortfolioConfigContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { DeferredSection } from './components/DeferredSection';

const AiAuditModal = React.lazy(() =>
  import('./components/AiAuditModal').then((module) => ({ default: module.AiAuditModal }))
);
const BriefGeneratorModal = React.lazy(() =>
  import('./components/BriefGeneratorModal').then((module) => ({
    default: module.BriefGeneratorModal,
  }))
);
const CommandPalette = React.lazy(() =>
  import('./components/CommandPalette').then((module) => ({ default: module.CommandPalette }))
);
const PortfolioStudioDashboard = React.lazy(() =>
  import('./components/PortfolioStudioDashboard').then((module) => ({
    default: module.PortfolioStudioDashboard,
  }))
);

const loadProjects = () => import('./components/Projects');
const loadArchitecture = () =>
  import('./components/ArchitectureInspector').then((module) => ({
    default: module.ArchitectureInspector,
  }));
const loadCapabilities = () =>
  import('./components/CapabilitiesSection').then((module) => ({
    default: module.CapabilitiesSection,
  }));
const loadEngagements = () =>
  import('./components/EngagementsSection').then((module) => ({
    default: module.EngagementsSection,
  }));
const loadContact = () =>
  import('./components/Contact').then((module) => ({ default: module.Contact }));

export const AppContent: React.FC = () => {
  const { language } = useLanguage();
  const { config, isStudioOpen, isStudioRoute } = usePortfolioConfig();
  const studioActive = Boolean(isStudioOpen || isStudioRoute);

  const [isAiAuditOpen, setIsAiAuditOpen] = useState(false);
  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [contactInitialMessage, setContactInitialMessage] = useState('');
  const [selectedService, setSelectedService] = useState('Build Custom AI / Clinical RAG System');
  const spotlightRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette (active on public portfolio view)
  useEffect(() => {
    if (studioActive) return;
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [studioActive]);

  // Reading progress indicator
  useEffect(() => {
    if (studioActive) return;

    let totalScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const refreshTotalScroll = () => {
      totalScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const updateProgress = () => {
      const clamped =
        totalScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${clamped / 100})`;
        progressRef.current.setAttribute('aria-valuenow', String(Math.round(clamped)));
      }
    };

    const handleResize = () => {
      refreshTotalScroll();
      updateProgress();
    };

    refreshTotalScroll();
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      refreshTotalScroll();
      updateProgress();
    });
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
    };
  }, [studioActive]);

  // Subtle ambient cursor spotlight on desktop pointers only
  useEffect(() => {
    if (studioActive) return;
    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 768px) and (hover: hover)').matches;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || !config.settings.enableAmbientMotion || prefersReduced) return;

    let frame = 0;
    const handleMouseMove = (event: MouseEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.background = `radial-gradient(620px circle at ${event.clientX}px ${event.clientY}px, rgba(6, 182, 212, 0.045), transparent 80%)`;
        }
        frame = 0;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [studioActive, config.settings.enableAmbientMotion]);

  // Dedicated full-screen /studio workspace without mounting heavy deferred public sections underneath
  if (studioActive) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-cyan-500/25 selection:text-cyan-200">
        <Suspense
          fallback={
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center font-mono text-xs text-cyan-400">
              {language === 'ar' ? 'جاري فتح استوديو البورتفوليو...' : 'Loading Portfolio Studio...'}
            </div>
          }
        >
          <PortfolioStudioDashboard />
        </Suspense>
      </div>
    );
  }

  const handleSelectService = (service: string, initialMessage?: string) => {
    setSelectedService(service);
    if (initialMessage) {
      setContactInitialMessage(initialMessage);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const y = contactEl.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-cyan-500/25 selection:text-cyan-200">
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-cyan-400 focus:text-zinc-950 focus:font-semibold focus:text-xs"
      >
        {language === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      {/* Reading Progress Bar */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left rtl:origin-right scale-x-0 bg-cyan-400 z-[60] pointer-events-none"
        role="progressbar"
        aria-valuenow={0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={language === 'ar' ? 'تقدم التصفح' : 'Reading progress'}
      />

      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
        aria-hidden="true"
      />

      {/* Top Navigation */}
      <Navbar
        onOpenAiAudit={() => setIsAiAuditOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Unified Desktop & Mobile 6-Section Engineering Flow */}
      <main id="main-content" className="flex-1 w-full">
        {/* Section 1: Lens-Adaptive Hero */}
        <Hero onOpenAiAudit={() => setIsAiAuditOpen(true)} />

        {/* Section 2: Rule-of-3 Spotlight Trio + Full Arsenal Drawer */}
        <div id="work" className="w-full">
          <DeferredSection
            id="work"
            aliases={['projects', 'arsenal']}
            load={loadProjects}
            minHeight={880}
          />
        </div>

        {/* Section 3: Unified 3-Tab Architecture & Telemetry Inspector */}
        <div id="architecture" className="w-full">
          <DeferredSection
            id="architecture"
            aliases={['agentic']}
            load={loadArchitecture}
            minHeight={720}
          />
        </div>

        {/* Section 4: Production Failure Modes & Verifiable Stack */}
        <div id="capabilities" className="w-full">
          <DeferredSection
            id="capabilities"
            aliases={['problems', 'skills', 'radar']}
            load={loadCapabilities}
            minHeight={780}
          />
        </div>

        {/* Section 5: Engagements, 30-Day Delivery Sprint & Verified Credentials */}
        <div id="engagements" className="w-full">
          <DeferredSection
            id="engagements"
            aliases={['services', 'process', 'about', 'credentials']}
            load={loadEngagements}
            minHeight={880}
            componentProps={{
              onSelectService: handleSelectService,
              onOpenAiAudit: () => setIsAiAuditOpen(true),
            }}
          />
        </div>

        {/* Section 6: Frictionless Direct Contact & 30-Day Production Warranty */}
        <div id="contact" className="w-full">
          <DeferredSection
            id="contact"
            load={loadContact}
            minHeight={820}
            componentProps={{
              onOpenBriefGenerator: () => setIsBriefOpen(true),
              externalMessage: contactInitialMessage,
              selectedService,
            }}
          />
        </div>
      </main>

      <Footer />

      {isAiAuditOpen && (
        <Suspense fallback={null}>
          <AiAuditModal
            isOpen
            onClose={() => setIsAiAuditOpen(false)}
            onApplyAuditToContact={(auditSummary) => {
              setContactInitialMessage(auditSummary);
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </Suspense>
      )}

      {isBriefOpen && (
        <Suspense fallback={null}>
          <BriefGeneratorModal
            isOpen
            onClose={() => setIsBriefOpen(false)}
            onApplyBriefToContact={(briefText) => {
              setContactInitialMessage(briefText);
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </Suspense>
      )}

      {isCommandPaletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen
            onClose={() => setIsCommandPaletteOpen(false)}
            onOpenAiAudit={() => setIsAiAuditOpen(true)}
            onOpenBrief={() => setIsBriefOpen(true)}
          />
        </Suspense>
      )}
    </div>
  );
};

export const App: React.FC = () => (
  <LanguageProvider>
    <PortfolioConfigProvider>
      <AppContent />
    </PortfolioConfigProvider>
  </LanguageProvider>
);

export default App;
