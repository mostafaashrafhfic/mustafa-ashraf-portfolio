import React from 'react';
import { Terminal, Check, Layers, Cpu, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/personal';

export const SkillsMatrix: React.FC = () => {
  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Layers className="w-5 h-5 text-cyan-400" />;
      case 1:
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 2:
        return <Database className="w-5 h-5 text-purple-400" />;
      case 3:
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Terminal className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-zinc-950/70 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 06
          </span>
          <span className="text-zinc-500 font-mono text-sm">// VERIFIED TECHNICAL STACK</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              Production Stack & Technical Capabilities
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Real frameworks and tools battle-tested in deployed systems, free from arbitrary percentage bars.
            </p>
          </div>

          <div className="text-xs font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg self-start md:self-auto">
            <span>● 0% Vanity Bars • 100% Verifiable Code</span>
          </div>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-6 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                    {getCategoryIcon(idx)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-zinc-100">{cat.title}</h3>
                    <p className="text-xs font-mono text-zinc-400">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-zinc-800/60">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-xs sm:text-sm font-medium text-zinc-200">{skill.name}</span>
                      </div>
                      {skill.tag && (
                        <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded">
                          {skill.tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-800/40 text-[11px] font-mono text-zinc-500">
                Verified in project pipelines
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
