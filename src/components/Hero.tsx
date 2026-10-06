import React, { useRef, useState, useEffect } from 'react';
import { ArrowDown, FileText, Github, Sparkles, CheckCircle2, ShieldCheck, Terminal, UserCheck, Briefcase, Code } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const handleSelectPersona = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Respect user's reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-zinc-950">
      {/* Background Video Pipeline (IMP-01: WebM prioritized, WebP poster) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/assets/06_hero_video/hero-poster.webp"
          onLoadedData={() => setVideoLoaded(true)}
          className={`w-full h-full object-cover object-center transition-opacity duration-1000 scale-105 pointer-events-none ${
            videoLoaded ? 'opacity-50' : 'opacity-25'
          }`}
        >
          <source src="/assets/06_hero_video/hero-background-mobile.mp4" type="video/mp4" media="(max-width: 768px)" />
          <source src="/assets/06_hero_video/hero-background.webm" type="video/webm" />
          <source src="/assets/06_hero_video/hero-background-opt.mp4" type="video/mp4" />
        </video>

        {/* Ambient Dark Overlays for Readability & High Contrast (balanced +20% clarity) */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950" />
        <div className="absolute inset-0 bg-radial-gradient opacity-90" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Telemetry Status Capsule (IMP-14) */}
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-zinc-900/85 border border-zinc-800 text-zinc-300 text-[11px] sm:text-xs font-mono mb-6 backdrop-blur-md shadow-sm max-w-full">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-zinc-500">SYSTEM:</span>
          <span className="text-emerald-400 font-semibold tracking-wide">PRODUCTION-READY</span>
          <span className="text-zinc-700 hidden sm:inline">|</span>
          <span className="text-zinc-500 hidden sm:inline">LOCATION:</span>
          <span className="text-zinc-200 hidden sm:inline">CAIRO (REMOTE-READY)</span>
          <span className="text-zinc-700 hidden sm:inline">•</span>
          <span className="text-cyan-400 flex items-center gap-1 font-sans font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Open For Projects
          </span>
        </div>

        {/* Name Heading with Fluid Typography (IMP-19) */}
        <h1 className="heading-hero font-extrabold tracking-tight text-white mb-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-100 to-zinc-400">
            {PERSONAL_INFO.name}
          </span>
        </h1>

        {/* Professional Title & Domain */}
        <p className="text-base sm:text-xl md:text-2xl font-mono text-cyan-400 font-semibold mb-5 tracking-wide">
          {PERSONAL_INFO.title}
        </p>

        {/* Problem-to-Solution Value Proposition (IMP-31) */}
        <p className="max-w-2xl text-base sm:text-lg text-zinc-300 font-normal leading-relaxed mb-8">
          Architecting and scaling{' '}
          <span className="text-cyan-300 font-medium underline decoration-cyan-500/40 underline-offset-4">
            deployed clinical RAG pipelines
          </span>
          , autonomous multi-agent workflows, and high-throughput ML microservices — engineered for verifiable accuracy and zero downtime.
        </p>

        {/* Call to Action Buttons with Restructured Hierarchy (IMP-05) */}
        <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto mb-8">
          {/* Dominant Primary CTA */}
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles className="w-4 h-4 text-zinc-950" />
            <span>Explore Clinical & AI Systems</span>
          </a>

          {/* Secondary Ghost CTA: GitHub */}
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-medium text-sm text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 transition-all hover:-translate-y-0.5"
          >
            <Github className="w-4 h-4 text-zinc-400" />
            <span>GitHub Repos</span>
          </a>

          {/* Secondary Ghost CTA: Resume */}
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Mustafa-Ashraf-Resume.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-medium text-sm text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 transition-all hover:-translate-y-0.5"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Resume (PDF)</span>
          </a>
        </div>

        {/* Multi-Persona Audience Segmenter (IMP-44) */}
        <div className="w-full max-w-2xl mb-10 p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md shadow-inner">
          <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2 text-left sm:text-center">
            Tailor Your View:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => handleSelectPersona('projects')}
              className="p-2.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800/90 hover:border-cyan-500/40 text-left transition-all group"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 group-hover:text-cyan-300">
                <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                <span>Hiring an AI Engineer</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-0.5 font-sans">Tests, Repos & Resume</p>
            </button>

            <button
              onClick={() => handleSelectPersona('problems')}
              className="p-2.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800/90 hover:border-emerald-500/40 text-left transition-all group"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 group-hover:text-emerald-300">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Need an AI System</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-0.5 font-sans">Problems, ROI & Pricing</p>
            </button>

            <button
              onClick={() => handleSelectPersona('agentic')}
              className="p-2.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800/90 hover:border-purple-500/40 text-left transition-all group"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 group-hover:text-purple-300">
                <Code className="w-3.5 h-3.5 text-purple-400" />
                <span>Tech Lead / Architect</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-0.5 font-sans">DAGs, Schemas & Benchmarks</p>
            </button>
          </div>
        </div>

        {/* Core Pillars Quick Bar with Balanced Typography (IMP-20) */}
        <div className="pt-6 border-t border-zinc-800/80 w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 text-left">
          <div className="p-3 sm:p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/90 hover:border-cyan-500/30 transition-colors">
            <span className="text-[10px] font-mono text-cyan-400/90 block mb-1">01 // SPECIALTY</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200 block">Clinical RAG Systems</span>
            <span className="text-[11px] text-zinc-400 block mt-0.5 font-sans">Oncology NCCN Retrieval</span>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/90 hover:border-cyan-500/30 transition-colors">
            <span className="text-[10px] font-mono text-cyan-400/90 block mb-1">02 // SPECIALTY</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200 block">Agentic Orchestration</span>
            <span className="text-[11px] text-zinc-400 block mt-0.5 font-sans">LangGraph State Machine</span>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/90 hover:border-cyan-500/30 transition-colors">
            <span className="text-[10px] font-mono text-cyan-400/90 block mb-1">03 // SPECIALTY</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200 block">Multimodal Vision</span>
            <span className="text-[11px] text-zinc-400 block mt-0.5 font-sans">Gemini Vision OCR Pipeline</span>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/90 hover:border-cyan-500/30 transition-colors">
            <span className="text-[10px] font-mono text-cyan-400/90 block mb-1">04 // SPECIALTY</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200 block">NLP Benchmarking</span>
            <span className="text-[11px] text-zinc-400 block mt-0.5 font-sans">19-Model Production Matrix</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#problems"
          aria-label="Scroll down to Problems section"
          className="mt-8 text-zinc-500 hover:text-cyan-400 transition-colors animate-bounce p-2"
        >
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
