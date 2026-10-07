import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsBanner } from './components/MetricsBanner';
import { ProblemsSolved } from './components/ProblemsSolved';
import { Services } from './components/Services';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Projects } from './components/Projects';
import { AgenticTrack } from './components/AgenticTrack';
import { About } from './components/About';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AiAuditModal } from './components/AiAuditModal';
import { BriefGeneratorModal } from './components/BriefGeneratorModal';

export const AppContent: React.FC = () => {
  const { language } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isAiAuditOpen, setIsAiAuditOpen] = useState(false);
  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [contactInitialMessage, setContactInitialMessage] = useState('');
  const [selectedService, setSelectedService] = useState('Build Custom AI / Clinical RAG System');
  const [showMobileCta, setShowMobileCta] = useState(false);

  // Top Reading Scroll Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }

      const scrollY = window.scrollY;
      const contactSection = document.getElementById('contact');
      const contactTop = contactSection ? contactSection.offsetTop - 500 : 999999;
      
      // Show mobile CTA after hero (> 450px), hide when near contact
      if (scrollY > 450 && scrollY < contactTop) {
        setShowMobileCta(true);
      } else {
        setShowMobileCta(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ambient Cursor Spotlight Glow
  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setMousePos({ x: e.clientX, y: e.clientY });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Top Reading Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-cyan-500 via-cyan-400 to-emerald-400 z-50 pointer-events-none transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* Ambient Cursor Spotlight Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.05), transparent 80%)`,
        }}
      />

      {/* Navigation */}
      <Navbar onOpenAiAudit={() => setIsAiAuditOpen(false)} />

      {/* Main Experience Stream - Logical Narrative Order */}
      <main className="flex-1">
        {/* 01: Hero (Who am I & High-level value) */}
        <Hero />

        {/* 02: Problems Solved (Diagnostics) */}
        <ProblemsSolved />

        {/* 03: Selected Work (Projects & Empirical Visuals) */}
        <Projects />

        {/* 04: Live Agentic System (Flagship Chef AI DAG & Simulation) */}
        <AgenticTrack />

        {/* 05: Commercial Services & Engagements */}
        <Services onSelectService={handleSelectService} />

        {/* 06: Engineering Process Timeline */}
        <ProcessTimeline />

        {/* 07: Proof & Quantitative Metrics */}
        <MetricsBanner />

        {/* 08: Technology Stack & Architecture Radar */}
        <SkillsMatrix />

        {/* 09: The Engineering Narrative & Proof Matrix */}
        <About />

        {/* 10: Production Consultation & Written Guarantee */}
        <Contact
          onOpenBriefGenerator={() => setIsBriefOpen(true)}
          externalMessage={contactInitialMessage}
          selectedService={selectedService}
        />
      </main>

      {/* Persistent Slim Mobile CTA Rail (Mobile First) */}
      <div
        className={`fixed bottom-3 left-3 right-3 z-40 md:hidden transition-all duration-300 transform ${
          showMobileCta ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-zinc-900/95 backdrop-blur-md border border-cyan-500/40 rounded-2xl p-2 px-3.5 shadow-xl shadow-cyan-950/40 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-zinc-300 font-medium">
              {language === 'ar' ? 'متاح للتعاقد Q4' : 'AVAILABLE FOR Q4'}
            </span>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-sm"
          >
            <span>{language === 'ar' ? 'بدء مشروع' : 'START PROJECT'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* Global Interactive Modals */}
      <AiAuditModal
        isOpen={isAiAuditOpen}
        onClose={() => setIsAiAuditOpen(false)}
        onApplyAuditToContact={(auditSummary) => setContactInitialMessage(auditSummary)}
      />

      <BriefGeneratorModal
        isOpen={isBriefOpen}
        onClose={() => setIsBriefOpen(false)}
        onApplyBriefToContact={(briefText) => setContactInitialMessage(briefText)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;

