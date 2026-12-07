// Rich Bilingual Case-Study & @2x Screenshot Lightbox Modal dynamically supporting all 11+ production systems.

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Github,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Copy,
  Check,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Terminal,
  ExternalLink,
} from 'lucide-react';
import { ProjectData } from '../types/project';
import { OncoRagFlow } from './OncoRagFlow';
import { NlpBenchmarkMatrix } from './NlpBenchmarkMatrix';
import { useLanguage } from '../context/LanguageContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [activeTab, setActiveTab] = useState<'visuals' | 'impact' | 'stack'>('visuals');
  const [selectedShotIdx, setSelectedShotIdx] = useState<number>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const galleryShots = useMemo(() => {
    if (!project) return [];
    const raw = [
      project.media?.thumbnail,
      ...(project.media?.screenshots || []),
    ].filter((s): s is string => Boolean(s && s.trim()));
    return Array.from(new Set(raw));
  }, [project]);

  const handleClose = () => {
    if (window.location.hash.startsWith('#project-')) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#work`
      );
    }
    onClose();
  };

  useModalFocusTrap(
    Boolean(project),
    dialogRef,
    lightboxIdx !== null ? () => setLightboxIdx(null) : handleClose
  );

  useEffect(() => {
    if (project) {
      setActiveTab('visuals');
      setSelectedShotIdx(0);
      setLightboxIdx(null);
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#project-${project.slug}`
      );
    }
  }, [project?.slug]);

  // Keyboard navigation inside Fullscreen Lightbox
  useEffect(() => {
    if (lightboxIdx === null || galleryShots.length === 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev + 1) % galleryShots.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + galleryShots.length) % galleryShots.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, galleryShots.length]);

  if (!project) return null;

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#project-${project.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const hasValidGithub =
    Boolean(project.links?.github) &&
    project.links.github !== '#' &&
    project.links.github.startsWith('http');

  const hasValidDemo =
    Boolean(project.links?.liveDemo) &&
    project.links.liveDemo !== '#' &&
    project.links.liveDemo!.startsWith('http');

  const pipelineSteps =
    project.caseStudy?.pipelineSteps && project.caseStudy.pipelineSteps.length > 0
      ? project.caseStudy.pipelineSteps
      : [
          {
            step: 1,
            title: isAr ? 'استيعاب البيانات والتحقق' : 'Validated Ingestion Layer',
            description: project.caseStudy.problem,
          },
          {
            step: 2,
            title: isAr ? 'المعالجة الهندسية الأساسية' : 'Core Processing Architecture',
            description: project.caseStudy.solution,
          },
        ];

  const tabs = [
    {
      id: 'visuals' as const,
      icon: Layers,
      label: isAr ? '1. الواجهات الحية والمعمارية' : '1. Live UI & Architecture',
    },
    {
      id: 'impact' as const,
      icon: TrendingUp,
      label: isAr ? '2. المشكلة والحل والأرقام' : '2. Problem, Solution & Metrics',
    },
    {
      id: 'stack' as const,
      icon: ShieldCheck,
      label: isAr ? '3. المكدس التقني والتحقق' : '3. Tech Stack & Verification',
    },
  ];

  const activeShot = galleryShots[selectedShotIdx] || galleryShots[0] || '';

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
      >
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={handleClose} />

        <div
          ref={dialogRef}
          className="relative z-10 w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] max-h-[90dvh] flex flex-col my-2 text-start overscroll-contain"
        >
          {/* Sticky Modal Header */}
          <div className="p-4 sm:p-5 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900/95 sticky top-0 z-20">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs font-mono text-cyan-300 bg-cyan-950/70 border border-cyan-800/80 px-2.5 py-0.5 rounded">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  <span>{project.status}</span>
                </span>
                {project.timeline && (
                  <span
                    dir="ltr"
                    className="ltr-isolate text-[11px] font-mono text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded"
                  >
                    {project.timeline}
                  </span>
                )}
              </div>
              <h2
                id="case-study-title"
                className="text-lg sm:text-2xl font-bold text-zinc-100 leading-snug"
              >
                {project.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono text-zinc-200 hover:text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">
                      {isAr ? 'تم النسخ' : 'Copied'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{isAr ? 'نسخ الرابط' : 'Share Link'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label={isAr ? 'إغلاق نافذة دراسة الحالة' : 'Close Case Study Modal'}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tab Navigation Bar */}
          <div
            role="tablist"
            aria-label={isAr ? 'أقسام دراسة الحالة' : 'Case study sections'}
            className="flex items-center gap-1.5 p-2.5 sm:px-6 bg-zinc-900/60 border-b border-zinc-800 overflow-x-auto no-scrollbar text-xs font-mono shrink-0"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] py-2 px-3.5 rounded-xl font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-cyan-950/65 border-cyan-400/70 text-cyan-300 font-bold'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Scrollable Tab Content */}
          <div role="tabpanel" className="p-4 sm:p-7 overflow-y-auto space-y-7 text-zinc-300">
            {activeTab === 'visuals' && (
              <div className="space-y-7 animate-fadeIn">
                {/* Browser-Framed @2x WebP Screenshot Stage + Thumbnail Strip */}
                {galleryShots.length > 0 && (
                  <div className="space-y-3">
                    <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-xl">
                      <div className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/75" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
                          <span
                            dir="ltr"
                            className="ltr-isolate text-xs font-mono text-zinc-300 ms-2 truncate"
                          >
                            {project.slug} // capture-0{selectedShotIdx + 1}.webp
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(selectedShotIdx)}
                          className="min-h-[34px] px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-300 text-xs font-mono inline-flex items-center gap-1.5 transition-colors shrink-0"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>{isAr ? 'ملء الشاشة' : 'Fullscreen'}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setLightboxIdx(selectedShotIdx)}
                        aria-label={isAr ? 'تكبير لقطة الشاشة' : 'Open fullscreen screenshot lightbox'}
                        className="relative aspect-[16/10] w-full bg-zinc-950 block cursor-zoom-in overflow-hidden"
                      >
                        <img
                          src={activeShot}
                          alt={`${project.title} view ${selectedShotIdx + 1}`}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    </div>

                    {galleryShots.length > 1 && (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                        {galleryShots.map((shot, idx) => {
                          const active = idx === selectedShotIdx;
                          return (
                            <button
                              key={shot}
                              type="button"
                              onClick={() => setSelectedShotIdx(idx)}
                              className={`relative aspect-[16/10] rounded-xl overflow-hidden border transition-all ${
                                active
                                  ? 'border-cyan-400 ring-2 ring-cyan-400/30'
                                  : 'border-zinc-800 opacity-70 hover:opacity-100 hover:border-zinc-700'
                              }`}
                            >
                              <img
                                src={shot}
                                alt={`${project.title} thumbnail ${idx + 1}`}
                                className="w-full h-full object-cover object-top"
                                loading="lazy"
                              />
                              <span
                                dir="ltr"
                                className="ltr-isolate absolute bottom-1.5 end-1.5 px-1.5 py-0.5 rounded bg-zinc-950/90 border border-zinc-800 text-[10px] font-mono text-cyan-300"
                              >
                                0{idx + 1}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* End-to-End Pipeline Execution Stages */}
                <div>
                  <h3 className="text-xs font-mono text-cyan-400 uppercase mb-3.5 font-semibold">
                    {isAr
                      ? 'مراحل معمارية النظام وتدفق البيانات'
                      : 'SYSTEM ARCHITECTURE & PIPELINE STAGES'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {pipelineSteps.map((step) => (
                      <div
                        key={step.step}
                        className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3.5"
                      >
                        <span
                          dir="ltr"
                          className="ltr-isolate w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-700 flex items-center justify-center text-xs font-mono font-bold text-cyan-400 shrink-0 mt-0.5"
                        >
                          0{step.step}
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-zinc-100 mb-1">
                            {step.title}
                          </h4>
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {project.slug === 'oncorag' && <OncoRagFlow />}
                {project.slug === 'sentiment-onnx' && <NlpBenchmarkMatrix />}
              </div>
            )}

            {activeTab === 'impact' && (
              <div className="space-y-7 animate-fadeIn">
                {/* Problem vs Engineered Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-zinc-900/55 border border-amber-900/50">
                    <span className="text-xs font-mono text-amber-400 block mb-2 font-semibold">
                      {isAr ? '01 // التحدي التشغيلي' : '01 // OPERATIONAL BOTTLENECK'}
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans">
                      {project.caseStudy.problem}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-zinc-900/55 border border-emerald-900/50">
                    <span className="text-xs font-mono text-emerald-400 block mb-2 font-semibold">
                      {isAr ? '02 // المعمارية المنفذة' : '02 // ENGINEERED SOLUTION'}
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans">
                      {project.caseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Verified Metrics */}
                {project.metrics && project.metrics.length > 0 && (
                  <div>
                    <h3 className="text-xs font-mono text-cyan-400 mb-3 font-semibold">
                      {isAr
                        ? 'الأرقام والمقاييس الهندسية الموثقة'
                        : 'VERIFIED ENGINEERING BENCHMARKS'}
                    </h3>
                    <div className="tabular-nums grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {project.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800"
                        >
                          <span className="text-xs font-mono text-zinc-400 block mb-1">
                            {m.label}
                          </span>
                          <span
                            dir="ltr"
                            className="ltr-isolate text-xl sm:text-2xl font-bold font-mono text-emerald-400 block mb-1"
                          >
                            {m.value}
                          </span>
                          <span className="text-xs text-zinc-300 block font-sans">
                            {m.context}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Engineering Trade-offs / Challenges */}
                {project.caseStudy.challengesAndLearnings && (
                  <div className="p-5 rounded-xl bg-zinc-900/55 border border-zinc-800">
                    <h3 className="text-xs font-mono text-cyan-400 mb-2 font-semibold">
                      {isAr
                        ? 'التحديات الهندسية والمفاضلات المعمارية'
                        : 'ARCHITECTURAL DECISIONS & TRADE-OFFS'}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                      {project.caseStudy.challengesAndLearnings}
                    </p>
                  </div>
                )}

                {/* Specific Contributions */}
                {project.caseStudy.mySpecificContributions &&
                  project.caseStudy.mySpecificContributions.length > 0 && (
                    <div className="p-5 rounded-xl bg-zinc-900/55 border border-zinc-800">
                      <h3 className="text-xs font-mono text-emerald-400 mb-3 font-semibold">
                        {isAr
                          ? 'المساهمات الهندسية المباشرة'
                          : 'DIRECT SYSTEMS ENGINEERING CONTRIBUTIONS'}
                      </h3>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300 font-sans">
                        {project.caseStudy.mySpecificContributions.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            )}

            {activeTab === 'stack' && (
              <div className="space-y-6 animate-fadeIn">
                {/* Role & Ownership Summary */}
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono text-zinc-400 block mb-1">
                      {isAr ? 'الدور الهندسي' : 'ENGINEERING ROLE'}
                    </span>
                    <strong className="text-sm sm:text-base text-zinc-100 font-bold">
                      {project.role}
                    </strong>
                  </div>
                  {project.lenses && project.lenses.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.lenses.map((lens) => (
                        <span
                          key={lens}
                          dir="ltr"
                          className="ltr-isolate text-[11px] font-mono px-2.5 py-1 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-300"
                        >
                          /{lens === 'flagship' ? '' : lens}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Categorized Tech Stack */}
                <div>
                  <h3 className="text-xs font-mono text-cyan-400 mb-3 font-semibold flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    <span>
                      {isAr
                        ? 'حزمة التقنيات والبنية التحتية'
                        : 'PRODUCTION STACK & DEPENDENCIES'}
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {project.techStack.map((tech, idx) => (
                      <div
                        key={idx}
                        dir="ltr"
                        className="ltr-isolate p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between gap-2 text-left"
                      >
                        <span className="text-xs font-mono font-bold text-zinc-100 truncate">
                          {tech.name}
                        </span>
                        <span className="text-[10px] font-mono text-cyan-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800 shrink-0">
                          {tech.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verification Standards */}
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-emerald-500/30">
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs sm:text-sm font-bold mb-3">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'معايير التحقق الهندسي وجاهزية التشغيل'
                        : 'PRODUCTION VERIFICATION & QUALITY GATES'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-zinc-300 font-sans">
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {isAr
                          ? 'عقود بيانات مهيكلة وتحقق صارم من المدخلات'
                          : 'Strict typed contracts & input boundary validation'}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {isAr
                          ? 'عزل كامل للمفاتيح والمتغيرات البيئية'
                          : 'Zero hardcoded secrets & isolated environment config'}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {isAr
                          ? 'حواجز أمان وقواطع دائرة عند فشل الخدمات الخارجية'
                          : 'Deterministic fallbacks & timeout circuit breakers'}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {isAr
                          ? 'توثيق معماري وواجهات قابلة لإعادة التشغيل'
                          : 'Reproducible local & containerized execution'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-4 sm:px-6 bg-zinc-900/95 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {hasValidGithub && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>{isAr ? 'فحص المستودع على GitHub' : 'Inspect GitHub Repository'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                </a>
              )}

              {hasValidDemo && (
                <a
                  href={project.links.liveDemo!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/70 border border-emerald-700/70 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{isAr ? 'فتح العرض الحي' : 'Open Live Demo'}</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-mono text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors ms-auto"
            >
              {isAr ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen @2x Screenshot Lightbox with Prev / Next Navigation */}
      {lightboxIdx !== null && galleryShots[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'عرض الصورة بملء الشاشة' : 'Fullscreen Screenshot Lightbox'}
          className="fixed inset-0 z-[95] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="w-full max-w-6xl flex items-center justify-between mb-3 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              dir="ltr"
              className="ltr-isolate text-xs font-mono text-zinc-300 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 rounded-lg"
            >
              {project.slug} ({lightboxIdx + 1} / {galleryShots.length})
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={isAr ? 'إغلاق التكبير' : 'Close fullscreen view'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-6xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {galleryShots.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + galleryShots.length) % galleryShots.length)
                }
                aria-label={isAr ? 'الصورة السابقة' : 'Previous screenshot'}
                className="min-h-[44px] min-w-[44px] absolute start-2 sm:start-4 z-10 flex items-center justify-center rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 shadow-xl"
              >
                <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
              </button>
            )}

            <img
              src={galleryShots[lightboxIdx]}
              alt={`${project.title} fullscreen capture ${lightboxIdx + 1}`}
              className="max-h-[80vh] w-auto max-w-full rounded-xl border border-zinc-800 shadow-2xl object-contain"
            />

            {galleryShots.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % galleryShots.length)}
                aria-label={isAr ? 'الصورة التالية' : 'Next screenshot'}
                className="min-h-[44px] min-w-[44px] absolute end-2 sm:end-4 z-10 flex items-center justify-center rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 shadow-xl"
              >
                <ChevronRight className="w-5 h-5 rtl:rotate-180" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};
