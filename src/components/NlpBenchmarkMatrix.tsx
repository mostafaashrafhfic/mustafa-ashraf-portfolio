import React, { useState } from 'react';
import { Cpu, Activity, Zap, CheckCircle2, TrendingUp, DollarSign } from 'lucide-react';

interface BenchmarkModel {
  name: string;
  architecture: string;
  testAccuracy: number;
  balancedAcc?: number;
  macroF1: number;
  latencyMs: number;
  memoryMb: number;
  costPerMTok: string;
  isChampion?: boolean;
}

export const NlpBenchmarkMatrix: React.FC = () => {
  const [suite, setSuite] = useState<'binary' | 'multiclass'>('binary');
  const [showAllMobile, setShowAllMobile] = useState(false);

  // Real empirical data from the 19-model evaluation suite
  const binaryModels: BenchmarkModel[] = [
    {
      name: 'Linear SVM',
      architecture: 'Classical SGD',
      testAccuracy: 95.36,
      balancedAcc: 84.10,
      macroF1: 0.88,
      latencyMs: 3.8,
      memoryMb: 120,
      costPerMTok: '$0 (Local CPU)',
      isChampion: true,
    },
    {
      name: 'Bagging (Linear SVM)',
      architecture: 'Ensemble',
      testAccuracy: 95.23,
      balancedAcc: 83.90,
      macroF1: 0.87,
      latencyMs: 12.0,
      memoryMb: 180,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'AdaBoost (SVM)',
      architecture: 'Ensemble',
      testAccuracy: 94.73,
      balancedAcc: 83.20,
      macroF1: 0.86,
      latencyMs: 15.0,
      memoryMb: 190,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'LightGBM',
      architecture: 'Gradient Boosted Trees',
      testAccuracy: 94.58,
      balancedAcc: 82.70,
      macroF1: 0.86,
      latencyMs: 4.2,
      memoryMb: 140,
      costPerMTok: '$0 (Local CPU)',
      isChampion: true,
    },
    {
      name: 'Logistic Regression',
      architecture: 'Classical Linear',
      testAccuracy: 93.64,
      balancedAcc: 81.40,
      macroF1: 0.84,
      latencyMs: 2.1,
      memoryMb: 95,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'RoBERTa Base',
      architecture: 'Transformer Deep Learning',
      testAccuracy: 93.40,
      balancedAcc: 81.10,
      macroF1: 0.85,
      latencyMs: 37.0,
      memoryMb: 850,
      costPerMTok: '$0 (Local GPU/CPU)',
    },
    {
      name: 'Multinomial Naive Bayes',
      architecture: 'Classical Probabilistic',
      testAccuracy: 91.85,
      balancedAcc: 77.20,
      macroF1: 0.80,
      latencyMs: 1.4,
      memoryMb: 70,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'K-Nearest Neighbors (KNN)',
      architecture: 'Instance-Based',
      testAccuracy: 91.22,
      balancedAcc: 76.50,
      macroF1: 0.79,
      latencyMs: 24.0,
      memoryMb: 350,
      costPerMTok: '$0 (Local CPU)',
    },
  ];

  const multiclassModels: BenchmarkModel[] = [
    {
      name: 'Bagging (Logistic Regression)',
      architecture: 'Ensemble',
      testAccuracy: 84.19,
      balancedAcc: 60.65,
      macroF1: 0.64,
      latencyMs: 8.5,
      memoryMb: 150,
      costPerMTok: '$0 (Local CPU)',
      isChampion: true,
    },
    {
      name: 'Logistic Regression',
      architecture: 'Classical Linear',
      testAccuracy: 84.15,
      balancedAcc: 61.22,
      macroF1: 0.64,
      latencyMs: 2.3,
      memoryMb: 100,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'Bagging (Linear SVM)',
      architecture: 'Ensemble',
      testAccuracy: 83.97,
      balancedAcc: 59.28,
      macroF1: 0.62,
      latencyMs: 14.0,
      memoryMb: 190,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'Linear SVM',
      architecture: 'Classical SGD',
      testAccuracy: 83.90,
      balancedAcc: 58.68,
      macroF1: 0.61,
      latencyMs: 4.1,
      memoryMb: 125,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'AdaBoost (SVM)',
      architecture: 'Ensemble',
      testAccuracy: 83.11,
      balancedAcc: 57.38,
      macroF1: 0.59,
      latencyMs: 16.5,
      memoryMb: 210,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'Multinomial Naive Bayes',
      architecture: 'Classical Probabilistic',
      testAccuracy: 82.18,
      balancedAcc: 52.42,
      macroF1: 0.57,
      latencyMs: 1.5,
      memoryMb: 75,
      costPerMTok: '$0 (Local CPU)',
    },
    {
      name: 'RoBERTa Base',
      architecture: 'Transformer Deep Learning',
      testAccuracy: 80.20,
      balancedAcc: 57.98,
      macroF1: 0.56,
      latencyMs: 38.0,
      memoryMb: 860,
      costPerMTok: '$0 (Local GPU/CPU)',
    },
    {
      name: 'K-Nearest Neighbors (KNN)',
      architecture: 'Instance-Based',
      testAccuracy: 79.55,
      balancedAcc: 54.17,
      macroF1: 0.55,
      latencyMs: 26.0,
      memoryMb: 360,
      costPerMTok: '$0 (Local CPU)',
    },
  ];

  const currentModels = suite === 'binary' ? binaryModels : multiclassModels;

  return (
    <div className="p-5 sm:p-7 rounded-2xl bg-zinc-900/60 border border-zinc-800 relative overflow-hidden my-8 shadow-xl">
      {/* Header and Suite Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800 mb-6">
        <div>
          <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
            // EMPIRICAL VALIDATION // 19-MODEL BENCHMARK
          </span>
          <h3 className="text-base sm:text-lg font-bold text-zinc-100 flex items-center gap-2">
            <span>Model Comparison Matrix & Efficiency Trade-offs</span>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
              23,486 Reviews
            </span>
          </h3>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800 self-start sm:self-auto">
          <button
            onClick={() => setSuite('binary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              suite === 'binary'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            2-Class Binary Suite (19.8k)
          </button>
          <button
            onClick={() => setSuite('multiclass')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              suite === 'multiclass'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            3-Class Multiclass Suite (22.6k)
          </button>
        </div>
      </div>

      {/* Key Finding Callout Banner */}
      <div className="p-4 rounded-xl bg-zinc-950/80 border border-cyan-500/30 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-start gap-2.5">
          <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-zinc-300 leading-relaxed font-sans">
            <strong>Key Engineering Finding:</strong> Highly-calibrated classical models (Linear SVM 95.36% / LightGBM 94.58%) outperformed large transformers on raw classification accuracy while running <strong className="text-emerald-400">10x to 25x faster</strong> (<strong className="text-emerald-400">~4ms</strong> vs 37ms) at <strong className="text-emerald-400">$0 cloud token cost</strong>.
          </p>
        </div>
        <span className="text-[11px] font-mono text-emerald-400 whitespace-nowrap bg-emerald-950/40 px-2.5 py-1 rounded border border-emerald-800/40 self-start md:self-auto">
          Production Pick: LightGBM / Linear SVM
        </span>
      </div>

      {/* Benchmark Matrix Visual (Stacked responsive on mobile, table on desktop) */}
      <div className="hidden md:block overflow-x-auto pb-2">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400">
              <th className="py-2.5 pr-4 font-semibold uppercase text-[11px]">Model & Architecture</th>
              <th className="py-2.5 px-3 font-semibold uppercase text-[11px]">Test Acc</th>
              <th className="py-2.5 px-3 font-semibold uppercase text-[11px]">Macro F1</th>
              <th className="py-2.5 px-3 font-semibold uppercase text-[11px]">Inference Latency</th>
              <th className="py-2.5 px-3 font-semibold uppercase text-[11px]">Memory</th>
              <th className="py-2.5 pl-3 font-semibold uppercase text-[11px]">API Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-sans">
            {currentModels.map((m, idx) => (
              <tr
                key={idx}
                className={`hover:bg-zinc-800/30 transition-colors ${
                  m.isChampion ? 'bg-cyan-950/20' : ''
                }`}
              >
                <td className="py-3 pr-4 font-mono font-medium text-zinc-100 flex items-center gap-2">
                  <span>{m.name}</span>
                  {m.isChampion && (
                    <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/80 border border-cyan-800 px-1.5 py-0.2 rounded">
                      TOP PERFORMER
                    </span>
                  )}
                  <span className="text-[10px] text-zinc-500 font-sans">({m.architecture})</span>
                </td>
                <td className="py-3 px-3 font-mono font-bold text-cyan-300">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-cyan-400 h-full rounded-full"
                        style={{ width: `${m.testAccuracy}%` }}
                      />
                    </div>
                    <span>{m.testAccuracy.toFixed(2)}%</span>
                  </div>
                </td>
                <td className="py-3 px-3 font-mono text-zinc-300">
                  {m.macroF1.toFixed(2)}
                </td>
                <td className="py-3 px-3 font-mono">
                  <span
                    className={
                      m.latencyMs < 5
                        ? 'text-emerald-400 font-bold'
                        : m.latencyMs < 15
                        ? 'text-cyan-300'
                        : 'text-amber-400'
                    }
                  >
                    ~{m.latencyMs}ms
                  </span>
                </td>
                <td className="py-3 px-3 font-mono text-zinc-400">
                  {m.memoryMb} MB
                </td>
                <td className="py-3 pl-3 font-mono text-emerald-400 text-[11px]">
                  {m.costPerMTok}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards Presentation (Below md) */}
      <div className="md:hidden space-y-3">
        {(showAllMobile ? currentModels : currentModels.slice(0, 3)).map((m, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-xl border ${
              m.isChampion
                ? 'bg-cyan-950/30 border-cyan-500/40 shadow-sm'
                : 'bg-zinc-950/80 border-zinc-800/80'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div>
                <h4 className="text-xs font-bold text-zinc-100 font-mono">
                  {m.name}
                </h4>
                <span className="text-[10px] text-zinc-500 font-sans">
                  {m.architecture}
                </span>
              </div>
              {m.isChampion && (
                <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/90 border border-cyan-800 px-1.5 py-0.2 rounded">
                  TOP PICK
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/60 font-mono text-left mb-2">
              <div>
                <span className="text-[9px] text-zinc-500 block">ACCURACY</span>
                <span className="text-xs font-bold text-cyan-300">{m.testAccuracy.toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-[9px] text-zinc-500 block">LATENCY</span>
                <span className="text-xs font-bold text-emerald-400">~{m.latencyMs}ms</span>
              </div>
              <div>
                <span className="text-[9px] text-zinc-500 block">MACRO F1</span>
                <span className="text-xs font-bold text-zinc-200">{m.macroF1.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 px-1">
              <span>RAM: {m.memoryMb}MB</span>
              <span className="text-emerald-400">{m.costPerMTok}</span>
            </div>
          </div>
        ))}

        {currentModels.length > 3 && (
          <button
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="w-full py-2.5 px-4 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800/70 text-xs font-mono text-cyan-400 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>{showAllMobile ? 'Show Top 3 Evaluated Models ↑' : `View Full Model Benchmark (${currentModels.length - 3} More) ↓`}</span>
          </button>
        )}
      </div>
    </div>
  );
};
