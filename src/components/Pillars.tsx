import React from 'react';
import { Database, Bot, Cpu, Server } from 'lucide-react';
import { TECHNICAL_PILLARS } from '../data/personal';

export const Pillars: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Database':
        return <Database className="w-6 h-6 text-cyan-400" />;
      case 'Bot':
        return <Bot className="w-6 h-6 text-purple-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-emerald-400" />;
      case 'Server':
        return <Server className="w-6 h-6 text-amber-400" />;
      default:
        return <Cpu className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="pillars" className="py-14 sm:py-20 md:py-24 bg-zinc-950/60 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 03
          </span>
          <span className="text-zinc-500 font-mono text-sm">// TECHNICAL PILLARS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              Architectural Domains of Specialization
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Systems engineered with mathematically sound principles, low latency budgets, and rigorous edge-case testing.
            </p>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {TECHNICAL_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-zinc-700 transition-colors">
                    {getIcon(pillar.iconName)}
                  </div>
                  <span className="text-xs font-mono text-zinc-600 group-hover:text-cyan-500 transition-colors font-bold">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-zinc-100 mb-3 group-hover:text-cyan-300 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800/80">
                <span className="text-[11px] font-mono text-zinc-500 block mb-1">KEY CRITERIA</span>
                <span className="text-xs font-mono text-zinc-300">{pillar.metrics}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
