import React, { useState } from 'react';
import {
  GraduationCap,
  Award,
  ShieldCheck,
  Cpu,
  GitCommit,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { CredentialsBlock } from './CredentialsBlock';
import { DigitalBusinessCardActions } from './ExecutiveCardBar';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { sendTelegramActionAlert } from '../utils/submissionService';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

export const About: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config } = usePortfolioConfig();
  const { ref, isRevealed } = useIntersectionReveal();
  const [showAllMatrix, setShowAllMatrix] = useState(false);

  const productionProofMatrix = isAr
    ? [
        {
          domain: 'أنظمة الاسترجاع RAG',
          level: 'محصّن للإنتاج',
          artifact: 'OncoRAG Ultra: استرجاع هجين كثيف ومتناثر مع حواجز أمان لطب الأورام وقاعدة ChromaDB محلية',
          badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-700/60',
        },
        {
          domain: 'الأنظمة متعددة الوكلاء',
          level: 'محصّن للإنتاج',
          artifact: 'Chef AI Pro: آلة حالات دورية بـ LangGraph مدعومة بـ 48/48 اختباراً مؤتمتاً وإيقاف AbortController',
          badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-700/60',
        },
        {
          domain: 'المقارنة المعيارية للنماذج',
          level: 'بمعايير بحثية',
          artifact: 'مصفوفة 19 معمارية نموذج على 23,486 مراجعة مع ضبط وتكميم نماذج DeBERTa-v3 عبر ONNX',
          badgeColor: 'text-purple-400 bg-purple-950/60 border-purple-700/60',
        },
        {
          domain: 'الخدمات المصغرة والـ API',
          level: 'محصّن للإنتاج',
          artifact: 'خدمات FastAPI لاتزامنية، مخططات تحقق Pydantic صارمة، وتغليف Docker متكامل',
          badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-700/60',
        },
        {
          domain: 'سلامة الذكاء الاصطناعي الطبي',
          level: 'تخصص قطاعي دقيق',
          artifact: 'معايرة حسابية رباعية العوامل لمراحل AJCC وإسناد 100% للمصادر لمنع الهلوسة السريرية',
          badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-700/60',
        },
      ]
    : [
        {
          domain: 'RAG Systems',
          level: 'Production-Hardened',
          artifact: 'OncoRAG Ultra: Hybrid dense/sparse retrieval with clinical oncology guardrails & local ChromaDB',
          badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-700/60',
        },
        {
          domain: 'Multi-Agent Systems',
          level: 'Production-Hardened',
          artifact: 'Chef AI Pro: LangGraph cyclical state machine with 48/48 automated tests & AbortController handling',
          badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-700/60',
        },
        {
          domain: 'NLP Benchmarking',
          level: 'Research-Grade',
          artifact: '19-Model Architecture Matrix: 23,486 reviews evaluated, DeBERTa-v3 fine-tuned & ONNX quantized',
          badgeColor: 'text-purple-400 bg-purple-950/60 border-purple-700/60',
        },
        {
          domain: 'API & Microservices',
          level: 'Production-Hardened',
          artifact: 'FastAPI async microservices, strict Pydantic validation schemas, and Docker containerization',
          badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-700/60',
        },
        {
          domain: 'Clinical AI Safety',
          level: 'Domain Specialized',
          artifact: 'AJCC 4-factor TNM staging math calibration & 100% citation grounding to prevent hallucination',
          badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-700/60',
        },
      ];

  return (
    <section id="about" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative text-start" ref={ref}>
      <div className={`journey-connector ${isRevealed ? 'is-revealed' : ''}`} />
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${isRevealed ? 'is-revealed' : ''}`}>
        <div className="flex items-center gap-3 mb-3 reveal-child">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            08
          </span>
          <span className="text-zinc-400 font-mono text-xs sm:text-sm">
            {t('about', 'code', '// THE ENGINEERING NARRATIVE')}
          </span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight mb-10 sm:mb-12 reveal-child">
          {t('about', 'title', 'Engineering Mindset: Systems, Data Integrity & Proof of Work')}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14 reveal-child">
          {/* Profile Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel rounded-2xl p-6 border border-zinc-800/80 relative overflow-hidden group">
              <div className="relative aspect-square max-w-[260px] mx-auto rounded-2xl overflow-hidden mb-6 border border-zinc-700/80 shadow-2xl p-1 bg-gradient-to-br from-cyan-500/20 via-zinc-800 to-zinc-900">
                <picture>
                  <source srcSet="/assets/02_profile/profile-main.webp" type="image/webp" />
                  <img
                    src="/assets/02_profile/profile-main.jpg"
                    alt={isAr ? 'مصطفى أشرف - مهندس أنظمة ذكاء اصطناعي' : 'Mustafa Ashraf - Production AI Engineer'}
                    width="260"
                    height="260"
                    className="w-full h-full object-cover object-top rounded-xl filter contrast-105 transition-all duration-500"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-200 bg-zinc-900/92 backdrop-blur-md px-2.5 py-1 rounded-lg border border-zinc-700/60">
                  <span>{isAr ? config.hero.nameAr : config.hero.nameEn}</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{isAr ? 'متاح للمشاريع' : 'Available'}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-cyan-400 mt-0.5 shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400">
                      {t('about', 'academicFoundation', 'Academic Foundation')}
                    </h3>
                    <p className="text-sm font-semibold text-zinc-100">
                      {isAr
                        ? 'بكالوريوس هندسة الاتصالات والإلكترونيات'
                        : PERSONAL_INFO.education.degree}
                    </p>
                    <p className="text-xs text-zinc-400 font-sans">
                      {isAr
                        ? 'كلية الهندسة، جامعة الأزهر • متوقع 2028'
                        : `${PERSONAL_INFO.education.institution} • ${PERSONAL_INFO.education.graduation}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-cyan-400 mt-0.5 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400">
                      {t('about', 'professionalLocation', 'Professional Location')}
                    </h3>
                    <p className="text-sm font-semibold text-zinc-100">
                      {isAr ? 'القاهرة، مصر' : 'Cairo, Egypt'}
                    </p>
                    <p className="text-xs text-zinc-400 font-sans">
                      {isAr
                        ? 'متاح للتعاون الحضوري والعمل عن بعد عالمياً'
                        : 'Available for On-site & Global Remote Collaborations'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400 mt-0.5 shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400">
                      {t('about', 'trainerTitle', 'AI & ML Technical Trainer')}
                    </h3>
                    <p dir="ltr" className="text-sm font-semibold text-zinc-100 text-start">
                      DEPI • NTI • CREATIVA
                    </p>
                    <p className="text-xs text-zinc-400 font-sans">
                      {t('about', 'trainerDesc', 'Conducting AI/ML engineering cohorts & hands-on workshops')}
                    </p>
                  </div>
                </div>

                <a
                  href={config.contact.certificatesUrl || PERSONAL_INFO.certificatesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    sendTelegramActionAlert(
                      'About Certificates Click',
                      config.contact.certificatesUrl || PERSONAL_INFO.certificatesUrl
                    )
                  }
                  className="min-h-[44px] p-3 rounded-xl bg-cyan-950/45 hover:bg-cyan-950/75 border border-cyan-800/60 hover:border-cyan-600/80 flex items-center justify-between text-xs font-mono text-cyan-300 transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="font-semibold">
                      {t('about', 'verifyCertsBtn', 'Official Credentials & Certificates')}
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400 rtl:-scale-x-100 shrink-0" />
                </a>

                <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-xs text-zinc-300 font-sans leading-relaxed">
                  &ldquo;
                  {isAr
                    ? 'مقيم في القاهرة، أبني أنظمة ذكاء اصطناعي لا تنهار عندما يستخدمها البشر الفعليون — غالباً بجانب كوب من الشاي بالنعناع.'
                    : PERSONAL_INFO.humanTouch}
                  &rdquo;
                </div>

                <a
                  href={config.contact.github || PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-300 hover:text-cyan-300 transition-colors group/pulse"
                >
                  <div className="flex items-center gap-2">
                    <GitCommit className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t('about', 'githubPulse', 'GitHub Commit Pulse:')}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                      {t('about', 'commitsBadge', '100+ Commits / 90 Days')}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/pulse:text-cyan-400 rtl:-scale-x-100 shrink-0" />
                  </div>
                </a>
              </div>
            </div>

            {/* Digital Business Card (.vcf) & Executive Bio One-Click Card */}
            <DigitalBusinessCardActions compact />
          </div>

          {/* Detailed Philosophy & Fellowships */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
              <p className="text-xs sm:text-sm">
                {t(
                  'about',
                  'manifestoP1',
                  'My focus is the transition from experimental notebooks to reproducible, scalable systems — designing the full lifecycle: high-throughput data extraction, hybrid vector retrieval, and low-latency inference pipelines.'
                )}
              </p>
              <p className="text-zinc-400 text-xs sm:text-sm">
                {t(
                  'about',
                  'manifestoP2',
                  "In OncoRAG Ultra, I engineered deterministic 4-factor risk scorers to prevent clinical hallucination. In Chef AI Pro 2.0, I built autonomous state machines with LangGraph backed by 48 passing tests. In Women's Clothing Sentiment, I rigorously evaluated 19 model architectures on 23,000+ reviews."
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
                  <Cpu className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('about', 'dataFirstTitle', 'DATA-FIRST')}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-zinc-100 mb-1">
                  {t('about', 'dataFirstSub', 'Clean Embeddings & Chunking')}
                </h3>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                  {isAr
                    ? 'أداء أنظمة الـ RAG يتحدد بجودة المعالجة المسبقة؛ أمنح الأولوية للتجزئة الواعية للتنسيق وإثراء البيانات الوصفية.'
                    : 'RAG performance is dictated by preprocessing quality. I prioritize layout-aware chunking and metadata enrichment.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('about', 'empiricalTitle', 'EMPIRICAL')}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-zinc-100 mb-1">
                  {t('about', 'empiricalSub', 'Calibrated Tests & Benchmarks')}
                </h3>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                  {isAr
                    ? 'يتضمن كل نظام أجنحة اختبارات وحدة وتكامل مؤتمتة وتوزيعات احتمالية تمت معايرتها بدقة.'
                    : 'Every system includes automated unit/integration suites and calibrated probability distributions.'}
                </p>
              </div>
            </div>

            <div className="hidden md:block w-full">
              <CredentialsBlock />
            </div>
          </div>
        </div>

        {/* Depth-Over-Breadth Production Proof Matrix */}
        <div className="p-5 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 block mb-1">
                {t('about', 'proofMatrixTag', '// Verifiable Competence')}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                {t('about', 'proofMatrixTitle', 'Depth-Over-Breadth Production Proof Matrix')}
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-300 bg-zinc-950 px-3 py-1 rounded-full border border-zinc-800 self-start sm:self-auto">
              {t('about', 'proofMatrixSub', 'Zero keyword stuffing • Verifiable repositories')}
            </span>
          </div>

          <div className="hidden md:block overflow-x-auto pb-2">
            <table className="w-full text-start text-xs font-mono min-w-[540px]">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 pb-2">
                  <th className="py-2.5 pe-4 font-semibold text-[11px]">
                    {isAr ? 'المجال التقني' : 'TECHNOLOGY DOMAIN'}
                  </th>
                  <th className="py-2.5 px-4 font-semibold text-[11px]">
                    {isAr ? 'العمق الهندسي' : 'ENGINEERING DEPTH'}
                  </th>
                  <th className="py-2.5 ps-4 font-semibold text-[11px]">
                    {isAr ? 'الدليل البرمجي القابل للتحقق' : 'PRODUCTION PROOF ARTIFACT'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 font-sans">
                {productionProofMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="py-3.5 pe-4 font-bold text-zinc-100 font-mono whitespace-nowrap">
                      {row.domain}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${row.badgeColor}`}>
                        {row.level}
                      </span>
                    </td>
                    <td className="py-3.5 ps-4 text-zinc-300 text-xs leading-relaxed">{row.artifact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {(showAllMatrix ? productionProofMatrix : productionProofMatrix.slice(0, 3)).map((row, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/90 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-sm text-zinc-100">{row.domain}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${row.badgeColor}`}>
                    {row.level}
                  </span>
                </div>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed">{row.artifact}</p>
              </div>
            ))}
            {productionProofMatrix.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllMatrix(!showAllMatrix)}
                className="min-h-[44px] w-full py-2.5 px-4 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800/70 text-xs font-mono text-cyan-400 flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {showAllMatrix
                    ? isAr
                      ? 'عرض أهم 3 مجالات فقط ↑'
                      : 'Show Top 3 Domains ↑'
                    : isAr
                    ? `عرض المصفوفة كاملة (${productionProofMatrix.length - 3} إضافية) ↓`
                    : `View Full Proof Matrix (${productionProofMatrix.length - 3} More) ↓`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
