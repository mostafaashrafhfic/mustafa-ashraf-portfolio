import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Cpu,
  Bot,
  Zap,
  ChevronDown,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface DiagnosticProblem {
  id: string;
  symptom: string;
  painPoint: string;
  solutionTitle: string;
  engineeringApproach: string;
  deliverableBadge: string;
  icon: React.ElementType;
}

export const ProblemsSolved: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const [showAllProblems, setShowAllProblems] = useState(false);

  const problems: DiagnosticProblem[] = [
    {
      id: 'rag-chaos',
      symptom: isAr ? 'العَرَض 01 // فوضى المستندات غير المهيكلة' : 'Symptom 01 // Unstructured Data Deluge',
      painPoint: isAr
        ? 'فريقك يغرق في آلاف ملفات الـ PDF أو المبادئ الطبية أو المستندات الداخلية غير القابلة للبحث — مع إهدار ساعات يومياً في التفتيش اليدوي.'
        : 'Your team drowns in thousands of unsearchable PDFs, medical guidelines, or internal docs — losing 3–4 hours daily manually hunting for facts.',
      solutionTitle: isAr ? 'قاعدة معرفة RAG دلالية هجينة' : 'Hybrid Semantic RAG Knowledge Base',
      engineeringApproach: isAr
        ? 'فهرسة متجهات خاصة عبر ChromaDB، تجزئة واعية للتنسيق، دمج BM25 مع المتجهات الكثيفة، وتوثيق صارم للمراجع دون تسرب للبيانات.'
        : 'Private vector indexing (ChromaDB), layout-aware chunking, BM25 + dense re-ranking, and strict citation traceability with zero cloud data leaks.',
      deliverableBadge: isAr ? 'بحث محلي بأقل من ثانية' : 'Sub-Second Local Search',
      icon: Database,
    },
    {
      id: 'jupyter-graveyard',
      symptom: isAr ? 'العَرَض 02 // فخ دفاتر الملاحظات (Notebooks)' : 'Symptom 02 // The "Notebook-Only" Trap',
      painPoint: isAr
        ? 'النموذج الأولي يعمل داخل Jupyter Notebook، لكنه ينهار أمام الطلبات المتزامنة، ويفتقر لتوثيق الـ API، ولا يمكن إطلاقه للعملاء.'
        : 'Your prototype works inside a Jupyter Notebook, but crashes on concurrent requests, lacks schema validation, and cannot be shipped to users.',
      solutionTitle: isAr ? 'معمارية Microservices للإنتاج بـ FastAPI' : 'Production API Microservice Architecture',
      engineeringApproach: isAr
        ? 'معمارية Async ASGI مع Pydantic v2 للتحقق الصارم من المدخلات، توثيق OpenAPI، وتغليف Docker مع 100% اختبارات PyTest مؤتمتة.'
        : 'FastAPI asynchronous wrappers, Pydantic strict data contracts, Docker containerization, healthcheck endpoints, and automated regression tests.',
      deliverableBadge: isAr ? 'إطلاق دون توقف (Zero Downtime)' : 'Zero Downtime Deployment',
      icon: Cpu,
    },
    {
      id: 'manual-drudgery',
      symptom: isAr ? 'العَرَض 03 // العمليات اليدوية المتكررة' : 'Symptom 03 // Expensive Manual Operations',
      painPoint: isAr
        ? 'سير العمل اليدوي متعدد الخطوات (إثراء البيانات، قراءة الصور والتقارير) يستنزف ساعات المهندسين ويؤدي لأخطاء بشرية متراكمة.'
        : 'Repetitive multi-step workflows (data enrichment, report parsing, image triage) drain specialist hours and introduce human oversight errors.',
      solutionTitle: isAr ? 'مسارات عمل ذاتية بالوكلاء عبر LangGraph' : 'Autonomous LangGraph Multi-Agent Workflows',
      engineeringApproach: isAr
        ? 'آلات حالات دورية مع استدعاء أدوات قطعي (Tavily, Vision OCR)، قواطع دائرة عند الفشل، وتحكم بإشارات الإيقاف الفوري.'
        : 'Cyclical state machines with deterministic tool execution (Tavily, Vision OCR), circuit-breaker fallbacks, and abort-signal cancellation.',
      deliverableBadge: isAr ? 'توجيه حالات ذاتي منضبط' : 'Autonomous State Routing',
      icon: Bot,
    },
    {
      id: 'blind-llm-spend',
      symptom: isAr ? 'العَرَض 04 // فواتير الـ Cloud API المتضخمة' : 'Symptom 04 // Skyrocketing Cloud API Invoices',
      painPoint: isAr
        ? 'استخدام نماذج سحابية مكلفة لمهام التصنيف وتحليل النصوص التي يمكن أن تعمل أسرع بـ 25 مرة ومجاناً محلياً على المعالج.'
        : 'Using expensive frontier APIs for classification or sentiment tasks that run 25x faster and free locally on quantized CPU models.',
      solutionTitle: isAr ? 'مقارنة معيارية للنماذج وتكميم ONNX' : 'Systematic Model Benchmarking & Quantization',
      engineeringApproach: isAr
        ? 'مصفوفة معيارية لـ 19 نموذجاً (DeBERTa-v3, LightGBM, SVM) مضبوطة ومكممة لتحقيق زمن استدلال <4ms وتكلفة سحابية $0.'
        : '19-model empirical matrix (DeBERTa-v3, LightGBM, Linear SVM) calibrated and quantized to achieve <4ms inference with $0 token fees.',
      deliverableBadge: isAr ? 'خفض التكاليف بأكثر من 90%' : '90%+ Cost Reduction',
      icon: Zap,
    },
  ];

  return (
    <section id="problems" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            07
          </span>
          <span className="text-zinc-400 font-mono text-xs sm:text-sm">
            {t('problems', 'code', '// PRODUCTION PROBLEMS & FAILURE MODES')}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {t('problems', 'title', 'Where AI Systems Fail in Production')}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              {t(
                'problems',
                'subtitle',
                'Notebook prototypes collapse when faced with real-world latency constraints, hallucinations, and unverified outputs. Here is how I solve them.'
              )}
            </p>
          </div>

          <a
            href="#contact"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20 self-start md:self-auto"
          >
            <span>{isAr ? 'لديك تحدٍ مماثل؟ تواصل معي' : "Have a Specific Problem? Let's Talk"}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </a>
        </div>

        {/* 2x2 Problem Diagnostics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 md:mb-14">
          {problems.map((prob, idx) => {
            const Icon = prob.icon;
            const isHiddenOnMobile = !showAllProblems && idx >= 2;
            return (
              <div
                key={prob.id}
                className={`p-5 sm:p-7 rounded-2xl bg-zinc-900/45 border border-zinc-800/90 border-t-zinc-700/50 hover:border-zinc-700 transition-all flex-col justify-between shadow-sm ${
                  isHiddenOnMobile ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono text-amber-400 bg-amber-950/40 border border-amber-800/50 px-2.5 py-1 rounded flex items-center gap-1.5">
                      <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>{prob.symptom}</span>
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-1 rounded">
                      {prob.deliverableBadge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-zinc-300 mb-5 leading-relaxed font-sans">
                    &ldquo;{prob.painPoint}&rdquo;
                  </p>

                  <div className="pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-semibold text-zinc-100">{prob.solutionTitle}</h3>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">{prob.engineeringApproach}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="md:hidden text-center mb-10">
          <button
            type="button"
            onClick={() => setShowAllProblems(!showAllProblems)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
          >
            <span>
              {showAllProblems
                ? t('problems', 'collapseBtn', 'Show Fewer Failure Modes ↑')
                : t('problems', 'expandBtn', 'View All 4 Failure Modes (2 More) ↓')}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAllProblems ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Before / After AI Transformation Workflow Diagram — Fully Localized */}
        <div className="p-5 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 relative overflow-hidden shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 block mb-1">
                {isAr ? '// معمارية التحول التشغيلي' : '// TRANSFORMATION ARCHITECTURE'}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                {isAr ? 'قبل وبعد: أثر الهندسة الإنتاجية' : 'Before & After: The Engineering Transformation'}
              </h3>
            </div>
            <span className="hidden sm:inline-flex text-xs font-mono text-zinc-300 bg-zinc-800/80 px-3 py-1 rounded-full border border-zinc-700/80">
              {isAr ? 'تحديث متكامل لمسارات العمل' : 'End-to-End Pipeline Modernization'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Column 1: Legacy */}
            <div className="p-5 rounded-xl bg-zinc-950/80 border border-red-950/70 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-red-400 font-bold">
                    {isAr ? 'الوضع التقليدي' : 'LEGACY WORKFLOW'}
                  </span>
                  <span className="text-[10px] font-mono text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-900/50">
                    {isAr ? 'احتكاك مرتفع' : 'High Friction'}
                  </span>
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-400 font-sans">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>
                      {isAr
                        ? 'ملفات PDF مبعثرة وبحث يدوي تقليدي بالكلمات'
                        : 'Fragmented internal PDFs & manual keyword searching'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>
                      {isAr
                        ? 'إهدار 3 إلى 4 ساعات يومياً لكل مختص في التقصي'
                        : '3 to 4 hours daily lost per specialist on research'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>
                      {isAr
                        ? 'نسبة خطأ بشري تتجاوز 18% في تجميع التوصيات'
                        : '18%+ human error rate on complex guideline synthesis'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>
                      {isAr
                        ? 'غياب سجلات التدقيق المؤتمتة أو توثيق المراجع'
                        : 'Zero automated audit logs or verifiable citations'}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400">
                {isAr ? 'النتيجة: بطء تشغيلي، تكلفة عالية، ومخاطر امتثال' : 'Outcome: Slow operations, high cost, compliance risk'}
              </div>
            </div>

            {/* Column 2: Engineered Pipeline */}
            <div className="p-5 rounded-xl bg-cyan-950/20 border border-cyan-500/35 flex flex-col justify-between shadow-lg shadow-cyan-950/30">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-cyan-300 font-bold">
                    {isAr ? 'النظام الهندسي المُنفذ' : 'ENGINEERED AI SYSTEM'}
                  </span>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/60">
                    {isAr ? 'معمارية مصطفى أشرف' : 'Mustafa.AI Stack'}
                  </span>
                </div>
                <div className="space-y-2 text-[11px] sm:text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-200 flex items-center justify-between gap-2">
                    <span className="truncate">{isAr ? '01. الاستيعاب: OCR وتجزئة الجداول' : '01. Ingestion: OCR & layout chunking'}</span>
                    <span className="text-cyan-400 text-[10px] shrink-0 font-bold">PARSED</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-200 flex items-center justify-between gap-2">
                    <span className="truncate">{isAr ? '02. الفهرسة: ChromaDB هجين + RRF' : '02. Vector Index: ChromaDB hybrid'}</span>
                    <span className="text-cyan-400 text-[10px] shrink-0 font-bold">INDEXED</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-200 flex items-center justify-between gap-2">
                    <span className="truncate">{isAr ? '03. التنسيق: موجه LangGraph الدوري' : '03. Orchestration: LangGraph router'}</span>
                    <span className="text-cyan-400 text-[10px] shrink-0 font-bold">ROUTED</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-200 flex items-center justify-between gap-2">
                    <span className="truncate">{isAr ? '04. الحماية: فحص Pydantic والهلوسة' : '04. Guardrails: Schema & grounding'}</span>
                    <span className="text-emerald-400 text-[10px] shrink-0 font-bold">VERIFIED</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-cyan-800/40 text-[11px] font-mono text-cyan-400">
                {isAr ? 'التسليم: خدمة FastAPI لاتزامنية داخل Docker' : 'Delivery: 100% async FastAPI microservice'}
              </div>
            </div>

            {/* Column 3: Outcome */}
            <div className="p-5 rounded-xl bg-zinc-950/80 border border-emerald-950/70 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    {isAr ? 'نتيجة التشغيل الفعلي' : 'PRODUCTION RESULT'}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/50">
                    {isAr ? 'عائد مؤسسي مقاس' : 'Enterprise ROI'}
                  </span>
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-300 font-sans">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      {isAr ? (
                        <>
                          استرجاع في أقل من <strong dir="ltr">420ms</strong> عبر 10 تخصصات سريرية
                        </>
                      ) : (
                        <>
                          <strong>&lt;420ms</strong> sub-second retrieval across 10 disease classes
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'إسناد موثق للمراجع بنسبة 100% من أدلة NCCN المعتمدة'
                        : '100% grounded citations linking to verified NCCN literature'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? 'صفر تسرب للبيانات بفضل التشغيل المعزول داخل الحاويات'
                        : 'Zero data leakage: 100% private in-container vector deployment'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      {isAr
                        ? '48/48 اختباراً ناجحاً يضمن ثبات الخدمة تحت الضغط'
                        : '48/48 CI/CD tests ensuring rock-solid production stability'}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] font-mono text-emerald-400">
                {isAr ? 'النتيجة: اعتماد فوري، كفاءة قابلة للتوسع، وعائد واضح' : 'Outcome: Instant adoption, scalable efficiency, clear ROI'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
