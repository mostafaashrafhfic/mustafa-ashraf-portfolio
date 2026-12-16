// Section 3 — Unified Tabbed Architecture & Telemetry Inspector consolidating RAG, Agents/MCP, and Sub-4ms ONNX Matrix.

import React, { useEffect, useState } from 'react';
import { Bot, Cpu, Database } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { resolveArchTabForLens } from './LensBar';
import { OncoRagFlow } from './OncoRagFlow';
import { AgenticTrack } from './AgenticTrack';
import { NlpBenchmarkMatrix } from './NlpBenchmarkMatrix';

type ArchTabId = 'rag' | 'agents' | 'ml';

export const ArchitectureInspector: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { activeLens } = usePortfolioConfig();
  const { ref, isRevealed } = useIntersectionReveal();

  const [activeTab, setActiveTab] = useState<ArchTabId>(() => resolveArchTabForLens(activeLens));

  // Automatically sync tab whenever the visitor switches the active URL lens
  useEffect(() => {
    setActiveTab(resolveArchTabForLens(activeLens));
  }, [activeLens.id, activeLens.slugs.join('+')]);

  const tabs: Array<{
    id: ArchTabId;
    code: string;
    shortEn: string;
    shortAr: string;
    labelEn: string;
    labelAr: string;
    icon: React.ElementType;
  }> = [
    {
      id: 'rag',
      code: '01',
      shortEn: '01 RAG',
      shortAr: '01 RAG',
      labelEn: '01 // Clinical Hybrid RAG Pipeline',
      labelAr: '01 // خط استرجاع RAG السريري الهجين',
      icon: Database,
    },
    {
      id: 'agents',
      code: '02',
      shortEn: '02 Agents',
      shortAr: '02 وكلاء',
      labelEn: '02 // Stateful LangGraph & MCP Agents',
      labelAr: '02 // وكلاء LangGraph وبوابات MCP',
      icon: Bot,
    },
    {
      id: 'ml',
      code: '03',
      shortEn: '03 ONNX',
      shortAr: '03 ONNX',
      labelEn: '03 // 19-Model Sub-4ms ONNX Matrix',
      labelAr: '03 // مصفوفة 19 نموذجاً <4ms',
      icon: Cpu,
    },
  ];

  return (
    <section
      id="architecture-inner"
      className="py-16 sm:py-22 bg-zinc-950 border-t border-zinc-900 relative"
      ref={ref}
    >
      {/* Legacy anchor alias */}
      <div id="agentic" className="absolute -top-20" aria-hidden="true" />

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${
          isRevealed ? 'is-revealed' : ''
        } text-start`}
      >
        {/* Header */}
        <div className="max-w-3xl mb-7 sm:mb-9 reveal-child">
          <h2 className="heading-section font-bold text-zinc-100">
            {t(
              'architecture',
              'title',
              isAr
                ? 'فاحص المعمارية والتيليمتري التفاعلي'
                : 'Interactive Architecture & Telemetry Inspector'
            )}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 leading-relaxed font-sans">
            {t('architecture', 'subtitle')}
          </p>
        </div>

        {/* 3 Crisp Architecture Inspector Tabs (3-up Grid on Mobile with Short Labels, Full Labels on Desktop) */}
        <div
          role="tablist"
          aria-label={isAr ? 'تبويبات فحص المعمارية' : 'Architecture Inspector Tabs'}
          className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 mb-6 reveal-child"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] sm:min-h-[46px] min-w-0 px-2 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs lg:text-sm font-mono transition-colors duration-75 active:scale-[0.98] flex items-center justify-center gap-1.5 sm:gap-2 overflow-hidden ${
                  isSelected
                    ? 'bg-cyan-400 text-zinc-950 font-bold shadow-sm'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-800/75'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                    isSelected ? 'text-zinc-950' : 'text-cyan-400'
                  }`}
                />
                <span className="md:hidden truncate">{isAr ? tab.shortAr : tab.shortEn}</span>
                <span className="hidden md:inline truncate">{isAr ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Active Inspector Panel */}
        <div role="tabpanel" className="reveal-child animate-fadeIn">
          {activeTab === 'rag' && <OncoRagFlow embedded />}
          {activeTab === 'agents' && <AgenticTrack embedded />}
          {activeTab === 'ml' && <NlpBenchmarkMatrix embedded />}
        </div>
      </div>
    </section>
  );
};

export default ArchitectureInspector;
