// High-craft Project Card with unobstructed 16:10 @2x WebP browser-framed screenshot showcase, bidi-isolated metrics, and spotlight/arsenal modes.

import React, { useState } from 'react';
import {
  Github,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Play,
  ExternalLink,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectData } from '../types/project';

interface ProjectCardProps {
  project: ProjectData;
  onOpenCaseStudy: (project: ProjectData) => void;
  onOpenSimulator?: (project: ProjectData) => void;
  variant?: 'spotlight' | 'arsenal';
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenCaseStudy,
  onOpenSimulator,
  variant = 'spotlight',
  index = 0,
}) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const isSpotlight = variant === 'spotlight';
  const [imgLoaded, setImgLoaded] = useState(false);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const hasValidGithub =
    Boolean(project.links?.github) &&
    project.links.github !== '#' &&
    project.links.github.startsWith('http');

  const hasValidDemo =
    Boolean(project.links?.liveDemo) &&
    project.links.liveDemo !== '#' &&
    project.links.liveDemo!.startsWith('http');

  return (
    <article
      onMouseMove={handleCardMouseMove}
      className={`card-spotlight glass-card rounded-2xl flex flex-col justify-between relative overflow-hidden group ${
        isSpotlight && index === 0 ? 'border-cyan-500/35' : 'border-zinc-800/90'
      }`}
    >
      <div className="p-4 sm:p-5 flex-1 flex flex-col text-start relative z-10">
        {/* 1. Browser-Framed 16:10 @2x WebP Screenshot Showcase (Zero Obstructing Badges Over Image) */}
        {project.media?.thumbnail && (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            aria-label={`${isAr ? 'فتح دراسة الحالة واللقطات لمشروع' : 'Open case study and screenshots for'} ${project.title}`}
            className="cursor-pointer w-full rounded-xl overflow-hidden mb-4 border border-zinc-800 bg-zinc-950 group/img text-start block shadow-md hover:border-cyan-500/45 transition-colors"
          >
            {/* Clean Window Chrome Header */}
            <div className="px-3 py-1.5 bg-zinc-900/95 border-b border-zinc-800/90 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover/img:bg-red-400/80 transition-colors shrink-0" />
                <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover/img:bg-amber-400/80 transition-colors shrink-0" />
                <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover/img:bg-emerald-400/80 transition-colors shrink-0" />
                <span
                  dir="ltr"
                  className="ltr-isolate text-[10px] font-mono text-zinc-400 truncate ms-1.5"
                >
                  {project.slug}
                </span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400/90 inline-flex items-center gap-1 shrink-0">
                <ZoomIn className="w-3 h-3" />
                <span className="hidden sm:inline">
                  {isAr ? 'معاينة' : 'Inspect'}
                </span>
              </span>
            </div>

            {/* Pure 16:10 @2x WebP Viewport with Eager Top Row & Smooth Skeleton Fade */}
            <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden">
              {!imgLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800/40 to-zinc-950 animate-pulse"
                />
              )}
              <img
                src={project.media.thumbnail}
                alt={project.title}
                width={720}
                height={450}
                loading={isSpotlight || index < 3 ? 'eager' : 'lazy'}
                decoding="async"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgLoaded(true)}
                className={`w-full h-full object-cover object-top transition-all duration-300 lg:group-hover/img:scale-[1.02] ${
                  imgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </button>
        )}

        {/* 2. Category & Status Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-0.5 rounded-md leading-snug">
            {project.category}
          </span>
          <span className="text-[10px] font-mono text-emerald-400 inline-flex items-center gap-1 shrink-0">
            <CheckCircle2 className="w-3 h-3 shrink-0" />
            <span>{project.status}</span>
          </span>
        </div>

        {/* 3. Project Title */}
        <h3 className="mb-2">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="text-start text-base sm:text-lg font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors leading-snug"
          >
            {project.title}
          </button>
        </h3>

        {/* 4. Engineering Tagline */}
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
          {project.tagline}
        </p>

        {/* 5. Verified Metrics Strip (1-Col Readable Rows on Mobile, Multi-Col on Desktop, Zero Value/Label Clipping) */}
        {project.metrics && project.metrics.length > 0 && (
          <div
            className={`tabular-nums grid grid-cols-1 ${
              isSpotlight ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
            } divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-zinc-800/80 gap-y-2.5 sm:gap-y-0 sm:gap-x-3 p-3 rounded-xl bg-zinc-950/90 border border-zinc-800/90 mb-4`}
          >
            {project.metrics.slice(0, isSpotlight ? 3 : 2).map((metric, idx) => (
              <div
                key={idx}
                className={`flex flex-col justify-between text-start min-w-0 ${
                  idx > 0 ? 'pt-2 sm:pt-0 sm:ps-3' : ''
                }`}
              >
                <div className="flex sm:flex-col items-baseline sm:items-start justify-between gap-2 sm:gap-0.5">
                  <span className="text-[11px] font-mono text-zinc-400 leading-snug break-words">
                    {metric.label}
                  </span>
                  <bdi
                    dir="ltr"
                    className="ltr-isolate text-sm font-bold font-mono text-cyan-300 leading-snug break-words shrink-0 sm:shrink"
                  >
                    {metric.value}
                  </bdi>
                </div>
                {isSpotlight && metric.context && (
                  <span className="text-[11px] text-zinc-400 font-sans leading-snug mt-1">
                    {metric.context}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 6. Core Tech Stack Pills (Clean 4-Tag Cap) */}
        <div className="mt-auto pt-1 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, isSpotlight ? 4 : 3).map((tech, idx) => (
            <span
              key={idx}
              dir="ltr"
              className="ltr-isolate text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
            >
              {tech.name}
            </span>
          ))}
          {project.techStack.length > (isSpotlight ? 4 : 3) && (
            <span
              dir="ltr"
              className="ltr-isolate text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900/60 border border-zinc-800/60 text-zinc-400"
            >
              +{project.techStack.length - (isSpotlight ? 4 : 3)}
            </span>
          )}
        </div>
      </div>

      {/* 8. Action Footer (>= 44px Touch Targets) */}
      <div className="px-4 sm:px-5 py-3.5 border-t border-zinc-800/80 bg-zinc-950/80 flex items-center justify-between gap-2 relative z-10">
        <div className="flex items-center gap-2">
          {hasValidGithub && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-zinc-200 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-colors"
              title={isAr ? 'فحص المستودع على GitHub' : 'Inspect GitHub Repository'}
              aria-label={`${isAr ? 'مستودع GitHub لمشروع' : 'GitHub Repository for'} ${project.title}`}
            >
              <Github className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{isAr ? 'الكود' : 'Repo'}</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400 rtl:-scale-x-100 shrink-0" />
            </a>
          )}

          {hasValidDemo ? (
            <a
              href={project.links.liveDemo!}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-emerald-300 hover:text-emerald-200 bg-emerald-950/45 hover:bg-emerald-900/60 border border-emerald-800/60 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{isAr ? 'عرض حي' : 'Live'}</span>
            </a>
          ) : (
            isSpotlight &&
            onOpenSimulator && (
              <button
                type="button"
                onClick={() => onOpenSimulator(project)}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-emerald-300 hover:text-emerald-200 bg-emerald-950/45 hover:bg-emerald-900/60 border border-emerald-800/60 transition-colors"
                title={isAr ? 'تشغيل تتبع تفاعلي للمسار' : 'Run Interactive Pipeline Trace'}
              >
                <Play className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{isAr ? 'محاكاة' : 'Trace'}</span>
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="min-h-[44px] whitespace-nowrap flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-colors active:scale-95"
        >
          <Layers className="w-3.5 h-3.5 text-zinc-950 shrink-0" />
          <span>{isAr ? 'دراسة الحالة' : 'Case Study'}</span>
        </button>
      </div>
    </article>
  );
};
