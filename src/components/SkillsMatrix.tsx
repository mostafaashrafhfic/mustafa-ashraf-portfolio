import React, { useState } from 'react';
import { Terminal, Check, Layers, Cpu, Database, Wrench, ArrowUpRight, Stethoscope, ShoppingBag, Bot, Scale } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/personal';
import { TechRadar } from './TechRadar';
import { useLanguage } from '../context/LanguageContext';

export const SkillsMatrix: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedIndustry, setSelectedIndustry] = useState<string>('healthcare');
  const [showAllIndustries, setShowAllIndustries] = useState(false);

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
      title: 'Healthcare & Clinical Biotech',
      icon: Stethoscope,
      useCases: [
        'NCCN clinical guideline RAG search with 100% citation grounding',
        'Multimodal pathology & histology scan OCR extraction via Gemini Vision',
        'Deterministic 4-factor AJCC staging math calibration & risk triage',
      ],
      productionProof: 'OncoRAG Ultra Platform',
      targetHash: '#projects',
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce & Retail Intelligence',
      icon: ShoppingBag,
      useCases: [
        'High-throughput aspect-based sentiment scoring on 23,000+ reviews',
        'Sub-5ms CPU inference with INT8 quantized DeBERTa-v3 on ONNX',
        'Zero-token-cost local transformer deployment with $0 API overhead',
      ],
      productionProof: 'Clothing Sentiment Matrix (19 Models)',
      targetHash: '#projects',
    },
    {
      id: 'automation',
      title: 'Autonomous Multi-Agent Operations',
      icon: Bot,
      useCases: [
        'LangGraph cyclical state router coordinating specialized agents',
        'Parallel tool use (Tavily real-time web search + USDA Nutrition API)',
        'Self-healing evaluator loops with AbortController timeout handling',
      ],
      productionProof: 'Chef AI Pro LangGraph System',
      targetHash: '#projects',
    },
    {
      id: 'enterprise-qa',
      title: 'Enterprise Legal & Document QA',
      icon: Scale,
      useCases: [
        'Layout-aware document chunking & optical table structure parsing',
        'ChromaDB vector embedding with Reciprocal Rank Fusion (RRF)',
        'Air-gapped on-premise deployment guaranteeing zero data leakage',
      ],
      productionProof: 'Air-Gapped Hybrid RAG Architecture',
      targetHash: '#services',
    },
  ];

  return (
    <section id="skills" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            {t('skills', 'tag', 'SECTION 07')}
          </span>
          <span className="text-zinc-500 font-mono text-sm">{t('skills', 'code', '// TECHNICAL STACK & ARCHITECTURE RADAR')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {t('skills', 'title', 'Production Stack & Technical Capabilities')}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base mt-2 max-w-2xl font-sans leading-relaxed">
              {t('skills', 'subtitle', 'Real frameworks and tools battle-tested in deployed systems, free from arbitrary percentage bars.')}
            </p>
          </div>

          <div className="text-xs font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg self-start md:self-auto">
            <span>{t('skills', 'badge', '● 0% Vanity Bars • 100% Verifiable Code')}</span>
          </div>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-5 sm:p-6 border border-zinc-800/90 border-t-zinc-700/50 hover:border-cyan-500/30 transition-all flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800">
                    {getCategoryIcon(idx)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-zinc-100">{cat.title}</h3>
                    <p className="text-xs font-mono text-zinc-400">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-3 sm:pt-4 border-t border-zinc-800/80">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 flex items-center justify-between hover:bg-zinc-800/40 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-xs sm:text-sm font-medium text-zinc-200 font-sans">{skill.name}</span>
                      </div>
                      {skill.tag && (
                        <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700/50">
                          {skill.tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 sm:mt-6 pt-3 border-t border-zinc-800/40 text-[11px] font-mono text-zinc-500">
                Verified in project pipelines
              </div>
            </div>
          ))}
        </div>

        {/* Industry-Specific Use Case Mapping Matrix */}
        <div className="p-5 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 mb-12 sm:mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                // Domain Applications
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                Industry-Specific Architecture Mapping
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              Translating engineering into vertical business solutions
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

                    <h4 className="text-sm font-bold text-zinc-100 mb-3">
                      {ind.title}
                    </h4>

                    <ul className="space-y-2 text-xs text-zinc-400 font-sans mb-4">
                      {ind.useCases.map((uc, uIdx) => (
                        <li key={uIdx} className="flex items-start gap-1.5">
                          <span className="text-cyan-400 font-mono text-[10px] mt-0.5">↳</span>
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={ind.targetHash}
                    className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>{ind.productionProof}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Mobile Industry Solutions Expander */}
          <div className="md:hidden text-center mt-5">
            <button
              onClick={() => setShowAllIndustries(!showAllIndustries)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
            >
              <span>{showAllIndustries ? 'Show Fewer Solutions ↑' : 'View All 4 Industry Solutions (2 More) ↓'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Technology Radar */}
        <TechRadar />
      </div>
    </section>
  );
};

