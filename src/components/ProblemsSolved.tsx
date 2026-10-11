import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck, Database, Cpu, Bot, Zap, Sparkles , ChevronDown } from 'lucide-react';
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
  const [showAllProblems, setShowAllProblems] = useState(false);

  const problems: DiagnosticProblem[] = [
    {
      id: 'rag-chaos',
      symptom: language === 'ar' ? 'العَرَض 01 // فوضى البيانات غير المهيكلة' : 'Symptom 01 // Unstructured Data Deluge',
      painPoint: language === 'ar'
        ? 'فريقك يغرق في آلاف ملفات الـ PDF أو المبادئ الطبية أو المستندات الداخلية غير القابلة للبحث — مع إهدار ساعات يومياً في التفتيش اليدوي.'
        : 'Your team drowns in thousands of unsearchable PDFs, medical guidelines, or internal docs — losing 3-4 hours daily manually hunting for facts.',
      solutionTitle: language === 'ar' ? 'قاعدة معرفة RAG دلالية هجينة' : 'Hybrid Semantic RAG Knowledge Base',
      engineeringApproach: language === 'ar'
        ? 'فهرسة متجهات خاصة عبر ChromaDB، تجزئة واعية للتنسيق (Layout-aware)، دمج BM25 مع Dense Re-ranking، وتوثيق صارم للمصادر مع انعدام تسرب البيانات.'
        : 'Private in-memory/vector indexing (ChromaDB), layout-aware chunking, BM25 + dense re-ranking, and strict citation traceability with zero cloud data leaks.',
      deliverableBadge: language === 'ar' ? 'بحث محلي فوري بأقل من ثانية' : 'Sub-Second Local Search',
      icon: Database,
    },
    {
      id: 'jupyter-graveyard',
      symptom: language === 'ar' ? 'العَرَض 02 // فخ دفاتر الملاحظات (Notebooks)' : 'Symptom 02 // The "Notebook-Only" Trap',
      painPoint: language === 'ar'
        ? 'النموذج الأولي يعمل داخل Jupyter Notebook، لكنه ينهار أمام الطلبات المتزامنة، ويفتقر لتوثيق الـ API، ولا يمكن تسليمه للمستخدمين.'
        : 'Your prototype works inside a Jupyter Notebook, but crashes on concurrent requests, has zero API schema validation, and cannot be deployed to customers.',
      solutionTitle: language === 'ar' ? 'معمارية Microservices للإنتاج بـ FastAPI' : 'Production API Microservice Architecture',
      engineeringApproach: language === 'ar'
        ? 'معمارية Async ASGI مع Pydantic v2 للتحقق الصارم من المدخلات، توثيق OpenAPI، وتغليف Docker مع 100% اختبارات PyTest مؤتمتة.'
        : 'FastAPI asynchronous wrappers, Pydantic strict data contracts, Docker containerization, health check endpoints, and automated regression testing.',
      deliverableBadge: language === 'ar' ? 'إطلاق دون أي توقف (Zero Downtime)' : 'Zero Downtime Deployment',
      icon: Cpu,
    },
    {
      id: 'manual-drudgery',
      symptom: language === 'ar' ? 'العَرَض 03 // العمليات اليدوية المكلفة' : 'Symptom 03 // Expensive Manual Operations',
      painPoint: language === 'ar'
        ? 'سير العمل اليدوي المتكرر (إثراء البيانات متعدد الخطوات، تحليل الصور) يستنزف ساعات المهندسين ويؤدي لأخطاء بشرية متراكمة.'
        : 'Repetitive human workflows (multi-step data enrichment, recipe generation, image parsing) drain engineering hours and introduce human oversight errors.',
      solutionTitle: language === 'ar' ? 'مسارات عمل ذاتية بالوكلاء بـ LangGraph' : 'Autonomous LangGraph Multi-Agent Workflows',
      engineeringApproach: language === 'ar'
        ? 'آلات حالات دورية مع استدعاء أدوات قطعي (Tavily, Vision OCR)، قواطع دائرة عند الفشل، وتحكم بإشارات الإيقاف الفوري (Abort Signals).'
        : 'Cyclical state machines with deterministic tool execution (Tavily, Vision OCR), circuit-breaker fallbacks, and strict abort-signal cancellation.',
      deliverableBadge: language === 'ar' ? 'توجيه حالات ذاتي (State Routing)' : 'Autonomous State Routing',
      icon: Bot,
    },
    {
      id: 'blind-llm-spend',
      symptom: language === 'ar' ? 'العَرَض 04 // فواتير الـ Cloud API المرتفعة' : 'Symptom 04 // Skyrocketing Cloud API Invoices',
      painPoint: language === 'ar'
        ? 'استخدام نماذج سحابية مكلفة ($20/مليون رمز) لمهام التصنيف التي يمكن أن تعمل أسرع بـ 100 مرة ومجاناً محلياً على الـ CPU/ONNX.'
        : 'Using generic $20/million-token frontier models for classification or sentiment tasks that could run 100x faster and free locally on CPU/ONNX.',
      solutionTitle: language === 'ar' ? 'مقارنة معيارية منهجية للنماذج وتكميمها' : 'Systematic Model Benchmarking & Quantization',
      engineeringApproach: language === 'ar'
        ? 'مصفوفة معيارية لـ 19 نموذجاً (DeBERTa-v3, RoBERTa) مدربة وتخضع للتكميم لتحقيق زمن استدلال <4ms وتكلفة سحابية $0 للرموز.'
        : '19-model empirical matrix (DeBERTa-v3, RoBERTa, DistilBERT, BiLSTM) fine-tuned and quantized to achieve <4ms inference with $0 per-token cloud costs.',
      deliverableBadge: language === 'ar' ? 'خفض التكاليف بأكثر من 90%' : '90%+ Cost Reduction',
      icon: Zap,
    },
  ];

  return (
    <section id="problems" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            {t('problems', 'tag', '02')}
          </span>
          <span className="text-zinc-500 font-mono text-sm">{t('problems', 'code', '// PROBLEM DIAGNOSTICS & VALUE CREATION')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {t('problems', 'title', 'Enterprise Problems I Solve')}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base mt-2 max-w-2xl leading-relaxed">
              {t('problems', 'subtitle', 'Most AI initiatives stall between research notebooks and production deployment. I bridge that gap by engineering robust, tested microservices designed for verifiable accuracy and zero downtime.')}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs font-mono font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20 self-start md:self-auto"
          >
            <span>{language === 'ar' ? 'لديك مشكلة محددة؟ دعنا نتحدث' : "Have a Specific Problem? Let's Talk"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 2x2 Problem Diagnostics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 md:mb-16">
          {problems.map((prob, idx) => {
            const Icon = prob.icon;
            const isHiddenOnMobile = !showAllProblems && idx >= 2;
            return (
              <div
                key={prob.id}
                className={`p-5 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/90 border-t-zinc-700/50 hover:border-zinc-700 transition-all flex-col justify-between shadow-sm ${
                  isHiddenOnMobile ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                    <span className="text-[11px] font-mono text-amber-400 bg-amber-950/40 border border-amber-800/50 px-2.5 py-1 rounded flex items-center gap-1.5">
                      <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>{prob.symptom}</span>
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-1 rounded">
                      {prob.deliverableBadge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-zinc-300 mb-4 sm:mb-6 leading-relaxed italic">
                    "{prob.painPoint}"
                  </p>

                  <div className="pt-3 sm:pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                      <div className="p-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="text-xs sm:text-sm font-semibold text-zinc-100">
                        {prob.solutionTitle}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      {prob.engineeringApproach}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Toggle Button (Saves ~600px of scrolling) */}
        <div className="md:hidden text-center mb-10">
          <button
            onClick={() => setShowAllProblems(!showAllProblems)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
          >
            <span>{showAllProblems ? t('problems', 'collapseBtn', 'Show Fewer Problems') : t('problems', 'expandBtn', 'View All 4 Problem Diagnostics (2 More)')}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAllProblems ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Before / After AI Transformation Workflow Diagram */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 relative overflow-hidden shadow-xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                // Transformation Architecture
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                Before & After: The Engineering Transformation
              </h3>
            </div>
            <span className="hidden sm:inline-flex text-xs font-mono text-zinc-400 bg-zinc-800/80 px-3 py-1 rounded-full border border-zinc-700/80">
              End-to-End Pipeline Modernization
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Column 1: Legacy Chaos */}
            <div className="p-5 rounded-xl bg-zinc-950/80 border border-red-950/70 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider">Legacy Workflow</span>
                  <span className="text-[10px] font-mono text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-900/50">High Friction</span>
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-400">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>Fragmented internal PDFs & manual keyword searching</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>3 to 4 hours daily lost per specialist on research</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>18%+ human error rate on guideline synthesis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>Zero automated audit logs or verifiable citations</span>
                  </li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-500">
                Outcome: Slow operations, high cost, compliance risk
              </div>
            </div>

            {/* Column 2: Engineered Pipeline */}
            <div className="p-5 rounded-xl bg-cyan-950/20 border border-cyan-500/35 flex flex-col justify-between shadow-lg shadow-cyan-950/30">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-cyan-300 font-bold uppercase tracking-wider">Engineered AI System</span>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/60">Mustafa Ashraf Architecture</span>
                </div>
                <div className="space-y-2 text-[11px] sm:text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-300 flex items-center justify-between gap-2">
                    <span className="truncate">01. Ingestion: OCR & layout chunking</span>
                    <span className="text-cyan-400 text-[10px] shrink-0 font-bold">PARSED</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-300 flex items-center justify-between gap-2">
                    <span className="truncate">02. Vector Index: ChromaDB hybrid</span>
                    <span className="text-cyan-400 text-[10px] shrink-0 font-bold">INDEXED</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-300 flex items-center justify-between gap-2">
                    <span className="truncate">03. Orchestration: LangGraph router</span>
                    <span className="text-cyan-400 text-[10px] shrink-0 font-bold">ROUTED</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-900/85 border border-zinc-800 text-zinc-300 flex items-center justify-between gap-2">
                    <span className="truncate">04. Guardrails: Schema & hallucination</span>
                    <span className="text-emerald-400 text-[10px] shrink-0 font-bold">VERIFIED</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-cyan-800/40 text-[11px] font-mono text-cyan-400">
                Delivery: 100% async FastAPI microservice
              </div>
            </div>

            {/* Column 3: High-ROI Outcome */}
            <div className="p-5 rounded-xl bg-zinc-950/80 border border-emerald-950/70 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">Production Result</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/50">Enterprise ROI</span>
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>&lt;420ms</strong> sub-second retrieval across 10 disease classes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>100% grounded citations</strong> linking to verified NCCN clinical literature</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Zero data leakage:</strong> 100% private in-container vector deployment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>48/48 CI/CD tests:</strong> rock-solid reliability under production loads</span>
                  </li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] font-mono text-emerald-400">
                Outcome: Instant adoption, scalable efficiency, clear ROI
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
