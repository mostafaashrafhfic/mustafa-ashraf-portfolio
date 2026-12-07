import React, { useState } from 'react';
import { Search, FileSpreadsheet, Code2, ShieldCheck, Rocket, ChevronDown } from 'lucide-react';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { useLanguage } from '../context/LanguageContext';

interface ProcessStep {
  step: string;
  timeline: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: React.ElementType;
}

export const ProcessTimeline: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { ref, isRevealed } = useIntersectionReveal();
  const [showAllPhases, setShowAllPhases] = useState(false);

  const steps: ProcessStep[] = isAr
    ? [
        {
          step: '01',
          timeline: 'أول 48 ساعة',
          title: 'الاستكشاف وفحص جدوى البيانات',
          description:
            'مواءمة الأهداف التشغيلية، وفحص جودة المستندات وقواعد البيانات، وتحديد حدود الخصوصية والامتثال (HIPAA/GDPR)، واختبار توافق التضمينات.',
          deliverables: ['مذكرة فحص جودة البيانات', 'أهداف زمن الاستجابة والإنتاجية', 'تقييم الجدوى التقنية'],
          icon: Search,
        },
        {
          step: '02',
          timeline: 'الأيام 03 - 04',
          title: 'المخطط المعماري ومصفوفة المفاضلات',
          description:
            'تسليم المواصفات الهندسية الكاملة قبل كتابة أي كود، شاملة مفاضلات النماذج، بنية المتجهات، وتقدير التكلفة الشهرية للبنية التحتية.',
          deliverables: ['مخطط معمارية النظام التفصيلي', 'مصفوفة مفاضلة التقنيات', 'نموذج التكلفة الشهرية TCO'],
          icon: FileSpreadsheet,
        },
        {
          step: '03',
          timeline: 'الأسبوع 01 - 02',
          title: 'بناء النموذج الأولي ومحرك المنطق',
          description:
            'سبرنت سريع لتسليم نموذج يعمل من البداية للنهاية، يربط خط استيعاب البيانات بمتجهات ChromaDB وحلقة الوكيل على استعلامات حقيقية.',
          deliverables: ['بيئة تجريبية تفاعلية عاملة', 'سجلات تقييم دقة الاسترجاع', 'جلسة مراجعة مبكرة مع الفريق'],
          icon: Code2,
        },
        {
          step: '04',
          timeline: 'الأسبوع 03',
          title: 'التحصين الإنتاجي وجناح الاختبارات',
          description:
            'تحويل النموذج إلى خدمة مصغرة صناعية عبر مخططات Pydantic الصارمة، وتغليف Docker، وقواطع الطوارئ، واختبارات PyTest المؤتمتة.',
          deliverables: ['نجاح 100% في اختبارات CI/CD', 'حاوية Docker وتوثيق Swagger', 'حواجز منع الهلوسة'],
          icon: ShieldCheck,
        },
        {
          step: '05',
          timeline: 'الأسبوع 04',
          title: 'النشر الفعلي وأدلة التشغيل والضمان',
          description:
            'نشر دون توقف على خوادمك السحابية أو المحلية، مع توثيق كامل للمطورين وجلسة تسليم وضمان إصلاح لمدة 14 إلى 30 يوماً.',
          deliverables: ['نقطة اتصال إنتاجية حية', 'دليل التشغيل والصيانة', 'ضمان SLA لمدة 14-30 يوماً'],
          icon: Rocket,
        },
      ]
    : [
        {
          step: '01',
          timeline: 'Hours 00 - 48',
          title: 'Discovery & Data Feasibility Audit',
          description:
            'We align on business objectives, audit proprietary documents/databases, evaluate compliance boundaries (HIPAA/GDPR), and test initial vector embedding compatibility.',
          deliverables: ['Data Quality Audit Memo', 'Latency & Throughput SLA Targets', 'Feasibility Assessment'],
          icon: Search,
        },
        {
          step: '02',
          timeline: 'Days 03 - 04',
          title: 'Formal Architecture & Trade-Off Blueprint',
          description:
            'Delivery of the complete technical specification before writing code. Covers model selection trade-offs, vector DB topology, and infrastructure cost estimates.',
          deliverables: ['System Architecture Diagram', 'Technology Trade-Off Matrix', 'TCO Cost Model ($/mo)'],
          icon: FileSpreadsheet,
        },
        {
          step: '03',
          timeline: 'Weeks 01 - 02',
          title: 'Working Prototype & Logic Engine',
          description:
            'Rapid sprint to deliver a functioning end-to-end prototype connecting data ingestion, ChromaDB vector stores, and the agentic loop with real test queries.',
          deliverables: ['Interactive Prototype Sandbox', 'Retrieval Evaluation Logs', 'Early Feedback Review'],
          icon: Code2,
        },
        {
          step: '04',
          timeline: 'Week 03',
          title: 'Production Hardening & Test Suite',
          description:
            'Transforming the prototype into an industrial microservice with strict Pydantic schemas, Docker containerization, circuit-breaker fallbacks, and automated PyTests.',
          deliverables: ['100% CI/CD Passing PyTests', 'Dockerized Image & Swagger Docs', 'Hallucination Guardrails'],
          icon: ShieldCheck,
        },
        {
          step: '05',
          timeline: 'Week 04',
          title: 'Deployment, Runbooks & Warranty',
          description:
            'Zero-downtime deployment to your cloud or on-premise infrastructure with developer documentation, team walkthrough, and a 14-to-30 day warranty window.',
          deliverables: ['Live Production Endpoint', 'Operations Runbook & Docs', '14-30 Day SLA Bugfix Warranty'],
          icon: Rocket,
        },
      ];

  return (
    <section id="process" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative text-start" ref={ref}>
      <div className={`journey-connector ${isRevealed ? 'is-revealed' : ''}`} />
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal-root ${isRevealed ? 'is-revealed' : ''}`}>
        <div className="flex items-center gap-3 mb-3 reveal-child">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            05
          </span>
          <span className="text-zinc-400 font-mono text-xs sm:text-sm">
            {t('process', 'code', '// HOW I WORK')}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14 reveal-child">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {t('process', 'title', '5-Phase Production Engineering Process')}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              {t(
                'process',
                'subtitle',
                "Rigorous, test-driven methodology ensuring AI systems don't collapse when deployed into real production traffic."
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 self-start md:self-auto">
            <span className="text-cyan-400 font-bold">●</span>
            <span>{isAr ? 'سبرنت إنتاجي منضبط خلال 4 أسابيع' : 'Predictable 4-Week Production Sprint'}</span>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4 reveal-child">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isHiddenOnMobile = !showAllPhases && idx >= 3;
            return (
              <div
                key={s.step}
                className={`p-5 sm:p-7 rounded-2xl bg-zinc-900/45 border border-zinc-800/90 border-t-zinc-700/50 hover:border-cyan-500/35 hover:bg-zinc-900/60 transition-all duration-300 flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 group shadow-sm ${
                  isHiddenOnMobile ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-105 group-hover:border-cyan-500/40 transition-all">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] sm:text-xs font-mono font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800/70 px-2 py-0.5 rounded">
                        {isAr ? `المرحلة ${s.step}` : `PHASE ${s.step}`}
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono text-zinc-400">{s.timeline}</span>
                    </div>
                    <h3 className="text-base sm:text-xl font-bold text-zinc-100 mb-1.5 sm:mb-2">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-400 max-w-3xl leading-relaxed font-sans">
                      {s.description}
                    </p>
                  </div>
                </div>

                <div className="lg:border-s lg:border-zinc-800 lg:ps-6 shrink-0 space-y-1.5 pt-3 lg:pt-0 border-t lg:border-t-0 border-zinc-800/60">
                  <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 font-semibold block mb-1.5">
                    {isAr ? 'مخرجات المرحلة:' : 'PHASE DELIVERABLES:'}
                  </span>
                  {s.deliverables.map((d, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-[11px] sm:text-xs font-sans text-zinc-300">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="md:hidden text-center mt-6">
          <button
            type="button"
            onClick={() => setShowAllPhases(!showAllPhases)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
          >
            <span>
              {showAllPhases
                ? t('process', 'collapsePhases', 'Show Fewer Phases ↑')
                : t('process', 'expandPhases', 'View All 5 Engineering Phases (2 More) ↓')}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAllPhases ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </section>
  );
};
