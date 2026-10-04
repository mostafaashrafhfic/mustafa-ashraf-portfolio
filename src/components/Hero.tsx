import React, { useRef, useState } from 'react';
import { ArrowDown, FileText, Github, Sparkles, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16 bg-zinc-950">
      {/* Background Video & Fallback Poster */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/06_hero_video/hero-poster.jpg"
          onLoadedData={() => setVideoLoaded(true)}
          className={`w-full h-full object-cover object-center transition-opacity duration-1000 scale-105 ${
            videoLoaded ? 'opacity-40' : 'opacity-25'
          }`}
        >
          <source src="/assets/06_hero_video/hero-background.mp4" type="video/mp4" />
        </video>

        {/* Ambient Dark Overlays for Razor-Sharp Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/70 to-zinc-950" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-zinc-950/60 to-zinc-950" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Verification Status Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/60 text-zinc-300 text-xs font-mono mb-8 backdrop-blur-md shadow-inner">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Verified Technical Portfolio</span>
          <span className="text-zinc-600">•</span>
          <span className="text-cyan-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 3 GitHub Repositories Active
          </span>
        </div>

        {/* Name Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400">
            {PERSONAL_INFO.name}
          </span>
        </h1>

        {/* Professional Title & Domain */}
        <p className="text-lg sm:text-2xl font-mono text-cyan-400 font-medium mb-6 tracking-wide">
          {PERSONAL_INFO.title}
        </p>

        {/* Narrative Anchor Line */}
        <div className="inline-block px-4 py-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-sm sm:text-base font-mono text-zinc-300 mb-6 backdrop-blur-sm">
          <span className="text-zinc-500">Architecture Flow: </span>
          <span className="text-zinc-200 font-semibold">{PERSONAL_INFO.tagline}</span>
        </div>

        {/* Narrative Description */}
        <p className="max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
          {PERSONAL_INFO.subtitle}
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Explore Selected Work</span>
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-600 transition-all hover:-translate-y-0.5"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
          </a>

          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Mustafa-Ashraf-Resume.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-zinc-300 bg-zinc-900/70 hover:bg-zinc-800/90 border border-zinc-800 hover:border-zinc-700 transition-all hover:-translate-y-0.5"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>

        {/* Core Pillars Quick Bar */}
        <div className="mt-14 pt-8 border-t border-zinc-800/80 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
            <span className="text-[11px] font-mono text-zinc-500 block">SPECIALTY 01</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200">Clinical RAG Systems</span>
          </div>
          <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
            <span className="text-[11px] font-mono text-zinc-500 block">SPECIALTY 02</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200">Agentic Orchestration</span>
          </div>
          <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
            <span className="text-[11px] font-mono text-zinc-500 block">SPECIALTY 03</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200">Multimodal Vision OCR</span>
          </div>
          <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
            <span className="text-[11px] font-mono text-zinc-500 block">SPECIALTY 04</span>
            <span className="text-xs sm:text-sm font-semibold text-zinc-200">NLP Benchmarking (19 Models)</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="mt-12 text-zinc-500 hover:text-cyan-400 transition-colors animate-bounce p-2"
        >
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
