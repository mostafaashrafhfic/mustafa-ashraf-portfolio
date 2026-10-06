import React, { useEffect, useState } from 'react';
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

export const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isAiAuditOpen, setIsAiAuditOpen] = useState(false);
  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [contactInitialMessage, setContactInitialMessage] = useState('');

  // Top Reading Scroll Progress Bar (IMP-30)
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ambient Cursor Spotlight Glow (IMP-16)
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

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Top Reading Scroll Progress Bar (IMP-30) */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-cyan-500 via-cyan-400 to-emerald-400 z-50 pointer-events-none transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* Ambient Cursor Spotlight Glow (IMP-16) */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.05), transparent 80%)`,
        }}
      />

      {/* Navigation */}
      <Navbar onOpenAiAudit={() => setIsAiAuditOpen(true)} />

      {/* Main Experience Stream */}
      <main className="flex-1">
        <Hero />
        <MetricsBanner />
        <ProblemsSolved />
        <Services />
        <ProcessTimeline />
        <Projects />
        <AgenticTrack />
        <About />
        <SkillsMatrix />
        <Contact
          onOpenBriefGenerator={() => setIsBriefOpen(true)}
          externalMessage={contactInitialMessage}
        />
      </main>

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

export default App;
