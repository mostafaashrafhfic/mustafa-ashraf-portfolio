import React from 'react';
import { Layers, Activity, Cpu, CheckCircle2, Zap, ShieldAlert, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MetricStat {
  value: string;
  label: string;
  subtext: string;
  icon: React.ElementType;
}

export const MetricsBanner: React.FC = () => {
  const { language, t } = useLanguage();

  const stats: MetricStat[] = [
    {
      value: '3',
      label: language === 'ar' ? 'أنظمة Production' : 'Production Systems',
      subtext: language === 'ar' ? 'أنظمة RAG ووكلاء وNLP' : 'RAG, Multi-Agent & NLP',
      icon: Layers,
    },
    {
      value: '23,486+',
      label: language === 'ar' ? 'مراجعة تم تحليلها' : 'Reviews Processed',
      subtext: language === 'ar' ? 'قاعدة بيانات تقييم التجارة' : 'E-commerce Benchmark Corpus',
      icon: Activity,
    },
    {
      value: '19',
      label: language === 'ar' ? 'معمارية تم تقييمها' : 'Models Evaluated',
      subtext: language === 'ar' ? 'مصفوفة مقارنة منهجية' : 'Comparative Architecture Matrix',
      icon: Cpu,
    },
    {
      value: '48 / 48',
      label: language === 'ar' ? 'اختبارات CI/CD ناجحة' : 'CI/CD Tests Passing',
      subtext: language === 'ar' ? 'تغطية 100% لاختبارات Async' : '100% Async Test Coverage',
      icon: CheckCircle2,
    },
    {
      value: '10 Types',
      label: language === 'ar' ? 'أدلة علاج الأورام' : 'Oncology Guidelines',
      subtext: language === 'ar' ? 'معرفة سريرية قطعية' : 'Deterministic Clinical Knowledge',
      icon: Award,
    },
    {
      value: '< 4ms',
      label: language === 'ar' ? 'زمن الاستدلال (Latency)' : 'Inference Latency',
      subtext: language === 'ar' ? 'تسريع DeBERTa عبر ONNX' : 'DeBERTa ONNX Optimization',
      icon: Zap,
    },
  ];

  return (
    <section id="proof" className="py-8 sm:py-12 bg-zinc-950 border-y border-zinc-900 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[150px] bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-4 sm:mb-8">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
              {t('metrics', 'tag', '// Quantitative Proof')}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'ar' ? 'الأرقام والإثباتات وراء الهندسة' : 'The Numbers Behind The Engineering'}
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>
              {language === 'ar'
                ? 'جميع الأرقام موثقة وقابلة لإعادة التحقق على GitHub'
                : 'All Metrics Replicable & Verified on GitHub'}
            </span>
          </div>
        </div>

        {/* 6-Metric Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-3.5 sm:p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/90 border-t-zinc-700/50 hover:border-cyan-500/35 hover:bg-zinc-900/70 transition-all duration-300 group shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center text-cyan-400 mb-2.5 sm:mb-3 group-hover:scale-105 group-hover:border-cyan-500/40 transition-all">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-mono font-bold text-zinc-50 mb-1 tracking-tight truncate">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-zinc-200 mb-0.5">
                    {stat.label}
                  </div>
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
