import React, { useState } from 'react';
import {
  Terminal,
  Check,
  Layers,
  Cpu,
  Database,
  Wrench,
  ArrowUpRight,
  Stethoscope,
  ShoppingBag,
  Bot,
  Scale,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/personal';
import { TechRadar } from './TechRadar';
import { useLanguage } from '../context/LanguageContext';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

export const SkillsMatrix: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { ref, isRevealed } = useIntersectionReveal();
  const [showAllIndustries, setShowAllIndustries] = useState(false);

  const categoryTranslationsAr = [
    { title: 'أطر الذكاء الاصطناعي والاسترجاع', subtitle: 'التنسيق وبناء الوكلاء' },
    { title: 'تعلّم الآلة وهندسة البيانات', subtitle: 'النمذجة والتقييم المعياري' },
    { title: 'الأنظمة الخلفية وقواعد البيانات', subtitle: 'واجهات الـ API والتخزين' },
    { title: 'البنية التحتية وجودة الإنتاج', subtitle: 'الحاويات والاختبارات المؤتمتة' },
  ];

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layers className="w-5 h-5 text-cyan-400" />;
      case 1:
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 2:
        return <Database className="w-5 h-5 text-cyan-400" />;
      case 3:
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Terminal className="w-5 h-5 text-cyan-400" />;
    }
  };

  const industries = [
    {
      id: 'healthcare',
      title: isAr ? 'الرعاية الصحية والتقنيات الحيوية السريرية' : 'Healthcare & Clinical Biotech',
      icon: Stethoscope,
      useCases: isAr
        ? [
            'بحث RAG في أدلة NCCN الطبية بإسناد موثق للمراجع بنسبة 100%',
            'استخراج بصري لتحاليل الأنسجة وتقارير المختبر عبر Gemini Vision',
            'معايرة رياضية قطعية رباعية العوامل لمراحل الأورام وفق AJCC',
          ]
        : [
            'NCCN clinical guideline RAG search with 100% citation grounding',
            'Multimodal pathology & histology scan OCR extraction via Gemini Vision',
            'Deterministic 4-factor AJCC staging math calibration & risk triage',
          ],
      productionProof: isAr ? 'منصة OncoRAG Ultra' : 'OncoRAG Ultra Platform',
      targetHash: '#project-oncorag',
    },
    {
      id: 'ecommerce',
      title: isAr ? 'التجارة الإلكترونية وذكاء التجزئة' : 'E-Commerce & Retail Intelligence',
      icon: ShoppingBag,
      useCases: isAr
        ? [
            'تحليل مشاعر متعدد الجوانب عالي الإنتاجية لأكثر من 23,000 مراجعة',
            'استدلال على الـ CPU في أقل من 5ms عبر نماذج مكممة INT8 وONNX',
            'تشغيل محلي كامل بتكلفة $0 لكل توكن سحابي',
          ]
        : [
            'High-throughput aspect-based sentiment scoring on 23,000+ reviews',
            'Sub-5ms CPU inference with INT8 quantized DeBERTa-v3 on ONNX',
            'Zero-token-cost local deployment with $0 cloud API overhead',
          ],
      productionProof: isAr ? 'مصفوفة الـ 19 نموذجاً' : 'Clothing Sentiment Matrix (19 Models)',
      targetHash: '#project-womens-clothing-sentiment',
    },
    {
      id: 'automation',
      title: isAr ? 'أتمتة العمليات بالأنظمة الوكيلة' : 'Autonomous Multi-Agent Operations',
      icon: Bot,
      useCases: isAr
        ? [
            'موجه حالات دوري بـ LangGraph ينسق بين عقد الوكلاء المتخصصة',
            'استدعاء أدوات متوازي (بحث Tavily الحي + بيانات التغذية USDA)',
            'حلقات تصحيح ذاتي مع إيقاف فوري عبر إشارات AbortController',
          ]
        : [
            'LangGraph cyclical state router coordinating specialized agents',
            'Parallel tool use (Tavily real-time web search + USDA Nutrition API)',
            'Self-healing evaluator loops with AbortController timeout handling',
          ],
      productionProof: isAr ? 'منظومة Chef AI Pro' : 'Chef AI Pro LangGraph System',
      targetHash: '#project-chef-ai-pro',
    },
    {
      id: 'enterprise-qa',
      title: isAr ? 'البحث المؤسسي والمستندات القانونية' : 'Enterprise Legal & Document QA',
      icon: Scale,
      useCases: isAr
        ? [
            'تجزئة واعية للتنسيق مع تحليل الجداول المعقدة ضوئياً',
            'استرجاع هجين يدمج ChromaDB مع خوارزمية RRF لإعادة الترتيب',
            'نشر معزول داخل خوادم المؤسسة (Air-Gapped) يمنع تسرب البيانات',
          ]
        : [
            'Layout-aware document chunking & optical table structure parsing',
            'ChromaDB vector embedding with Reciprocal Rank Fusion (RRF)',
            'Air-gapped on-premise deployment guaranteeing zero data leakage',
          ],
      productionProof: isAr ? 'معمارية RAG المعزولة' : 'Air-Gapped Hybrid RAG Architecture',
      targetHash: '#services',
    },
  ];

  return (
    <section id="skills" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative" ref={ref}>
      <div className={`journey-connector ${isRevealed ? 'is-revealed' : ''}`} />
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${isRevealed ? 'is-revealed' : ''} text-start`}>
        {/* Unified Section Header */}
        <div className="flex items-center gap-3 mb-3 reveal-child">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            02
          </span>
          <span className="text-zinc-400 font-mono text-xs sm:text-sm">
            {t('skills', 'code', '// TECHNICAL STACK & ARCHITECTURE RADAR')}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12 reveal-child">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {t('skills', 'title', 'Production Stack & Technical Capabilities')}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base mt-2 max-w-2xl font-sans leading-relaxed">
              {t(
                'skills',
                'subtitle',
                'Real frameworks and tools battle-tested in deployed systems, free from arbitrary percentage bars.'
              )}
            </p>
          </div>

          <div className="text-xs font-mono text-zinc-300 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg self-start md:self-auto">
            <span>{t('skills', 'badge', '● 0% Vanity Bars • 100% Verifiable Code')}</span>
          </div>
        </div>

        {/* Mobile Compact 2-Card Stack */}
        <div className="grid grid-cols-1 md:hidden gap-4 mb-10 reveal-child">
          <div className="glass-panel rounded-2xl p-5 border border-zinc-800/90 border-t-zinc-700/50 flex flex-col shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-zinc-950 border border-zinc-800">
                <Cpu className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-100">
                  {isAr ? 'الذكاء الاصطناعي وتعلّم الآلة' : 'AI & Machine Learning'}
                </h3>
                <p className="text-[11px] font-mono text-zinc-400">
                  {isAr ? 'نماذج، استرجاع RAG، وكلاء وبيانات' : 'Models, RAG, Agents & Data'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-zinc-800/80">
              {SKILL_CATEGORIES.slice(0, 2)
                .flatMap((cat) => cat.skills)
                .map((skill, idx) => (
                  <span
                    key={idx}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/70 border border-zinc-800/70 text-xs font-mono text-zinc-200"
                  >
                    {skill.name}
                  </span>
                ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-zinc-800/90 border-t-zinc-700/50 flex flex-col shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-zinc-950 border border-zinc-800">
                <Wrench className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-100">
                  {isAr ? 'هندسة الخوادم والبنية التحتية' : 'Backend & Infrastructure'}
                </h3>
                <p className="text-[11px] font-mono text-zinc-400">
                  {isAr ? 'واجهات FastAPI، قواعد بيانات وحاويات Docker' : 'FastAPI, Databases, Security & Docker'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-zinc-800/80">
              {SKILL_CATEGORIES.slice(2, 4)
                .flatMap((cat) => cat.skills)
                .map((skill, idx) => (
                  <span
                    key={idx}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/70 border border-zinc-800/70 text-xs font-mono text-zinc-200"
                  >
                    {skill.name}
                  </span>
                ))}
            </div>
          </div>
        </div>

        {/* Desktop 4-Column Matrix Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-14 reveal-child">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const catAr = categoryTranslationsAr[idx];
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-5 sm:p-6 border border-zinc-800/90 border-t-zinc-700/50 hover:border-cyan-500/30 transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 shrink-0">
                      {getCategoryIcon(idx)}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-zinc-100">
                        {isAr && catAr ? catAr.title : cat.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400">
                        {isAr && catAr ? catAr.subtitle : cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 sm:pt-4 border-t border-zinc-800/80">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 flex items-center justify-between gap-2 hover:bg-zinc-800/40 transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span dir="ltr" className="text-xs sm:text-sm font-medium text-zinc-200 font-sans truncate">
                            {skill.name}
                          </span>
                        </div>
                        {skill.tag && (
                          <span
                            dir="ltr"
                            className="text-[10px] font-mono text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700/50 shrink-0"
                          >
                            {skill.tag}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-800/40 text-[11px] font-mono text-zinc-400">
                  {isAr ? 'مُثبت عملياً في مستودعات الإنتاج' : 'Verified in production repositories'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Industry-Specific Use Case Mapping Matrix */}
        <div className="p-5 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 reveal-child">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 block mb-1">
                {t('skills', 'domainTag', '// Domain Applications')}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                {t('skills', 'domainTitle', 'Industry-Specific Architecture Mapping')}
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              {t('skills', 'domainSubtitle', 'Translating engineering into vertical business solutions')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              const isHiddenOnMobile = !showAllIndustries && idx >= 2;
              return (
                <div
                  key={ind.id}
                  className={`p-5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-cyan-500/40 transition-all flex-col justify-between ${
                    isHiddenOnMobile ? 'hidden md:flex' : 'flex'
                  }`}
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-cyan-400 mb-3">
                      <Icon className="w-4 h-4" />
                    </div>

                    <h4 className="text-sm font-bold text-zinc-100 mb-3">{ind.title}</h4>

                    <ul className="space-y-2 text-xs text-zinc-300 font-sans mb-4">
                      {ind.useCases.map((uc, uIdx) => (
                        <li key={uIdx} className="flex items-start gap-1.5">
                          <span className="text-cyan-400 font-mono text-[10px] mt-0.5 shrink-0">↳</span>
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={ind.targetHash}
                    className="min-h-[38px] pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>{ind.productionProof}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 shrink-0" />
                  </a>
                </div>
              );
            })}
          </div>

          <div className="md:hidden text-center mt-5">
            <button
              type="button"
              onClick={() => setShowAllIndustries(!showAllIndustries)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
            >
              <span>
                {showAllIndustries
                  ? t('skills', 'collapseSolutions', 'Show Fewer Solutions ↑')
                  : t('skills', 'expandSolutions', 'View All 4 Industry Solutions (2 More) ↓')}
              </span>
            </button>
          </div>
        </div>

        {/* Production Technology Radar — Now Live on BOTH Desktop and Mobile (#radar) */}
        <TechRadar />
      </div>
    </section>
  );
};
