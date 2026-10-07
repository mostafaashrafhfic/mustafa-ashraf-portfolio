import React, { useRef, useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles, Layers, MessageSquare, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check screen width for mobile bandwidth optimization
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Respect user's reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches && videoRef.current) {
      videoRef.current.pause();
    }

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16 bg-zinc-950"
    >
      {/* Background Video Pipeline with instant WebP poster */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {!isMobile && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster="/assets/06_hero_video/hero-poster.webp"
            onLoadedData={() => setVideoLoaded(true)}
            className={`w-full h-full object-cover object-center transition-opacity duration-1000 scale-105 pointer-events-none ${
              videoLoaded ? 'opacity-40' : 'opacity-20'
            }`}
          >
            <source src="/assets/06_hero_video/hero-background.webm" type="video/webm" />
            <source src="/assets/06_hero_video/hero-background-opt.mp4" type="video/mp4" />
          </video>
        )}

        {/* Mobile static poster fallback for instant loading and zero mobile bandwidth drain */}
        {isMobile && (
          <img
            src="/assets/06_hero_video/hero-poster.webp"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-30 pointer-events-none"
          />
        )}

        {/* Ambient Dark Overlays for Readability & High Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/85 via-zinc-950/70 to-zinc-950" />
        <div className="absolute inset-0 bg-radial-gradient opacity-90" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* 1. SYSTEM STATUS */}
        <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-300 text-[11px] sm:text-xs font-mono mb-5 backdrop-blur-md shadow-sm">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-zinc-500">SYSTEM:</span>
          <span className="text-emerald-400 font-semibold tracking-wide">PRODUCTION READY</span>
          <span className="text-zinc-700 hidden sm:inline">•</span>
          <span className="text-zinc-400 hidden sm:inline font-sans">Cairo / Remote-Ready</span>
          <span className="text-zinc-700 hidden sm:inline">•</span>
          <span className="text-cyan-400 hidden sm:inline font-sans font-medium">Available Q4</span>
        </div>

        {/* 2. NAME */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-2 leading-[1.08]">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-100 to-zinc-400">
            {PERSONAL_INFO.name}
          </span>
        </h1>

        {/* 3. ROLE */}
        <p className="text-base sm:text-xl md:text-2xl font-mono text-cyan-400 font-medium mb-5 tracking-tight">
          {PERSONAL_INFO.title}
        </p>

        {/* 4. VALUE PROPOSITION (Direct human engineering voice) */}
        <p className="text-xl sm:text-2xl md:text-3xl text-zinc-100 font-semibold tracking-tight max-w-2xl mb-3">
          I build AI systems that survive production.
        </p>
        <p className="max-w-2xl text-xs sm:text-base text-zinc-400 font-normal leading-relaxed mb-6 font-sans">
          Clinical RAG with cited answers, agent workflows with guardrails, and ML APIs backed by tests and measurable performance.
        </p>

        {/* 5. PROOF STRIP */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 py-2 px-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 text-[11px] sm:text-xs font-mono text-zinc-300 mb-8 backdrop-blur-sm">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <strong className="text-zinc-100 font-semibold">3</strong> Production Systems
          </span>
          <span className="text-zinc-700 hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <strong className="text-zinc-100 font-semibold">48/48</strong> Tests Passing
          </span>
          <span className="text-zinc-700 hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <strong className="text-zinc-100 font-semibold">&lt;4ms</strong> Inference
          </span>
        </div>

        {/* 6 & 7. HERO CTA RULE: ONLY 2 MAJOR CTAS ABOVE THE FOLD */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto mb-10">
          {/* Primary CTA */}
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Layers className="w-4 h-4 text-zinc-950" />
            <span>VIEW SELECTED WORK</span>
          </a>

          {/* Secondary CTA */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-zinc-200 hover:text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span>START A PROJECT</span>
          </a>
        </div>

        {/* Informative Specialization Indicators (Clearly non-button metadata) */}
        <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-2.5 w-full max-w-3xl pt-6 border-t border-zinc-900 text-left">
          <div className="p-2.5 rounded-lg bg-zinc-900/30 border border-zinc-800/60">
            <span className="text-[10px] font-mono text-cyan-400/80 block">01 // DOMAIN</span>
            <span className="text-xs font-semibold text-zinc-200 block">Clinical RAG</span>
            <span className="text-[10px] text-zinc-400 block font-sans">NCCN Evidence</span>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-900/30 border border-zinc-800/60">
            <span className="text-[10px] font-mono text-cyan-400/80 block">02 // DOMAIN</span>
            <span className="text-xs font-semibold text-zinc-200 block">Agent Workflows</span>
            <span className="text-[10px] text-zinc-400 block font-sans">LangGraph Cycles</span>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-900/30 border border-zinc-800/60">
            <span className="text-[10px] font-mono text-cyan-400/80 block">03 // DOMAIN</span>
            <span className="text-xs font-semibold text-zinc-200 block">Model Evaluation</span>
            <span className="text-[10px] text-zinc-400 block font-sans">19-Model Matrix</span>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-900/30 border border-zinc-800/60">
            <span className="text-[10px] font-mono text-cyan-400/80 block">04 // DOMAIN</span>
            <span className="text-xs font-semibold text-zinc-200 block">Microservices</span>
            <span className="text-[10px] text-zinc-400 block font-sans">FastAPI & Docker</span>
          </div>
        </div>

        {/* 8. SUBTLE SCROLL CUE */}
        <a
          href="#problems"
          aria-label="Scroll to problems section"
          className="mt-6 sm:mt-8 text-zinc-600 hover:text-cyan-400 transition-colors p-2 animate-bounce"
        >
          <ArrowDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
