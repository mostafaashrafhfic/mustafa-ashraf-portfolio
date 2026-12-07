// Section 4 — Production AI Failure Modes Diagnosed & Fixed + Verifiable Repo-Mapped Stack (0% vanity bars).

import React from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Check,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

export const CapabilitiesSection: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { ref, isRevealed } = useIntersectionReveal();

  const failureModes = [
    {
      id: 'hallucination',
      symptom: isAr ? 'الهلوسة والإجابات غير المسندة لمصدر' : 'Hallucinations & Uncited Answers',
      problem: isAr
        ? 'الاعتماد على تشابه المتجهات الخام فقط يخطئ في المصطلحات الدقيقة والجداول الطبية والقانونية، ويختلق مراجع غير موجودة.'
        : 'Raw cosine lookup misses domain acronyms and multi-column tables, causing models to invent plausible-sounding facts.',
      fixTitle: isAr ? 'استرجاع هجين BM25 + RRF وبوابة إسناد صارمة' : 'Hybrid BM25 + RRF & Citation Gate',
      fixDesc: isAr
        ? 'دمج البحث النصي مع المتجهات الكثيفة وإعادة الترتيب، مع قاطع يرفض أي إجابة لا ترتبط بفقرة موثقة.'
        : 'Fuses lexical BM25 with dense vectors via Reciprocal Rank Fusion and aborts synthesis if source anchors are missing.',
      proofLabel: 'OncoRAG Ultra',
      proofHash: '#project-oncorag',
      icon: Database,
    },
    {
      id: 'latency',
      symptom: isAr ? 'قفزات زمن الاستجابة وتضخم فواتير السحابة' : 'Latency Spikes & Cloud Token Burn',
      problem: isAr
        ? 'تمرير مهام التصنيف عالية الكثافة إلى واجهات سحابية ثقيلة يرفع زمن الرد لثوانٍ ويكلف مئات الدولارات شهرياً.'
        : 'Routing high-volume classification or scoring through frontier cloud LLMs adds multi-second lag and runaway API bills.',
      fixTitle: isAr ? 'مقارنة 19 نموذجاً وتكميم INT8 ONNX محلياً' : '19-Model Benchmark & INT8 ONNX Runtime',
      fixDesc: isAr
        ? 'تقييم تجريبي لاختيار أخف معمارية معايرة وتصديرها لـ ONNX لتحقيق استدلال في أقل من 4ms بتكلفة توكن صفرية.'
        : 'Empirical benchmarking + INT8 graph quantization delivering sub-4ms CPU inference at $0 per-token cost.',
      proofLabel: isAr ? 'مصفوفة ONNX (19 نموذجاً)' : '19-Model ONNX API',
      proofHash: '#project-sentiment-onnx',
      icon: Zap,
    },
    {
      id: 'runaway-loops',
      symptom: isAr ? 'حلقات الوكلاء اللانهائية وتعليق الأدوات' : 'Runaway Agent Loops & Hung Tool Calls',
      problem: isAr
        ? 'الوكلاء المفتوحون بلا سقف تكرار أو مهلة زمنية يعلقون عند بطء الواجهات الخارجية ويستنفدون الحصص.'
        : 'Unbounded autonomous loops hang indefinitely on upstream timeouts and exhaust model quotas without producing output.',
      fixTitle: isAr ? 'آلات حالات LangGraph وبوابة تدوير الحصص' : 'Bounded State Graphs & Quota Failover',
      fixDesc: isAr
        ? 'تحديد سقف تكرار قطعي وإشارات AbortController مع بوابة متعددة الحسابات تبدل المزود تلقائياً.'
        : 'Hard recursion caps, explicit AbortController timeouts, and multi-account gateway failover backed by 48/48 CI tests.',
      proofLabel: 'AIStudio2API v3 • Chef AI',
      proofHash: '#project-aistudio-gateway',
      icon: Bot,
    },
    {
      id: 'unverified-io',
      symptom: isAr ? 'انحراف المخرجات وتسرب البيانات الحساسة' : 'Unverified Outputs & Sensitive Data Egress',
      problem: isAr
        ? 'النصوص الحرة غير المهيكلة تكسر الأنظمة الخلفية، وإرسال البيانات الحساسة للسحابة العامة يخلق مخاطر امتثال.'
        : 'Free-text LLM responses break downstream parsers, while sending private records to third-party clouds violates privacy.',
      fixTitle: isAr ? 'عقود Pydantic v2 وتنفيذ محلي معزول' : 'Typed Pydantic Contracts & Local-First Execution',
      fixDesc: isAr
        ? 'تحقق صارم من المخططات، وتخزين متجهات داخل الحاوية، وتوقيع WebCrypto مع شاشة إذن مسبق لأتمتة النظام.'
        : 'Strict Pydantic v2 schema validation, in-container vector stores, WebCrypto offline sync, and consent-first OS HUDs.',
      proofLabel: 'Desktop Pilot • Smart Ledger v6',
      proofHash: '#project-desktop-pilot',
      icon: ShieldCheck,
    },
  ];

  const categoryTranslationsAr = [
    { title: 'الاسترجاع الهجين والوسائط المتعددة', subtitle: 'RAG والرؤية والصوت' },
    { title: 'الوكلاء وبروتوكول MCP والبوابات', subtitle: 'التنسيق وإدارة الحصص' },
    { title: 'تعلّم الآلة والبيانات المكانية وONNX', subtitle: 'التقييم وتسريع الاستدلال' },
    { title: 'الأنظمة الخلفية والتطبيقات والاختبارات', subtitle: 'الإنتاج متعدد المنصات' },
  ];

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layers className="w-4 h-4 text-cyan-400" />;
      case 1:
        return <Bot className="w-4 h-4 text-emerald-400" />;
      case 2:
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      default:
        return <Wrench className="w-4 h-4 text-amber-400" />;
    }
  };

  const openProjectHash = (hash: string) => {
    window.location.hash = hash;
    const workEl = document.getElementById('work');
    if (workEl) {
      const y = workEl.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <section
      id="capabilities-inner"
      className="py-16 sm:py-22 bg-zinc-950 border-t border-zinc-900 relative text-start"
      ref={ref}
    >
      {/* Legacy anchor aliases */}
      <div id="problems" className="absolute -top-20" aria-hidden="true" />
      <div id="skills" className="absolute -top-20" aria-hidden="true" />
      <div id="radar" className="absolute -top-20" aria-hidden="true" />

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${
          isRevealed ? 'is-revealed' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal-child">
          <div className="max-w-3xl">
            <h2 className="heading-section font-bold text-zinc-100">
              {t(
                'capabilities',
                'title',
                isAr
                  ? 'تشخيص أعطال الإنتاج والمكدس التقني الموثق'
                  : 'Production Failure Modes & Verifiable Stack'
              )}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 leading-relaxed font-sans">
              {t('capabilities', 'subtitle')}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 self-start md:self-auto shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span>
              {isAr
                ? '0% أشرطة نسب وهمية • 100% مرتبط بمستودعات حقيقية'
                : '0% Vanity Bars • 100% Repo-Mapped'}
            </span>
          </div>
        </div>

        {/* Part A: 4 Production Failure Modes Paired with Shipped Fixes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12 reveal-child">
          {failureModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <div
                key={mode.id}
                className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono text-amber-300 bg-amber-950/45 border border-amber-800/50 px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{mode.symptom}</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans mb-4">
                    {mode.problem}
                  </p>

                  <div className="pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="text-sm font-bold text-zinc-100">{mode.fixTitle}</h3>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                      {mode.fixDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-zinc-500">
                    {isAr ? 'الدليل المنشور:' : 'Verified in:'}
                  </span>
                  <button
                    type="button"
                    onClick={() => openProjectHash(mode.proofHash)}
                    className="min-h-[36px] inline-flex items-center gap-1 text-xs font-mono font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span dir="ltr" className="ltr-isolate">
                      {mode.proofLabel}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Part B: 4-Column Verifiable Production Stack (Zero Percentage Bars) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-child">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const catAr = categoryTranslationsAr[idx];
            return (
              <div
                key={cat.title}
                className="rounded-2xl p-5 bg-zinc-900/50 border border-zinc-800/90 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 shrink-0">
                      {getCategoryIcon(idx)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-zinc-100">
                        {isAr && catAr ? catAr.title : cat.title}
                      </h3>
                      <p className="text-[11px] font-mono text-zinc-400">
                        {isAr && catAr ? catAr.subtitle : cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-zinc-800/80">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="px-2.5 py-2 rounded-lg bg-zinc-950/75 border border-zinc-800/70 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span
                            dir="ltr"
                            className="ltr-isolate text-xs font-medium text-zinc-200 font-sans truncate"
                          >
                            {skill.name}
                          </span>
                        </div>
                        {skill.tag && (
                          <span
                            dir="ltr"
                            className="ltr-isolate text-[10px] font-mono text-zinc-400 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800 shrink-0"
                          >
                            {skill.tag}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {cat.repoSlug && (
                  <button
                    type="button"
                    onClick={() => openProjectHash(`#project-${cat.repoSlug}`)}
                    className="mt-4 pt-3 border-t border-zinc-800/60 w-full flex items-center justify-between text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors text-start"
                  >
                    <span className="truncate">
                      {isAr ? cat.repoProofAr : cat.repoProofEn}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 shrink-0" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
