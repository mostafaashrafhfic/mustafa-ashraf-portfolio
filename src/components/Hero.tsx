// Section 1 — Lens-Adaptive Hero with Deal-Room Client Briefing Badge, 1-Click Lens Switcher, and Metadata-Preloaded Poster Video.

import React, { useEffect, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  FileText,
  Layers,
  MessageSquare,
  Sparkles,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { LensSwitcherBar, getProofPillsForLens } from './LensBar';

interface HeroProps {
  onOpenAiAudit?: () => void;
}

function cleanHumanizedHeadline(text: string, isAr: boolean): string {
  if (!text) return '';
  if (isAr) {
    return text.replace(/\s*[—–]\s*/g, '، ');
  }
  return text
    .replace(/^Optimized Inference/i, 'Quantized Sub-4ms Inference')
    .replace(/\s*—\s*/g, ', ');
}

export const Hero: React.FC<HeroProps> = ({ onOpenAiAudit }) => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config, activeLens, navigateToLens } = usePortfolioConfig();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [shouldRenderVideo, setShouldRenderVideo] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  // Enable responsive MP4 video on both Mobile (<768px) and Desktop (>=768px), respecting reduced-motion & Save-Data
  useEffect(() => {
    const evaluateVideoSupport = () => {
      if (typeof window === 'undefined') return;
      const isMobile = window.innerWidth < 768;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      };
      const saveData = Boolean(nav.connection?.saveData);
      const slowNetwork =
        nav.connection?.effectiveType === 'slow-2g' || nav.connection?.effectiveType === '2g';

      setIsMobileViewport(isMobile);
      setShouldRenderVideo(!prefersReduced && !saveData && !slowNetwork);
    };

    evaluateVideoSupport();
    const widthMql = window.matchMedia('(max-width: 767px)');
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    widthMql.addEventListener?.('change', evaluateVideoSupport);
    motionMql.addEventListener?.('change', evaluateVideoSupport);
    return () => {
      widthMql.removeEventListener?.('change', evaluateVideoSupport);
      motionMql.removeEventListener?.('change', evaluateVideoSupport);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldRenderVideo) {
      setVideoPlaying(false);
      return;
    }

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('disablePictureInPicture', 'true');

    const attemptPlay = () => {
      if (!videoRef.current) return;
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => setVideoPlaying(true)).catch(() => {});
      }
    };

    attemptPlay();

    const handleUserWake = () => {
      if (videoRef.current && videoRef.current.paused) {
        attemptPlay();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && videoRef.current?.paused) {
        attemptPlay();
      }
    };

    window.addEventListener('touchstart', handleUserWake, { passive: true, once: true });
    window.addEventListener('click', handleUserWake, { passive: true, once: true });
    document.addEventListener('visibilitychange', handleVisibility);

    // Pause background video cleanly when Hero scrolls off-screen to preserve battery/GPU
    let observer: IntersectionObserver | null = null;
    if (sectionRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          const v = videoRef.current;
          if (!v) return;
          if (entry.isIntersecting) {
            if (v.paused) attemptPlay();
          } else if (!v.paused) {
            v.pause();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(sectionRef.current);
    }

    return () => {
      window.removeEventListener('touchstart', handleUserWake);
      window.removeEventListener('click', handleUserWake);
      document.removeEventListener('visibilitychange', handleVisibility);
      observer?.disconnect();
    };
  }, [shouldRenderVideo, isMobileViewport]);

  const scrollToSection = (sectionId: string) => {
    window.dispatchEvent(new CustomEvent('portfolio:mount-all'));
    const alignScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    };
    alignScroll();
    window.setTimeout(alignScroll, 150);
  };

  const rawHeadline = isAr
    ? activeLens.heroTitleAr || config.hero.taglineAr || t('hero', 'tagline')
    : activeLens.heroTitleEn || config.hero.taglineEn || t('hero', 'tagline');

  const rawSubtitle = isAr
    ? activeLens.heroSubtitleAr || config.hero.subtitleAr || t('hero', 'subtitle')
    : activeLens.heroSubtitleEn || config.hero.subtitleEn || t('hero', 'subtitle');

  const headline = cleanHumanizedHeadline(rawHeadline, isAr);
  const subtitle = cleanHumanizedHeadline(rawSubtitle, isAr);
  const primaryCtaLabel = isAr
    ? activeLens.ctaAr || t('hero', 'ctaWork', 'استعراض الأنظمة المختارة')
    : activeLens.ctaEn || t('hero', 'ctaWork', 'Inspect Selected Systems');

  const proofPills = getProofPillsForLens(activeLens);
  const imgPriorityProps = {
    fetchpriority: 'high',
  } as unknown as React.ImgHTMLAttributes<HTMLImageElement>;
  const activeVideoSrc = isMobileViewport
    ? '/assets/06_hero_video/hero-background-mobile.mp4'
    : '/assets/06_hero_video/hero-background-opt.mp4';

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[86svh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-8 sm:pt-28 sm:pb-16 bg-zinc-950"
    >
      {/* Background Media Layer: Luminous Edge-Dissolved Video + Optical Dot-Matrix Filter + Cross-Fade */}
      <div
        className="hero-media-enter absolute inset-0 z-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <img
          src="/assets/06_hero_video/hero-poster.webp"
          alt=""
          aria-hidden="true"
          {...imgPriorityProps}
          className={`hero-media-contrast hero-media-mask absolute inset-0 w-full h-full object-cover object-center scale-[1.12] transition-opacity duration-1000 ease-out pointer-events-none ${
            videoPlaying ? 'opacity-0' : 'opacity-55 sm:opacity-65'
          }`}
        />

        {shouldRenderVideo && (
          <video
            key={activeVideoSrc}
            ref={videoRef}
            src={activeVideoSrc}
            poster="/assets/06_hero_video/hero-poster.webp"
            preload="auto"
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            onPlaying={() => setVideoPlaying(true)}
            onTimeUpdate={() => {
              if (!videoPlaying && videoRef.current && videoRef.current.currentTime > 0) {
                setVideoPlaying(true);
              }
            }}
            className={`hero-bg-video hero-media-contrast hero-media-mask absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-out scale-[1.12] pointer-events-none ${
              videoPlaying ? 'opacity-85 sm:opacity-90' : 'opacity-0'
            }`}
          />
        )}

        {/* Precision Dot-Matrix Filter Overlay directly over the Video */}
        <div className="hero-dot-filter hero-media-mask absolute inset-0" />
        <div className="hero-scrim absolute inset-0" />
        <div className="hero-glow absolute inset-0" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Executive Deal-Room Client Greeting Badge (?for=ClientName) */}
        {activeLens.clientName && (
          <div
            role="status"
            className="mb-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-950/75 border border-emerald-500/45 text-emerald-200 text-xs font-mono shadow-lg animate-fadeIn max-w-full"
          >
            <BriefcaseBusiness className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate font-semibold">
              {isAr
                ? `ملف أعمال هندسي مخصص لـ ${activeLens.clientName}`
                : `CURATED TECHNICAL BRIEFING FOR ${activeLens.clientName.toUpperCase()}`}
            </span>
            <button
              type="button"
              onClick={() => navigateToLens(activeLens.isCustomDealRoom ? 'flagship' : activeLens.id, { forClient: null })}
              aria-label={isAr ? 'إلغاء تخصيص العميل' : 'Clear client briefing filter'}
              className="p-0.5 rounded-full hover:bg-emerald-900/70 text-emerald-300/80 hover:text-white transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Engineer Identity & Live Availability Capsule */}
        <div className="hero-stagger-1 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-full bg-zinc-900/85 backdrop-blur-sm border border-zinc-800/90 text-zinc-200 text-xs mb-4 sm:mb-5">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <strong className="hidden sm:inline font-semibold text-zinc-100">
            {isAr ? config.hero.nameAr : config.hero.nameEn}
          </strong>
          <span className="text-zinc-600 hidden sm:inline">•</span>
          <span className="text-cyan-300 font-mono text-[11px] sm:text-xs whitespace-nowrap">
            {isAr ? config.hero.titleAr : config.hero.titleEn}
          </span>
          <span className="text-zinc-600 hidden sm:inline">•</span>
          <span className="text-zinc-400 hidden sm:inline text-xs">
            {isAr ? 'القاهرة / عمل عن بُعد عالمياً' : 'Cairo / Global Remote'}
          </span>
        </div>

        {/* Lens-Adaptive Primary Headline */}
        <h1 className="hero-stagger-2 heading-hero hero-h1 font-extrabold text-zinc-50 max-w-4xl mb-3 sm:mb-4 drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
          {headline}
        </h1>

        {/* Lens-Adaptive Engineering Subtitle */}
        <p className="hero-stagger-3 hero-sub max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed mb-5 sm:mb-6 font-sans drop-shadow-[0_1px_12px_rgba(0,0,0,0.9)]">
          {subtitle}
        </p>

        {/* Quantitative Bidi-Isolated Proof Metrics: Compact 3-Column Strip on Mobile, Pills on Desktop */}
        <div className="hero-stagger-4 tabular-nums grid grid-cols-3 w-full max-w-md sm:w-auto sm:max-w-none sm:inline-flex sm:flex-wrap items-stretch sm:items-center justify-center divide-x rtl:divide-x-reverse divide-white/10 sm:divide-none sm:gap-3 px-2 py-2 sm:p-0 rounded-2xl bg-zinc-900/60 sm:bg-transparent border border-white/10 sm:border-none backdrop-blur-sm sm:backdrop-blur-none mb-5 sm:mb-7">
          {proofPills.map((pill, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:inline-flex sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-1.5 sm:px-3.5 py-1 sm:py-2 sm:rounded-xl sm:bg-zinc-900/80 sm:border sm:border-zinc-800/90 text-xs"
            >
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    pill.accent === 'emerald' ? 'bg-emerald-400' : 'bg-cyan-400'
                  }`}
                />
                <bdi
                  dir="ltr"
                  className="ltr-isolate font-mono font-bold text-zinc-100 text-xs sm:text-sm"
                >
                  {pill.val}
                </bdi>
              </span>
              <span className="text-zinc-400 font-sans text-[10px] sm:text-xs leading-tight text-center">
                {isAr ? pill.labelAr : pill.labelEn}
              </span>
            </div>
          ))}
        </div>

        {/* Primary & Secondary CTAs (Full-Width Primary + Compact Side-by-Side Secondary on Mobile) */}
        <div className="hero-stagger-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 w-full sm:w-auto mb-5 sm:mb-7">
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('work');
            }}
            className="cta-sheen min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-lg shadow-cyan-950/40 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Layers className="w-4 h-4 text-zinc-950 shrink-0" />
            <span>{primaryCtaLabel}</span>
          </a>

          <div className="grid grid-cols-2 gap-2 sm:contents">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="min-h-[46px] sm:min-h-[48px] inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm text-zinc-100 hover:text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/90 hover:border-zinc-600 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{t('hero', 'ctaProject', isAr ? 'ابدأ مشروعك' : 'Start a Project')}</span>
            </a>

            <a
              href={config.contact.resumeUrl || PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Mustafa-Ashraf-Resume.pdf"
              className="sm:hidden min-h-[46px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl font-mono text-xs text-zinc-200 bg-zinc-900/80 border border-zinc-800"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{isAr ? 'السيرة PDF' : 'Resume PDF'}</span>
            </a>
          </div>
        </div>

        {/* Interactive 1-Click Lens Switcher Bar */}
        <LensSwitcherBar className="mb-4" />

        {/* Understated 60-Second AI Architecture Readiness Trigger */}
        {onOpenAiAudit && (
          <button
            type="button"
            onClick={onOpenAiAudit}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono text-zinc-400 hover:text-cyan-300 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              {isAr
                ? 'هل تحتاج تشخيصاً سريعاً؟ شغّل فاحص جاهزية المعمارية في 60 ثانية'
                : 'Unsure which stack fits? Run the 60-second Architecture Diagnostic'}
            </span>
          </button>
        )}
      </div>
    </section>
  );
};

export default Hero;
