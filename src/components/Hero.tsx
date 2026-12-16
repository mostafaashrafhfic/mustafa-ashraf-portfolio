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

    return () => {
      window.removeEventListener('touchstart', handleUserWake);
      window.removeEventListener('click', handleUserWake);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldRenderVideo, isMobileViewport]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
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
      id="hero"
      className="relative min-h-[88svh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 bg-zinc-950"
    >
      {/* Background Media Layer: High-Contrast Neural Video + Instant WebP Poster (Mobile & Desktop) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <img
          src="/assets/06_hero_video/hero-poster.webp"
          alt=""
          aria-hidden="true"
          {...imgPriorityProps}
          className="hero-media-contrast absolute inset-0 w-full h-full object-cover object-center opacity-65 sm:opacity-70 scale-105 pointer-events-none"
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
            className={`hero-bg-video hero-media-contrast absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 scale-105 pointer-events-none ${
              videoPlaying ? 'opacity-75 sm:opacity-80' : 'opacity-0'
            }`}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/24 to-zinc-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,9,11,0.38)_0%,rgba(9,9,11,0.14)_55%,rgba(9,9,11,0.75)_100%)]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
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
        <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-200 text-xs mb-5">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <strong className="font-semibold text-zinc-100">
            {isAr ? config.hero.nameAr : config.hero.nameEn}
          </strong>
          <span className="text-zinc-600">•</span>
          <span className="text-cyan-300 font-mono text-[11px] sm:text-xs">
            {isAr ? config.hero.titleAr : config.hero.titleEn}
          </span>
          <span className="text-zinc-600 hidden sm:inline">•</span>
          <span className="text-zinc-400 hidden sm:inline text-xs">
            {isAr ? 'القاهرة / عمل عن بُعد عالمياً' : 'Cairo / Global Remote'}
          </span>
        </div>

        {/* Lens-Adaptive Primary Headline */}
        <h1 className="heading-hero font-extrabold text-zinc-50 max-w-4xl mb-4 drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]">
          {headline}
        </h1>

        {/* Lens-Adaptive Engineering Subtitle */}
        <p className="max-w-2xl text-sm sm:text-base md:text-lg text-zinc-200 leading-relaxed mb-6 font-sans drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]">
          {subtitle}
        </p>

        {/* Quantitative Bidi-Isolated Proof Pills */}
        <div className="tabular-nums flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-7">
          {proofPills.map((pill, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800/90 text-xs"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  pill.accent === 'emerald' ? 'bg-emerald-400' : 'bg-cyan-400'
                }`}
              />
              <strong
                dir="ltr"
                className="ltr-isolate font-mono font-bold text-zinc-100 text-xs sm:text-sm"
              >
                {pill.val}
              </strong>
              <span className="text-zinc-400 font-sans">
                {isAr ? pill.labelAr : pill.labelEn}
              </span>
            </div>
          ))}
        </div>

        {/* Primary & Secondary CTAs (Max 2 Main Actions + Subtle Audit Link) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto mb-7">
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

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-zinc-100 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/90 hover:border-zinc-600 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{t('hero', 'ctaProject', isAr ? 'ابدأ مشروعك' : 'Start a Project')}</span>
          </a>

          <a
            href={config.contact.resumeUrl || PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Mustafa-Ashraf-Resume.pdf"
            className="sm:hidden min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs text-zinc-200 bg-zinc-900/80 border border-zinc-800"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>{isAr ? 'تحميل السيرة الذاتية PDF' : 'Download Resume PDF'}</span>
          </a>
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
