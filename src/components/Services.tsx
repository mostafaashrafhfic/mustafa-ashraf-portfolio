import React, { useState } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Clock,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RoiCalculator } from './RoiCalculator';

interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  contactServiceValue: string;
  pricingAnchor: string;
}

interface EngagementModel {
  title: string;
  duration: string;
  scope: string;
  bestFor: string;
  contactServiceValue: string;
}

interface ServicesProps {
  onSelectService?: (serviceType: string, initialMessage?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const [isSprintOpenMobile, setIsSprintOpenMobile] = useState(false);
  const [isManifestoOpenMobile, setIsManifestoOpenMobile] = useState(false);

  const handleInquire = (serviceValue: string, initialMessage?: string) => {
    if (onSelectService) {
      onSelectService(serviceValue, initialMessage);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services: ServiceItem[] = [
    {
      id: 'rag-systems',
      badge: isAr ? 'الحل 01' : 'SOLUTION 01',
      title: isAr ? 'أنظمة RAG المؤسسية واسترجاع المعرفة' : 'Enterprise RAG & Knowledge Retrieval',
      description: isAr
        ? 'تحويل المستندات الداخلية والأدلة الطبية والبيانات الجدولية إلى خدمات بحث محادثية موثقة بنسبة 100% بالمراجع ودون هلوسة.'
        : 'Transform internal documents, clinical literature, and tabular datasets into cited microservices with 100% source traceability and zero hallucinations.',
      deliverables: isAr
        ? [
            'خط تجزئة ذكي يحترم الجداول والتنسيق البصري لملفات PDF',
            'قاعدة متجهات محلية أو خاصة (ChromaDB / Qdrant) بفلترة دقيقة',
            'استرجاع هجين يدمج BM25 النصي مع المتجهات الكثيفة (RRF)',
            'حواجز أمان تمنع الإجابة خارج النطاق الموثق',
            'خدمة FastAPI في حاوية Docker مع توثيق OpenAPI كامل',
          ]
        : [
            'Custom layout-aware PDF & multimodal chunking pipeline',
            'Persistent vector store (ChromaDB / Qdrant) with metadata filtering',
            'Hybrid BM25 sparse + dense semantic re-ranking (RRF)',
            'Domain citation validation & strict out-of-domain guardrails',
            'Containerized FastAPI microservice with OpenAPI Swagger specs',
          ],
      techStack: ['ChromaDB', 'FastAPI', 'LangChain', 'Python', 'Docker'],
      timeline: isAr ? 'تسليم خلال 2 - 4 أسابيع' : '2 - 4 Weeks Delivery',
      contactServiceValue: 'Build Custom AI / Clinical RAG System',
      pricingAnchor: isAr ? 'سبرنت 2 - 4 أسابيع • نطاق ومراحل محددة' : '2 - 4 Wk Sprint • Fixed Milestone Scope',
    },
    {
      id: 'agentic-systems',
      badge: isAr ? 'الحل 02' : 'SOLUTION 02',
      title: isAr ? 'الأنظمة الوكيلة ومسارات الأتمتة بـ LangGraph' : 'Autonomous Multi-Agent Systems & Workflows',
      description: isAr
        ? 'بناء مسارات عمل ذكية متعددة الحالات تنسق بين وكلاء متخصصين، وتستدعي واجهات خارجية، وتصحح أخطاءها ذاتياً بأمان.'
        : 'Build stateful, self-correcting AI workflows that coordinate specialized agent nodes, call external APIs, and handle complex operations safely.',
      deliverables: isAr
        ? [
            'معمارية آلة حالات دورية منضبطة عبر LangGraph',
            'استدعاء قطعي للأدوات (بحث الويب، قواعد البيانات، OCR)',
            'حلقات تقييم وتصحيح ذاتي مع قواطع دائرة ضد الهلوسة',
            'تحليل متعدد الوسائط للصور والإيصالات والمسحات الضوئية',
            'جناح اختبارات PyTest كامل مع إشارات إيقاف فوري AbortController',
          ]
        : [
            'LangGraph cyclical state machine architecture',
            'Deterministic tool execution (Web search, DB query, OCR)',
            'Self-healing evaluator loops with hallucination circuit breakers',
            'Multimodal Vision parsing (photos, receipts, scans)',
            'Full PyTest async integration suite with AbortController handling',
          ],
      techStack: ['LangGraph', 'Gemini Vision', 'Tavily Search', 'AsyncIO', 'PyTest'],
      timeline: isAr ? 'تسليم خلال 3 - 5 أسابيع' : '3 - 5 Weeks Delivery',
      contactServiceValue: 'Autonomous Multi-Agent Workflow (LangGraph)',
      pricingAnchor: isAr ? 'سبرنت 3 - 5 أسابيع • نطاق ومراحل محددة' : '3 - 5 Wk Sprint • Fixed Milestone Scope',
    },
    {
      id: 'ml-pipelines',
      badge: isAr ? 'الحل 03' : 'SOLUTION 03',
      title: isAr ? 'ضبط النماذج والمقارنة المعيارية وتسريع الاستدلال' : 'Custom ML Pipelines, Fine-Tuning & Benchmarking',
      description: isAr
        ? 'مقارنة منهجية بين النماذج المفتوحة، وضبط المصنفات التخصصية، ونشر خدمات استدلال فائقة السرعة بتكلفة سحابية صفرية.'
        : 'Systematically benchmark open-source models, fine-tune domain classifiers, and deploy ultra-low-latency inference microservices.',
      deliverables: isAr
        ? [
            'مصفوفة تقييم ومقارنة شاملة لما يصل إلى 19 معمارية نموذج',
            'ضبط دقيق للنماذج على بيانات القطاع (DeBERTa-v3, LightGBM)',
            'تحويل لـ ONNX Runtime وتكميم INT8 لزمن استجابة أقل من 5ms',
            'معالجة بيانات إنتاجية مع رصد انحراف البيانات (Drift)',
            'نشر REST API عالي الإنتاجية دون رسوم توكن شهرية',
          ]
        : [
            'Comprehensive multi-model evaluation matrix (up to 19 models)',
            'Domain-specific tokenization & fine-tuning (DeBERTa-v3, LightGBM)',
            'ONNX Runtime conversion & INT8 quantization for sub-5ms latency',
            'Production data pre-processing and automated drift checks',
            'Zero-token-fee high-throughput REST API deployment',
          ],
      techStack: ['PyTorch', 'HuggingFace', 'ONNX Runtime', 'FastAPI', 'LightGBM'],
      timeline: isAr ? 'تسليم خلال 2 - 4 أسابيع' : '2 - 4 Weeks Delivery',
      contactServiceValue: 'Model Benchmarking & Low-Latency Deployment',
      pricingAnchor: isAr ? 'سبرنت 2 - 4 أسابيع • نطاق ومراحل محددة' : '2 - 4 Wk Sprint • Fixed Milestone Scope',
    },
  ];

  const engagementModels: EngagementModel[] = [
    {
      title: isAr ? 'فحص المعمارية ونموذج إثبات المفهوم (PoC)' : 'Architecture Audit & PoC Sprint',
      duration: isAr ? '1 - 2 أسبوع' : '1 - 2 Weeks',
      scope: isAr
        ? 'مراجعة عميقة للكود والبيانات الحالية، وتقديم مخطط معماري مفصل مع نموذج أولي مُقاس الأداء.'
        : 'Deep code review of existing AI pipeline, data audit, architecture blueprint, and working benchmarked PoC.',
      bestFor: isAr
        ? 'الشركات التي ترغب في التحقق التقني قبل رصد ميزانية كبيرة.'
        : 'Teams validating an AI initiative before committing full capital.',
      contactServiceValue: 'Architecture Audit & PoC Sprint',
    },
    {
      title: isAr ? 'بناء نظام إنتاجي متكامل (Turnkey)' : 'End-to-End Production System Build',
      duration: isAr ? '3 - 6 أسابيع' : '3 - 6 Weeks',
      scope: isAr
        ? 'تطوير متكامل من استيعاب البيانات وفهرسة المتجهات وبناء الوكلاء إلى خدمة FastAPI مع اختبارات 100% ونشر فعلي.'
        : 'Turnkey build: ingestion, vector indexing, agent orchestration, FastAPI microservice, 100% automated tests, and deployment.',
      bestFor: isAr
        ? 'الشركات الناشئة والفرق الهندسية التي تحتاج إطلاق نظام موثوق بسرعة.'
        : 'Startups & engineering teams needing a production-grade AI system launched fast.',
      contactServiceValue: 'Build Custom AI / Clinical RAG System',
    },
    {
      title: isAr ? 'شراكة هندسية شهرية مستمرة' : 'Fractional AI Engineering Partnership',
      duration: isAr ? 'تعاقد شهري' : 'Monthly Retainer',
      scope: isAr
        ? 'تقييم مستمر للنماذج، تحسين دقة الاسترجاع، ربط أدوات جديدة، وتقليل زمن الاستجابة والتكاليف السحابية.'
        : 'Continuous model evaluation, retrieval tuning, new tool integrations, latency reduction, and SLA monitoring.',
      bestFor: isAr
        ? 'الشركات التقنية الباحثة عن قيادة هندسية خبيرة بمرونة شهرية.'
        : 'Growing teams needing senior AI systems ownership without full-time overhead.',
      contactServiceValue: 'Hire AI / ML Engineer (Full-Time or Fractional)',
    },
  ];

  const standardDeliverables = isAr
    ? [
        { title: 'خدمات مصغرة جاهزة للإنتاج', desc: 'تطبيقات FastAPI داخل Docker مع تحقق Pydantic وتوثيق OpenAPI' },
        { title: 'أجنحة اختبارات مؤتمتة بنسبة 100%', desc: 'اختبارات وحدة وتكامل PyTest تضمن عدم تعطل النظام عند التحديث' },
        { title: 'مخططات المعمارية وتدفق البيانات', desc: 'رسوم توضيحية دقيقة لآلات الحالات ومخططات قواعد البيانات' },
        { title: 'أدلة النشر والتشغيل (Runbooks)', desc: 'خطوات واضحة للنشر دون توقف وإدارة المتغيرات البيئية بأمان' },
        { title: 'ضمان ما بعد التسليم وتدريب الفريق', desc: 'ضمان إصلاح مجاني لمدة 14 إلى 30 يوماً مع جلسة تسليم لفريقك' },
      ]
    : [
        { title: 'Production-Ready Microservices', desc: 'FastAPI / Dockerized with strict Pydantic validation & OpenAPI docs' },
        { title: '100% Automated Test Suites', desc: 'PyTest unit + async integration tests with CI coverage reports' },
        { title: 'System Architecture Schemas', desc: 'High-res data flow, state machine schemas, and topology diagrams' },
        { title: 'Deployment & Environment Runbooks', desc: 'Zero-downtime deployment instructions and secret management guidance' },
        { title: 'Post-Delivery Warranty & Handoff', desc: '14-to-30 day SLA bugfix support and 1-on-1 team walkthrough' },
      ];

  const engineeringStandards = isAr
    ? [
        {
          negative: 'لا أسلّم دفاتر Jupyter تجريبية غير صالحة للتشغيل',
          positive: 'كل مشروع يُسلّم كخدمة مصغرة نظيفة ومؤرشفة داخل Docker جاهزة للـ Staging أو Production.',
        },
        {
          negative: 'لا أبني وكلاء ذكاء اصطناعي بلا حدود أو ضوابط في الإنتاج',
          positive: 'لكل مسار وكيل حدود تكرار صارمة، تحقق من المخطط، وآليات تراجع آمنة عند الفشل.',
        },
        {
          negative: 'لا ألجأ تلقائياً لأغلى النماذج السحابية حين تكفي النماذج المكممة',
          positive: 'أقيس الدقة مقابل السرعة والتكلفة أولاً، مما يوفر آلاف الدولارات سنوياً بنماذج محلية معايرة.',
        },
        {
          negative: 'لا أطلق أنظمة غير مختبرة للمستخدمين',
          positive: 'اختبارات الانحدار المؤتمتة وحواجز منع الهلوسة جزء أساسي غير قابل للتفاوض في كل مشروع.',
        },
      ]
    : [
        {
          negative: 'I never deliver throwaway Jupyter notebooks',
          positive: 'Everything is packaged into clean, versioned, containerized microservices ready for staging or prod.',
        },
        {
          negative: 'I never build unconstrained agents in production',
          positive: 'Every agent workflow has strict state boundaries, recursion limits, schema validation, and fallback mechanisms.',
        },
        {
          negative: 'I never default to expensive frontier LLMs when small models work',
          positive: 'I benchmark cost vs. latency first, saving teams significant monthly spend with fine-tuned local models.',
        },
        {
          negative: 'I never ship untested AI systems',
          positive: 'Automated regression test suites and hallucination guardrails are mandatory deliverables on every project.',
        },
      ];

  const sprintMilestones = isAr
    ? [
        { days: 'الأيام 01 - 03', title: 'الفحص وتصميم المعمارية', desc: 'مراجعة البيانات وتحديد القيود وتسليم المخطط المعماري الرسمي.' },
        { days: 'الأيام 04 - 10', title: 'خط البيانات والنموذج الأولي MVP', desc: 'تشغيل خط استيعاب البيانات مع واجهة أولية قابلة للاختبار الفعلي.' },
        { days: 'الأيام 11 - 20', title: 'المنطق الذكي وتقييم النماذج', desc: 'ضبط فهارس المتجهات وحلقات الوكلاء وإجراء مقارنات الدقة التجريبية.' },
        { days: 'الأيام 21 - 26', title: 'التحصين الإنتاجي والاختبارات', desc: 'تغليف FastAPI وDocker وقواطع الطوارئ وجناح اختبارات 100%.' },
        { days: 'الأيام 27 - 30', title: 'النشر والتوثيق وبدء الضمان', desc: 'النشر على خوادم العميل، تدريب الفريق، وبدء فترة الضمان.' },
      ]
    : [
        { days: 'Days 01 - 03', title: 'Discovery & Architecture Blueprint', desc: 'Data audit, constraint mapping, and formal system architecture delivery.' },
        { days: 'Days 04 - 10', title: 'Data Pipeline & Working MVP', desc: 'Core ingestion pipeline operational with live testable baseline interface.' },
        { days: 'Days 11 - 20', title: 'Core AI Logic & Benchmarking', desc: 'Vector index tuning, agentic state loops, and empirical accuracy benchmarking.' },
        { days: 'Days 21 - 26', title: 'Production Hardening & Tests', desc: 'FastAPI async microservice, Dockerization, error fallbacks, and 100% test suite.' },
        { days: 'Days 27 - 30', title: 'Deployment, Runbooks & Handoff', desc: 'Production server deployment, client team walkthrough, and warranty start.' },
      ];

  return (
    <section id="services" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            04
          </span>
          <span className="text-zinc-400 font-mono text-xs sm:text-sm">
            {t('services', 'code', '// COMMERCIAL ENGINEERING SERVICES')}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {t('services', 'title', 'Engineering Solutions & Delivery')}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              {t(
                'services',
                'subtitle',
                'End-to-end AI engineering for technical leaders — verified code, reliable tests, zero production crashes.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleInquire('Build Custom AI / Clinical RAG System')}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20 self-start md:self-auto"
          >
            <span>{t('services', 'inquireBtn', 'Inquire About An Engagement')}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>
        </div>

        {/* 3 Core Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-14">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-5 sm:p-7 rounded-2xl bg-zinc-900/45 border border-zinc-800/85 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
                    {service.badge}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-300 bg-zinc-800/80 px-2.5 py-1 rounded flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-cyan-400 shrink-0" />
                    <span>{service.timeline}</span>
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-zinc-100 mb-2 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4 font-sans">
                  {service.description}
                </p>

                <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{service.pricingAnchor}</span>
                </div>

                <div className="space-y-2 mb-5">
                  <span className="text-[11px] font-mono text-zinc-300 font-semibold block">
                    {t('services', 'keyDeliverables', 'Key Deliverables:')}
                  </span>
                  {service.deliverables.map((item, dIdx) => (
                    <div
                      key={dIdx}
                      className={`flex items-start gap-2 text-xs text-zinc-300 font-sans ${
                        dIdx >= 3 ? 'hidden sm:flex' : 'flex'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="hidden sm:flex flex-wrap gap-1.5 pt-4 border-t border-zinc-800 mb-5">
                  {service.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      dir="ltr"
                      className="px-2 py-0.5 rounded text-[10px] font-mono text-zinc-300 bg-zinc-800/70 border border-zinc-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleInquire(service.contactServiceValue)}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold text-zinc-100 bg-zinc-800/90 hover:bg-zinc-700 hover:text-white border border-zinc-700 transition-all group-hover:border-cyan-500/50"
                >
                  <span>{t('services', 'inquireSolution', 'Inquire About This Solution')}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 rtl:rotate-180 shrink-0" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive ROI Calculator */}
        <RoiCalculator
          onSelectRoiBrief={(roiSummary) =>
            handleInquire('Build Custom AI / Clinical RAG System', roiSummary)
          }
        />

        {/* 30-Day Value Delivery Sprint Timeline */}
        <div className="p-5 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 mb-8 sm:mb-14 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 block mb-1">
                {t('services', 'sprintTag', '// Predictable Sprint Milestones')}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                {t('services', 'sprintTitle', 'The 30-Day Value Delivery Sprint')}
              </h3>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1 rounded-full">
                {t('services', 'sprintBadge', 'Working MVP Delivered by Day 10')}
              </span>
              <button
                type="button"
                onClick={() => setIsSprintOpenMobile(!isSprintOpenMobile)}
                className="sm:hidden min-h-[40px] min-w-[40px] flex items-center justify-center p-2 text-zinc-300 hover:text-white bg-zinc-800 rounded-xl"
                aria-label="Toggle Sprint Milestones"
              >
                {isSprintOpenMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className={`mt-6 ${isSprintOpenMobile ? 'block' : 'hidden sm:block'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {sprintMilestones.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-cyan-500/40 transition-colors"
                >
                  <span className="text-xs font-mono text-cyan-400 font-bold block mb-1">{m.days}</span>
                  <h4 className="text-xs sm:text-sm font-semibold text-zinc-100 mb-2">{m.title}</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deliverables Checklist & Engineering Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 mb-10 sm:mb-14">
          <div className="p-5 sm:p-8 rounded-2xl bg-zinc-900/50 border border-emerald-500/30">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <h3 className="text-base sm:text-lg font-bold text-zinc-100">
                {t('services', 'handoffTitle', 'What Clients Receive (Formal Handoff)')}
              </h3>
            </div>
            <p className="text-xs text-zinc-400 mb-4 leading-relaxed hidden sm:block font-sans">
              {t(
                'services',
                'handoffDesc',
                'Every engagement concludes with formal deliverables designed for complete team ownership and zero vendor lock-in.'
              )}
            </p>
            <div className="space-y-3">
              {standardDeliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-950/80 border border-emerald-500/60 flex items-center justify-center text-xs font-bold text-emerald-400 shrink-0 mt-0.5">
                    ✓
                  </span>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-zinc-200">{item.title}</h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5 font-sans">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-zinc-100">
                  {t('services', 'manifestoTitle', 'Engineering Standards')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsManifestoOpenMobile(!isManifestoOpenMobile)}
                className="sm:hidden min-h-[40px] min-w-[40px] flex items-center justify-center p-2 text-zinc-300 hover:text-white bg-zinc-800 rounded-xl"
                aria-label="Toggle Engineering Standards"
              >
                {isManifestoOpenMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-zinc-400 mb-4 leading-relaxed hidden sm:block font-sans">
              {t(
                'services',
                'manifestoDesc',
                'Uncompromising engineering discipline that protects your budget, operational sanity, and customer data.'
              )}
            </p>

            <div className={`space-y-3 ${isManifestoOpenMobile ? 'block' : 'hidden sm:block'}`}>
              {engineeringStandards.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-red-400 mb-1">
                    <span>✕</span>
                    <span>{item.negative}</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans ps-4 border-s border-zinc-800">
                    {item.positive}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Commercial Engagement Models */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-xs font-mono text-cyan-400 block mb-1">
              {t('services', 'frameworkTag', '// Engagement Framework')}
            </span>
            <h3 className="text-2xl font-bold text-zinc-100">
              {t('services', 'frameworkTitle', 'Commercial Engagement Models')}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-sans">
              {t(
                'services',
                'frameworkDesc',
                'Flexible structures tailored to where your team currently stands in its AI adoption lifecycle.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {engagementModels.map((model, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-zinc-900/45 border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded inline-block mb-2.5">
                    {model.duration}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-100 mb-1.5">{model.title}</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed mb-3 font-sans">{model.scope}</p>
                </div>

                <div className="pt-3 border-t border-zinc-800">
                  <div className="text-[11px] font-sans text-zinc-400 mb-3">
                    <strong className="text-zinc-200">{isAr ? 'مناسب لـ:' : 'Ideal For:'}</strong> {model.bestFor}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleInquire(model.contactServiceValue)}
                    className="min-h-[42px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-cyan-300 bg-cyan-950/45 hover:bg-cyan-950/75 border border-cyan-800/60 transition-colors"
                  >
                    <span>{t('services', 'discussModel', 'Discuss This Model')}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
