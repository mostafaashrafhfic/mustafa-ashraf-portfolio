// 6-stage interactive Clinical Hybrid RAG & AJCC deterministic staging pipeline inspector.

import React, { useState } from 'react';
import { Github, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface OncoRagFlowProps {
  embedded?: boolean;
}

export const OncoRagFlow: React.FC<OncoRagFlowProps> = ({ embedded = false }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [activeStep, setActiveStep] = useState(0);

  const steps = isAr
    ? [
        {
          id: 'query',
          num: '01',
          title: 'استيعاب الاستعلام والتقارير',
          system: 'PYMUPDF + VISION OCR',
          input: 'الملاحظات السريرية، تقارير الأنسجة PDF، أو استعلامات الطفرات (مثل BRAF V600E)',
          telemetry: 'PHI Anonymized • Latency: 18ms • Layout-Aware Parser',
          detail:
            'استخراج المؤشرات الحيوية الجدولية والملاحظات النسيجية عبر PyMuPDF مع حماية خصوصية بيانات المريض بالكامل.',
        },
        {
          id: 'retrieval',
          num: '02',
          title: 'الاسترجاع الهجين الكثيف والنصي',
          system: 'CHROMADB + BM25',
          input: 'مقاطع أدلة NCCN المفهرسة محلياً بتضمينات سريرية متخصصة',
          telemetry: 'bge-large-en-v1.5 • Top-K (K=12) • Local ChromaDB ($0 egress)',
          detail:
            'تنفيذ بحث متوازي يجمع بين التشابه الدلالي للمتجهات والمطابقة النصية الدقيقة BM25 عبر 10 أدلة أورام معتمدة.',
        },
        {
          id: 'reranking',
          num: '03',
          title: 'إعادة الترتيب عبر Cross-Encoder',
          system: 'RRF (k=60)',
          input: 'المقاطع المرشحة المقيمة حسب الصلة الدلالية والمصطلحات الطبية الدقيقة',
          telemetry: 'Reciprocal Rank Fusion • Score > 0.72 • Top 4 Chunks',
          detail:
            'إعادة ترتيب المقاطع المسترجعة لاستبعاد السياق العام وإبراز معايير تحديد المرحلة والبروتوكول العلاجي.',
        },
        {
          id: 'context',
          num: '04',
          title: 'تجميع السياق والمؤشرات الحيوية',
          system: 'PYDANTIC v2 CONTRACT',
          input: 'حمولة سياق مهيكلة تدمج مؤشرات المريض مع المراجع المحققة',
          telemetry: '1,840 Tokens • Context Precision: 98.4% • Domain Gate: PASS',
          detail:
            'بناء عقود بيانات Pydantic صارمة تربط مؤشرات المريض الحيوية بنصوص NCCN وجداول أبعاد الورم.',
        },
        {
          id: 'generation',
          num: '05',
          title: 'التوليد المقيد بحواجز الأمان',
          system: 'GROUNDED SYNTHESIS',
          input: 'توليد إكلينيكي مقيد حصرياً بالسياق الموثق المسترجع',
          telemetry: 'Temperature: 0.0 • Off-Guideline Drug Blocker: Strict 100%',
          detail:
            'صياغة التوصية السريرية مع قواطع أمان توقف التوليد فوراً إذا ظهر أي اسم دوائي غير موثق في السياق المسترجع.',
        },
        {
          id: 'answer',
          num: '06',
          title: 'حساب مرحلة AJCC والتقرير الموثق',
          system: 'AJCC 4-FACTOR ENGINE',
          input: 'تقرير سريري مهيكل وموثق بأرقام الصفحات والأدلة الرسمية',
          telemetry: 'Deterministic Python Staging • 100% Traceable Citations',
          detail:
            'إصدار تصنيف حسابي قطعي لمرحلة الورم (Stage IA-IV) مشفوعاً بروابط مرجعية مباشرة من أدلة NCCN للطبيب والمريض.',
        },
      ]
    : [
        {
          id: 'query',
          num: '01',
          title: 'Query & Scan Ingestion',
          system: 'PYMUPDF + VISION OCR',
          input: 'Patient clinical notes, histology PDF scans, or mutation queries (e.g. BRAF V600E)',
          telemetry: 'PHI Anonymized • Latency: 18ms • Layout-Aware Parser',
          detail:
            'Extracts tabular lab biomarkers and histology notes using layout-aware PyMuPDF parsing with zero external data exposure.',
        },
        {
          id: 'retrieval',
          num: '02',
          title: 'Hybrid Dense & Sparse Search',
          system: 'CHROMADB + BM25',
          input: 'Pre-indexed NCCN clinical guideline chunks with specialized embeddings',
          telemetry: 'bge-large-en-v1.5 • Top-K (K=12) • Local ChromaDB ($0 egress)',
          detail:
            'Executes parallel dense vector lookup coupled with BM25 sparse keyword matching across 10 validated oncology guidelines.',
        },
        {
          id: 'reranking',
          num: '03',
          title: 'Cross-Encoder Reranking',
          system: 'RRF (k=60)',
          input: 'Candidate chunks scored by semantic relevance and exact acronym match',
          telemetry: 'Reciprocal Rank Fusion • Score > 0.72 • Top 4 Chunks',
          detail:
            'Re-orders guideline candidates to eliminate noisy general context and surface exact staging and regimen criteria.',
        },
        {
          id: 'context',
          num: '04',
          title: 'Context & Biomarker Assembly',
          system: 'PYDANTIC v2 CONTRACT',
          input: 'Typed context payload fusing patient staging markers with verified chunks',
          telemetry: '1,840 Tokens • Context Precision: 98.4% • Domain Gate: PASS',
          detail:
            'Constructs strict Pydantic v2 contracts pairing patient biomarkers with NCCN text chunks and tumor dimension tables.',
        },
        {
          id: 'generation',
          num: '05',
          title: 'Guardrailed Synthesis',
          system: 'GROUNDED SYNTHESIS',
          input: 'Clinical synthesis constrained strictly to assembled evidence',
          telemetry: 'Temperature: 0.0 • Off-Guideline Drug Blocker: Strict 100%',
          detail:
            'Synthesizes clinical rationale with hard guardrails that abort if any unverified or off-guideline drug name appears.',
        },
        {
          id: 'answer',
          num: '06',
          title: 'Deterministic Staging & Citation',
          system: 'AJCC 4-FACTOR ENGINE',
          input: 'Structured clinical report anchored to exact guideline sections',
          telemetry: 'Deterministic Python Staging • 100% Traceable Citations',
          detail:
            'Computes deterministic 4-factor AJCC cancer staging (Stage IA-IV) backed by traceable NCCN section citations.',
        },
      ];

  return (
    <div
      className={`p-5 sm:p-6 rounded-2xl bg-zinc-900/55 border border-zinc-800 relative overflow-hidden text-start ${
        embedded ? '' : 'my-6'
      }`}
    >
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800 mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-zinc-100 flex flex-wrap items-center gap-2">
            <span>
              {isAr
                ? 'OncoRAG Ultra: مسار الاسترجاع السريري الهجين (6 مراحل)'
                : 'OncoRAG Ultra: 6-Stage Clinical Hybrid Retrieval Flow'}
            </span>
            <span className="text-[11px] font-mono font-normal text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 shrink-0" />
              <span>{isAr ? '100% إسناد موثق للمراجع' : '100% Citation Grounded'}</span>
            </span>
          </h3>
        </div>

        <a
          href="https://github.com/mostafaashrafhfic/OncoRAG-ULTRA-RAG-"
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono text-zinc-200 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors self-start sm:self-auto"
        >
          <Github className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span dir="ltr" className="ltr-isolate">
            OncoRAG Repo
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 rtl:-scale-x-100 shrink-0" />
        </a>
      </div>

      {/* 6-Stage Pipeline Selector Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-5" role="tablist">
        {steps.map((st, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              key={st.id}
              onClick={() => setActiveStep(idx)}
              className={`min-h-[82px] p-3 rounded-xl border text-start transition-colors flex flex-col justify-between ${
                isActive
                  ? 'bg-cyan-950/50 border-cyan-400 text-cyan-300'
                  : 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1.5">
                <span
                  dir="ltr"
                  className="ltr-isolate text-[11px] font-mono font-bold text-cyan-400"
                >
                  {st.num}
                </span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </div>
              <span className="text-xs font-semibold text-zinc-100 leading-snug line-clamp-2 mb-1">
                {st.title}
              </span>
              <span
                dir="ltr"
                className="ltr-isolate text-[10px] font-mono text-zinc-400 block truncate"
              >
                {st.system}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Telemetry Panel */}
      <div
        role="tabpanel"
        className="p-4 sm:p-5 rounded-xl bg-zinc-950/90 border border-zinc-800 text-start"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              dir="ltr"
              className="ltr-isolate text-xs font-mono font-bold text-cyan-400"
            >
              STAGE {steps[activeStep].num}
            </span>
            <h4 className="text-sm sm:text-base font-bold text-zinc-100">
              {steps[activeStep].title}
            </h4>
          </div>
          <span
            dir="ltr"
            className="ltr-isolate text-[11px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-2.5 py-0.5 rounded self-start sm:self-auto"
          >
            {steps[activeStep].system}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed mb-4">
          {steps[activeStep].detail}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-zinc-800/80 text-xs">
          <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800">
            <span className="font-mono text-zinc-400 block text-[10px] mb-1">
              {isAr ? 'عقد المدخلات:' : 'INPUT CONTRACT:'}
            </span>
            <span className="text-zinc-200 font-sans">{steps[activeStep].input}</span>
          </div>
          <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800">
            <span className="font-mono text-zinc-400 block text-[10px] mb-1">
              {isAr ? 'قياسات المرحلة:' : 'RUNTIME TELEMETRY:'}
            </span>
            <span
              dir="ltr"
              className="ltr-isolate font-mono text-cyan-300 block text-left"
            >
              {steps[activeStep].telemetry}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
