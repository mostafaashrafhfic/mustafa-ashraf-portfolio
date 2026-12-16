// Interactive 1-click Lens Switcher Bar & lens telemetry metadata bound directly to usePortfolioConfig().

import React from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ActiveLens, usePortfolioConfig } from '../context/PortfolioConfigContext';

export interface LensProofPill {
  val: string;
  labelEn: string;
  labelAr: string;
  accent?: 'cyan' | 'emerald';
}

const LENS_PROOF_BY_ID: Record<string, LensProofPill[]> = {
  flagship: [
    { val: '11', labelEn: 'Production Systems', labelAr: 'منظومة إنتاجية', accent: 'cyan' },
    { val: '48/48', labelEn: 'CI Tests Passing', labelAr: 'اختبار CI ناجح', accent: 'emerald' },
    { val: '<4ms', labelEn: 'CPU ONNX Inference', labelAr: 'استدلال محلي', accent: 'cyan' },
  ],
  ai: [
    { val: '52+', labelEn: 'Routed Models', labelAr: 'نموذج مدعوم', accent: 'cyan' },
    { val: '48/48', labelEn: 'PyTests Passing', labelAr: 'اختبار PyTest', accent: 'emerald' },
    { val: '100%', labelEn: 'Schema Validated', labelAr: 'تحقق Pydantic', accent: 'cyan' },
  ],
  rag: [
    { val: '100%', labelEn: 'Cited Evidence', labelAr: 'إسناد للمراجع', accent: 'emerald' },
    { val: 'RRF k=60', labelEn: 'Hybrid Reranking', labelAr: 'ترتيب هجين', accent: 'cyan' },
    { val: '$0', labelEn: 'Cloud Vector Egress', labelAr: 'تسرب سحابي', accent: 'emerald' },
  ],
  agents: [
    { val: '13', labelEn: 'Live MCP Tools', labelAr: 'أداة MCP حية', accent: 'cyan' },
    { val: '<250ms', labelEn: 'Bilingual OCR HUD', labelAr: 'إدراك بصري OCR', accent: 'emerald' },
    { val: '48/48', labelEn: 'Async CI Tests', labelAr: 'اختبارات CI', accent: 'emerald' },
  ],
  automation: [
    { val: '<250ms', labelEn: 'UIA + OCR Loop', labelAr: 'استجابة بصرية', accent: 'cyan' },
    { val: 'MV3', labelEn: 'Local-First Extension', labelAr: 'إضافة متصفح آمنة', accent: 'emerald' },
    { val: 'TLS 1.3', labelEn: 'Consent Guarded', labelAr: 'تشفير وتحكم', accent: 'cyan' },
  ],
  ml: [
    { val: '19', labelEn: 'Benchmarked Models', labelAr: 'معمارية مقيمة', accent: 'cyan' },
    { val: '<4ms', labelEn: 'CPU Latency', labelAr: 'زمن الاستدلال', accent: 'emerald' },
    { val: '23,486', labelEn: 'Evaluated Corpus', labelAr: 'عينة اختبار', accent: 'cyan' },
  ],
  apps: [
    { val: 'EXE + APK', labelEn: 'Cross-Platform Sync', labelAr: 'سطح مكتب وموبايل', accent: 'emerald' },
    { val: 'WebCrypto', labelEn: 'Signed Offline Sync', labelAr: 'مزامنة مشفرة', accent: 'cyan' },
    { val: 'EN / AR', labelEn: 'Native RTL & LTR', labelAr: 'ثنائي اللغة', accent: 'cyan' },
  ],
  media: [
    { val: '3 APIs', labelEn: 'YT / Meta v21 / TikTok', labelAr: 'نشر API مباشر', accent: 'cyan' },
    { val: 'Whisper', labelEn: 'Frame Audio Sync', labelAr: 'مزامنة صوتية', accent: 'emerald' },
    { val: '26+', labelEn: 'ASR & Voice Engines', labelAr: 'محرك صوتي', accent: 'cyan' },
  ],
};

export function getProofPillsForLens(lens: ActiveLens): LensProofPill[] {
  return LENS_PROOF_BY_ID[lens.id] || LENS_PROOF_BY_ID.flagship;
}

export function resolveArchTabForLens(lens: ActiveLens): 'rag' | 'agents' | 'ml' {
  const id = lens.id.toLowerCase();
  if (id === 'ml' || id === 'data') return 'ml';
  if (id === 'agents' || id === 'automation' || id === 'apps' || id === 'media') return 'agents';
  if (id === 'rag' || id === 'ai' || id === 'flagship') return 'rag';

  const firstSlug = lens.slugs[0] || '';
  if (firstSlug === 'sentiment-onnx' || firstSlug === 'urbanmind-ai') return 'ml';
  if (
    firstSlug === 'aistudio-gateway' ||
    firstSlug === 'desktop-pilot' ||
    firstSlug === 'chef-ai-pro' ||
    firstSlug === 'momation-studio' ||
    firstSlug === 'fillbridge' ||
    firstSlug === 'sawt-studio'
  ) {
    return 'agents';
  }
  return 'rag';
}

export const LensSwitcherBar: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { activeLens, allLenses, navigateToLens } = usePortfolioConfig();

  return (
    <div className={`relative w-full max-w-[70rem] mx-auto ${className}`}>
      <div
        role="navigation"
        aria-label={isAr ? 'تبديل عدسة التخصص الهندسي' : 'Engineering Focus Lens Switcher'}
        className="flex items-center lg:flex-wrap lg:justify-center gap-1 overflow-x-auto lg:overflow-x-visible no-scrollbar py-1.5 px-2 pe-8 lg:pe-2 rounded-2xl bg-zinc-900/85 backdrop-blur-sm border border-zinc-800 shadow-inner snap-x"
      >
        <span
          title={isAr ? 'تبديل عدسة التخصص الهندسي' : 'Engineering Focus Lens'}
          aria-hidden="true"
          className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-cyan-400 shrink-0 select-none"
        >
          <Compass className="w-3.5 h-3.5" />
        </span>

        {allLenses.map((lens) => {
          const isActive = !activeLens.isCustomDealRoom && activeLens.id === lens.id;
          return (
            <button
              key={lens.id}
              type="button"
              onClick={() => navigateToLens(lens.id)}
              aria-pressed={isActive}
              className={`min-h-[44px] sm:min-h-[36px] px-2.5 py-1.5 rounded-xl text-[11px] xl:text-xs font-mono whitespace-nowrap transition-colors duration-75 active:scale-95 shrink-0 snap-start flex items-center gap-1.5 ${
                isActive
                  ? 'bg-cyan-400 text-zinc-950 font-bold shadow-sm'
                  : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80'
              }`}
            >
              <span>{isAr ? lens.labelAr : lens.labelEn}</span>
            </button>
          );
        })}

        {activeLens.isCustomDealRoom && (
          <button
            type="button"
            onClick={() => navigateToLens('flagship', { forClient: null })}
            className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap bg-emerald-400/15 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-400/25 transition-colors duration-75 active:scale-95 shrink-0 flex items-center gap-1.5 ms-auto lg:ms-0"
          >
            <RotateCcw className="w-3 h-3 shrink-0" />
            <span>{isAr ? 'عرض الثلاثية العامة' : 'Reset to Flagship'}</span>
          </button>
        )}
      </div>
      {/* Subtle swipe-fade indicator on narrow screens so users immediately notice horizontal lenses */}
      <div
        aria-hidden="true"
        className="pointer-events-none lg:hidden absolute inset-y-1 end-0 w-10 rounded-e-2xl bg-gradient-to-l rtl:bg-gradient-to-r from-zinc-950/95 via-zinc-950/55 to-transparent"
      />
    </div>
  );
};
