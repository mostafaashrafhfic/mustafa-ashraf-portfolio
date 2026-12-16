// Section 5 — Commercial Engagement Tracks, 30-Day Production Sprint, Optional ROI Drawer, and Verified Engineer Profile & Fellowships.

import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Calculator,
  CheckCircle2,
  Clock,
  ContactRound,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { RoiCalculator } from './RoiCalculator';
import { sendTelegramActionAlert } from '../utils/submissionService';

interface EngagementsSectionProps {
  onSelectService?: (serviceType: string, initialMessage?: string) => void;
  onOpenAiAudit?: () => void;
}

export const EngagementsSection: React.FC<EngagementsSectionProps> = ({
  onSelectService,
  onOpenAiAudit,
}) => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config, downloadVCard, copyExecutiveBio } = usePortfolioConfig();
  const { ref, isRevealed } = useIntersectionReveal();
  const [showRoiCalculator, setShowRoiCalculator] = useState(false);

  const handleInquire = (serviceValue: string, initialMessage?: string) => {
    if (onSelectService) {
      onSelectService(serviceValue, initialMessage);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const y = contactEl.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const engagementTracks = [
    {
      id: 'audit-poc',
      duration: isAr ? '1 - 2 أسبوع' : '1–2 Weeks',
      title: isAr
        ? 'فحص المعمارية وبناء نموذج PoC مُقاس'
        : 'Architecture Audit & Benchmarked PoC',
      scope: isAr
        ? 'مراجعة عميقة لبياناتك أو مسار الذكاء الاصطناعي الحالي، مع مخطط معماري واضح ونموذج أولي يعمل بأرقام أداء حقيقية.'
        : 'Deep audit of your dataset or existing pipeline, formal topology spec, and a working PoC benchmarked on latency and recall.',
      deliverables: isAr
        ? [
            'مذكرة فحص جودة البيانات وحدود الخصوصية',
            'نموذج أولي شغال مقاس الدقة وزمن الاستجابة',
            'تقدير التكلفة التشغيلية الشهرية (TCO)',
          ]
        : [
            'Data quality & privacy boundary assessment',
            'Working baseline PoC with measured recall & latency',
            'Monthly infrastructure TCO & stack recommendation',
          ],
      serviceValue: 'Architecture Audit & PoC Sprint',
    },
    {
      id: 'turnkey-build',
      duration: isAr ? '3 - 5 أسابيع' : '3–5 Weeks',
      title: isAr
        ? 'بناء نظام إنتاجي متكامل (Turnkey Build)'
        : 'Turnkey Production AI / Full-Stack System',
      scope: isAr
        ? 'تطوير كامل من استيعاب البيانات والـ RAG الهجين أو وكلاء LangGraph/MCP إلى واجهة مستخدم وخدمة FastAPI مغلفة بـ Docker.'
        : 'End-to-end delivery: ingestion, hybrid RAG or LangGraph/MCP agents, clean frontend/desktop app, Dockerized FastAPI, and CI suite.',
      deliverables: isAr
        ? [
            'نموذج أولي يعمل بالكامل بحلول اليوم 10',
            'تغليف Docker واختبارات PyTest مؤتمتة وتوثيق OpenAPI',
            'ضمان صيانة مكتوب لمدة 30 يوماً بعد التسليم',
          ]
        : [
            'Testable working MVP delivered by Day 10',
            'Dockerized service, automated PyTest suite & OpenAPI docs',
            'Written 30-day post-handoff bugfix warranty',
          ],
      serviceValue: 'Build Custom AI / Clinical RAG System',
      featured: true,
    },
    {
      id: 'fractional',
      duration: isAr ? 'تعاقد شهري أو كامل' : 'Monthly / Full-Time',
      title: isAr
        ? 'شراكة هندسية مستمرة أو انضمام للفريق'
        : 'Fractional or Full-Time AI Systems Role',
      scope: isAr
        ? 'قيادة هندسية مستمرة لتحسين دقة الاسترجاع، بناء سيرفرات MCP، خفض تكاليف الاستدلال عبر ONNX، وتدريب الفريق.'
        : 'Ongoing ownership of retrieval accuracy, MCP tool servers, ONNX latency cuts, CI guardrails, and engineering team enablement.',
      deliverables: isAr
        ? [
            'تطوير مستمر وطلبات سحب PRs موثقة باختبارات',
            'خفض فواتير الـ API عبر التكميم وتوجيه الحصص',
            'نقل المعرفة وأدلة التشغيل لفريقك الداخلي',
          ]
        : [
            'Continuous PR shipping with automated regression gates',
            'Cloud spend reduction via local quantization & routing',
            'Direct architecture reviews & internal team upskilling',
          ],
      serviceValue: 'Hire AI / ML Engineer (Full-Time or Fractional)',
    },
  ];

  const sprintPhases = [
    {
      days: isAr ? 'الأيام 01 - 04' : 'Days 01–04',
      title: isAr ? 'فحص البيانات والمخطط' : 'Data Audit & Spec',
      desc: isAr
        ? 'تقييم المستندات، حدود الخصوصية، وتسليم المخطط المعماري قبل كتابة الكود.'
        : 'Audit raw documents, lock privacy rules, and sign off the architecture spec.',
    },
    {
      days: isAr ? 'الأيام 05 - 10' : 'Days 05–10',
      title: isAr ? 'خط البيانات والـ MVP' : 'Core Pipeline & MVP',
      desc: isAr
        ? 'تسليم نموذج يعمل من البداية للنهاية قابل للاختبار الفعلي على بياناتك.'
        : 'Ship a working end-to-end MVP testable against real domain queries.',
    },
    {
      days: isAr ? 'الأيام 11 - 22' : 'Days 11–22',
      title: isAr ? 'حواجز الأمان والقياس' : 'Guardrails & Tuning',
      desc: isAr
        ? 'ضبط الاسترجاع الهجين RRF، قواطع الوكلاء، وتكميم النماذج لأقصى سرعة.'
        : 'Tune RRF retrieval, wire circuit breakers, and quantize hot inference paths.',
    },
    {
      days: isAr ? 'الأيام 23 - 30' : 'Days 23–30',
      title: isAr ? 'Docker والاختبارات والتسليم' : 'Docker, CI & Handoff',
      desc: isAr
        ? 'تغليف الحاويات، جناح اختبارات PyTest، جلسة تسليم للفريق، وبدء ضمان 30 يوماً.'
        : 'Containerize, pass full PyTest suite, hand over runbooks, and start 30-day warranty.',
    },
  ];

  const verifiedFellowships = [
    {
      org: isAr ? 'كلية الهندسة، جامعة الأزهر' : 'Al-Azhar University Engineering',
      role: isAr
        ? 'بكالوريوس هندسة الاتصالات والإلكترونيات'
        : 'B.Sc. Communications & Electronics Engineering',
      tag: isAr ? 'أساس هندسي' : 'Academic',
      isTrainer: false,
    },
    {
      org: 'DEPI (MCIT)',
      role: isAr
        ? 'مُدرّب الذكاء الاصطناعي وتعلّم الآلة بمبادرة رواد مصر الرقمية'
        : 'AI & Machine Learning Technical Trainer — Digital Egypt Pioneers',
      tag: isAr ? 'مُدرّب تقني' : 'Trainer',
      isTrainer: true,
    },
    {
      org: 'NTI',
      role: isAr
        ? 'مُدرّب الذكاء الاصطناعي وتعلّم الآلة بالمعهد القومي للاتصالات'
        : 'AI & Machine Learning Trainer — National Telecom Institute',
      tag: isAr ? 'مُدرّب تقني' : 'Trainer',
      isTrainer: true,
    },
    {
      org: 'ITI',
      role: isAr
        ? 'خريج معتمد في تطوير وكلاء الذكاء الاصطناعي بـ Python'
        : 'Certified Graduate — Intensive AI Agents Development (Python)',
      tag: isAr ? 'زمالة تقنية' : 'Fellowship',
      isTrainer: false,
    },
    {
      org: 'CREATIVA',
      role: isAr
        ? 'مُدرّب تطبيقات الذكاء الاصطناعي والخدمات المصغرة'
        : 'Applied AI & Containerized Microservices Trainer',
      tag: isAr ? 'مُدرّب تقني' : 'Trainer',
      isTrainer: true,
    },
    {
      org: 'Huawei HCIA-AI',
      role: isAr
        ? 'شهادة Huawei المعتمدة في هندسة الذكاء الاصطناعي والتعلم العميق'
        : 'Huawei Certified ICT Associate — Artificial Intelligence',
      tag: isAr ? 'شهادة دولية' : 'Certified',
      isTrainer: false,
    },
  ];

  const activeCertsUrl = config.contact.certificatesUrl || PERSONAL_INFO.certificatesUrl;
  const activeResumeUrl = config.contact.resumeUrl || PERSONAL_INFO.resumeUrl;

  return (
    <section
      id="engagements-inner"
      className="py-16 sm:py-22 bg-zinc-950 border-t border-zinc-900 relative text-start"
      ref={ref}
    >
      {/* Legacy anchor aliases */}
      <div id="services" className="absolute -top-20" aria-hidden="true" />
      <div id="process" className="absolute -top-20" aria-hidden="true" />
      <div id="about" className="absolute -top-20" aria-hidden="true" />
      <div id="credentials" className="absolute -top-20" aria-hidden="true" />

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${
          isRevealed ? 'is-revealed' : ''
        }`}
      >
        {/* Header + Compact Interactive Tools Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 reveal-child">
          <div className="max-w-3xl">
            <h2 className="heading-section font-bold text-zinc-100">
              {t(
                'engagements',
                'title',
                isAr
                  ? 'مسارات التعاقد، سبرنت الـ 30 يوماً، والاعتمادات الرسمية'
                  : 'Engagements, 30-Day Delivery & Verified Credentials'
              )}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 leading-relaxed font-sans">
              {t('engagements', 'subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setShowRoiCalculator((prev) => !prev)}
              aria-expanded={showRoiCalculator}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-cyan-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-cyan-500/40 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{isAr ? 'حاسبة العائد التقديري (ROI)' : 'ROI Estimator'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showRoiCalculator ? 'rotate-180' : ''
                }`}
              />
            </button>

            {onOpenAiAudit && (
              <button
                type="button"
                onClick={onOpenAiAudit}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-emerald-300 bg-emerald-950/35 hover:bg-emerald-950/60 border border-emerald-800/60 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{isAr ? 'تشخيص المعمارية (60 ثانية)' : '60s Architecture Audit'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Optional Collapsible ROI Calculator */}
        {showRoiCalculator && (
          <div className="mb-10 animate-fadeIn">
            <RoiCalculator
              onSelectRoiBrief={(roiSummary) =>
                handleInquire('Build Custom AI / Clinical RAG System', roiSummary)
              }
            />
          </div>
        )}

        {/* Part A: 3 Commercial Engagement Tracks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 reveal-child">
          {engagementTracks.map((track) => (
            <div
              key={track.id}
              className={`glass-card rounded-2xl p-6 flex flex-col justify-between ${
                track.featured ? 'border-cyan-500/40' : 'border-zinc-800/90'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{track.duration}</span>
                  </span>
                  {track.featured && (
                    <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                      {isAr ? 'المسار الموصى به' : 'RECOMMENDED'}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-zinc-100 mb-2">{track.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans mb-4">
                  {track.scope}
                </p>

                <ul className="space-y-2 mb-6">
                  {track.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-zinc-300 font-sans"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleInquire(track.serviceValue)}
                className={`min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-colors ${
                  track.featured
                    ? 'bg-cyan-400 text-zinc-950 hover:bg-cyan-300'
                    : 'bg-zinc-900 text-zinc-100 hover:bg-zinc-800 border border-zinc-700'
                }`}
              >
                <span>{isAr ? 'اطلب هذا المسار' : 'Select This Track'}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
              </button>
            </div>
          ))}
        </div>

        {/* Part B: Compact 30-Day Delivery Sprint Rail */}
        <div className="p-5 sm:p-6 rounded-2xl bg-zinc-900/45 border border-zinc-800/90 mb-12 reveal-child">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-800 mb-5">
            <h3 className="text-base sm:text-lg font-bold text-zinc-100">
              {isAr
                ? 'سبرنت تسليم الأنظمة الإنتاجية خلال 30 يوماً'
                : 'The 30-Day Production Delivery Sprint'}
            </h3>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-3 py-1 rounded-full self-start sm:self-auto">
              {isAr ? 'نموذج MVP يعمل بحلول اليوم 10' : 'Working MVP Testable by Day 10'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {sprintPhases.map((phase) => (
              <div
                key={phase.days}
                className="p-4 rounded-xl bg-zinc-950/85 border border-zinc-800/90"
              >
                <span className="text-xs font-mono font-bold text-cyan-400 block mb-1">
                  {phase.days}
                </span>
                <h4 className="text-sm font-bold text-zinc-100 mb-1.5">{phase.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part C: Verified Engineer Profile & Fellowships */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch reveal-child">
          {/* Left: Engineer Identity Card */}
          <div className="lg:col-span-5 rounded-2xl p-6 bg-zinc-900/55 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-950 shrink-0">
                  <picture>
                    <source srcSet="/assets/02_profile/profile-main.webp" type="image/webp" />
                    <img
                      src="/assets/02_profile/profile-main.jpg"
                      alt={
                        isAr
                          ? 'مصطفى أشرف - مهندس أنظمة ذكاء اصطناعي'
                          : 'Mustafa Ashraf - Production AI Systems Engineer'
                      }
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </picture>
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                    {isAr ? config.hero.nameAr : config.hero.nameEn}
                  </h3>
                  <p className="text-xs font-mono text-cyan-300 mt-0.5">
                    {isAr ? config.hero.titleAr : config.hero.titleEn}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 mt-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      {isAr
                        ? 'هندسة الاتصالات والإلكترونيات، الأزهر'
                        : 'Al-Azhar Communications & Electronics Eng.'}
                    </span>
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                {isAr
                  ? 'أركّز على نقل نماذج الذكاء الاصطناعي من دفاتر التجارب إلى أنظمة إنتاجية قابلة للقياس والتحقق. في OncoRAG Ultra بنيت محرك تدريج أورام قطعي يمنع الهلوسة الطبية، وفي AIStudio2API وDesktop Pilot صممت بوابات متعددة العمليات وسيرفرات MCP تعمل محلياً، إلى جانب تدريب دفعات من المهندسين في مبادرات DEPI وNTI وCREATIVA.'
                  : 'I take AI pipelines out of fragile notebooks and ship them as tested, measurable software. From deterministic AJCC oncology staging in OncoRAG Ultra to multi-process Go/Node LLM gateways, sub-250ms FastMCP desktop perception, and offline-first Electron/Android systems, every build is backed by automated tests. Alongside systems delivery, I train engineering cohorts across DEPI, NTI, and CREATIVA.'}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-800 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={activeResumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mustafa-Ashraf-Resume.pdf"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'السيرة الذاتية PDF' : 'Resume PDF'}</span>
                </a>

                <a
                  href={activeCertsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sendTelegramActionAlert('Opened Certificates', activeCertsUrl)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-semibold text-cyan-300 bg-cyan-950/50 hover:bg-cyan-950/80 border border-cyan-800/60 transition-colors"
                >
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'ملف الشهادات' : 'Certificates'}</span>
                  <ExternalLink className="w-3 h-3 rtl:-scale-x-100 shrink-0" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => downloadVCard(language)}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-zinc-200 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 transition-colors"
                >
                  <ContactRound className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{isAr ? 'حفظ جهة الاتصال' : 'Save vCard'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => copyExecutiveBio(language)}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-zinc-200 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{isAr ? 'نسخ النبذة' : 'Copy Bio'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: 6 Verified Academic & Trainer Fellowships Grid */}
          <div className="lg:col-span-7 rounded-2xl p-6 bg-zinc-900/55 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-800 mb-4">
                <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'الاعتمادات الأكاديمية وأدوار التدريب التقني'
                      : 'Verified Academic & National Trainer Credentials'}
                  </span>
                </h3>
                <a
                  href={activeCertsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200"
                >
                  <span>{isAr ? 'التحقق من الشهادات الرسمية' : 'Verify Folder'}</span>
                  <ExternalLink className="w-3.5 h-3.5 rtl:-scale-x-100 shrink-0" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {verifiedFellowships.map((item) => (
                  <a
                    key={item.org}
                    href={activeCertsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800/90 hover:border-cyan-500/40 transition-colors flex flex-col justify-between gap-2 group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong
                        dir={/^[A-Za-z]/.test(item.org) ? 'ltr' : undefined}
                        className="text-xs sm:text-sm font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors"
                      >
                        {item.org}
                      </strong>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border shrink-0 ${
                          item.isTrainer
                            ? 'text-emerald-400 bg-emerald-950/70 border-emerald-800/70 font-semibold'
                            : 'text-cyan-300 bg-cyan-950/60 border-cyan-800/60'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-snug">{item.role}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngagementsSection;
