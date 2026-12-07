import React, { useEffect, useRef, useState } from 'react';
import { Layers, Activity, Cpu, CheckCircle2, Zap, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';

interface MetricStat {
  value: string;
  targetNumber?: number;
  formatAnimated?: (current: number) => string;
  label: string;
  subtext: string;
  icon: React.ElementType;
  ltrValue?: boolean;
}

export const MetricsBanner: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config } = usePortfolioConfig();
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !config.settings.enableAmbientMotion) {
      setProgress(1);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const duration = 1100;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
            setProgress(eased);
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            }
          };

          setProgress(0);
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [config.settings.enableAmbientMotion]);

  const stats: MetricStat[] = [
    {
      value: '3',
      targetNumber: 3,
      formatAnimated: (n) => `${Math.round(n)}`,
      label: isAr ? 'أنظمة إنتاجية' : 'Production Systems',
      subtext: isAr ? 'أنظمة RAG ووكلاء وNLP' : 'RAG, Multi-Agent & NLP',
      icon: Layers,
      ltrValue: true,
    },
    {
      value: '23,486+',
      targetNumber: 23486,
      formatAnimated: (n) => `${Math.round(n).toLocaleString('en-US')}+`,
      label: isAr ? 'مراجعة تم تحليلها' : 'Reviews Processed',
      subtext: isAr ? 'مجموعة تقييم التجارة الإلكترونية' : 'E-commerce Benchmark Corpus',
      icon: Activity,
      ltrValue: true,
    },
    {
      value: '19',
      targetNumber: 19,
      formatAnimated: (n) => `${Math.round(n)}`,
      label: isAr ? 'معمارية خضعت للتقييم' : 'Models Evaluated',
      subtext: isAr ? 'مصفوفة مقارنة منهجية' : 'Comparative Architecture Matrix',
      icon: Cpu,
      ltrValue: true,
    },
    {
      value: '48 / 48',
      targetNumber: 48,
      formatAnimated: (n) => `${Math.round(n)} / 48`,
      label: isAr ? 'اختبارات CI/CD ناجحة' : 'CI/CD Tests Passing',
      subtext: isAr ? 'تغطية 100% لاختبارات Async' : '100% Async Test Coverage',
      icon: CheckCircle2,
      ltrValue: true,
    },
    {
      value: isAr ? '10 أورام' : '10 Types',
      targetNumber: 10,
      formatAnimated: (n) => (isAr ? `${Math.round(n)} أورام` : `${Math.round(n)} Types`),
      label: isAr ? 'أدلة علاج الأورام' : 'Oncology Guidelines',
      subtext: isAr ? 'معرفة سريرية قطعية موثقة' : 'Deterministic Clinical Knowledge',
      icon: Award,
      ltrValue: false,
    },
    {
      value: '< 4ms',
      label: isAr ? 'زمن الاستدلال' : 'Inference Latency',
      subtext: isAr ? 'تسريع DeBERTa عبر ONNX' : 'DeBERTa ONNX Optimization',
      icon: Zap,
      ltrValue: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="tabular-nums py-10 sm:py-14 bg-zinc-950 border-y border-zinc-900 relative overflow-hidden text-start"
    >
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[150px] bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-5 sm:mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-0.5 rounded">
                03
              </span>
              <span className="text-xs font-mono text-cyan-400">
                {t('metrics', 'tag', '// Quantitative Proof')}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {isAr ? 'الأرقام والإثباتات وراء الهندسة' : 'The Numbers Behind The Engineering'}
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>
              {isAr
                ? 'جميع الأرقام موثقة وقابلة لإعادة التحقق على GitHub'
                : 'All Metrics Replicable & Verified on GitHub'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-zinc-900/45 border border-zinc-800/90 border-t-zinc-700/50 hover:border-cyan-500/35 hover:bg-zinc-900/70 transition-all duration-300 group shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-105 group-hover:border-cyan-500/40 transition-all">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div
                    dir={stat.ltrValue ? 'ltr' : undefined}
                    className="text-xl sm:text-2xl font-mono font-bold text-zinc-50 mb-1 tracking-tight text-start"
                  >
                    {stat.targetNumber !== undefined && stat.formatAnimated
                      ? stat.formatAnimated(stat.targetNumber * progress)
                      : stat.value}
                  </div>
                  <div className="text-xs font-semibold text-zinc-200 mb-0.5">{stat.label}</div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-400 font-sans leading-snug mt-1">
                  {stat.subtext}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
