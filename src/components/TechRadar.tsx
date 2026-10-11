import React, { useState } from 'react';
import { Compass, ShieldCheck, CheckCircle2, Eye, Ban, Sparkles, Filter, ChevronDown } from 'lucide-react';

interface RadarItem {
  name: string;
  ring: 'ADOPT' | 'TRIAL' | 'ASSESS' | 'HOLD';
  category: 'LLM & Agents' | 'Data & Retrieval' | 'Infra & Serving';
  rationale: string;
}

export const TechRadar: React.FC = () => {
  const [selectedRing, setSelectedRing] = useState<'ALL' | 'ADOPT' | 'TRIAL' | 'ASSESS' | 'HOLD'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'LLM & Agents' | 'Data & Retrieval' | 'Infra & Serving'>('ALL');
  const [showAllMobile, setShowAllMobile] = useState(false);

  const radarItems: RadarItem[] = [
    // ADOPT
    { name: 'FastAPI', ring: 'ADOPT', category: 'Infra & Serving', rationale: 'Unmatched ASGI async throughput, native Pydantic typing, and automatic OpenAPI Swagger docs.' },
    { name: 'LangGraph', ring: 'ADOPT', category: 'LLM & Agents', rationale: 'Cyclical state machine architecture with deterministic checkpointing and AbortController handling.' },
    { name: 'ChromaDB', ring: 'ADOPT', category: 'Data & Retrieval', rationale: 'Zero cloud egress cost, in-container privacy compliance, and rock-solid metadata filtering.' },
    { name: 'PyTorch & HuggingFace', ring: 'ADOPT', category: 'Infra & Serving', rationale: 'Industry-standard deep learning foundation for fine-tuning and domain adaptation.' },
    { name: 'Docker', ring: 'ADOPT', category: 'Infra & Serving', rationale: 'Reproducible isolated microservice packaging with healthchecks and secret isolation.' },
    { name: 'DeBERTa-v3 ONNX', ring: 'ADOPT', category: 'Infra & Serving', rationale: 'Sub-5ms local CPU inference with near-frontier accuracy for classification and sentiment.' },

    // TRIAL
    { name: 'Gemini 1.5 Flash Vision', ring: 'TRIAL', category: 'LLM & Agents', rationale: 'Extremely fast multimodal optical extraction with generous context window and low API cost.' },
    { name: 'Tavily Search API', ring: 'TRIAL', category: 'LLM & Agents', rationale: 'Purpose-built search grounding optimized for LLM agent research and real-time facts.' },
    { name: 'Reciprocal Rank Fusion (RRF)', ring: 'TRIAL', category: 'Data & Retrieval', rationale: 'Hybrid BM25 + dense re-ranking algorithm proving 15-20% higher domain recall.' },

    // ASSESS
    { name: 'Model Context Protocol (MCP)', ring: 'ASSESS', category: 'LLM & Agents', rationale: 'Standardized client-server protocol for connecting AI models to external tools and data stores.' },
    { name: 'PydanticAI', ring: 'ASSESS', category: 'LLM & Agents', rationale: 'Type-safe agentic framework bringing strict software engineering patterns to GenAI.' },
    { name: 'DSPy (Stanford)', ring: 'ASSESS', category: 'LLM & Agents', rationale: 'Algorithmic prompt optimization replacing manual trial-and-error prompt engineering.' },

    // HOLD
    { name: 'Unbounded Autonomous Agents', ring: 'HOLD', category: 'LLM & Agents', rationale: 'Open-ended agent loops without strict state bounds or recursion limits cause catastrophic cost overruns.' },
    { name: 'RAG Without Re-ranking', ring: 'HOLD', category: 'Data & Retrieval', rationale: 'Naive vector top-k retrieval suffers from high hallucination rates on technical domain queries.' },
    { name: 'Raw Prompt Chaining Without Schemas', ring: 'HOLD', category: 'LLM & Agents', rationale: 'Unvalidated string outputs fail unpredictably in production; strict Pydantic parsing is mandatory.' },
  ];

  const ringMetadata: Record<string, { label: string; desc: string; color: string; badge: string }> = {
    ADOPT: {
      label: 'ADOPT (Production-Proven)',
      desc: 'Technologies battle-tested in live environments with 100% test coverage and predictable stability.',
      color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300',
      badge: 'bg-emerald-950/80 text-emerald-400 border-emerald-700/80',
    },
    TRIAL: {
      label: 'TRIAL (Validated in Solutions)',
      desc: 'Proven in active client prototypes and projects; ready for selective enterprise rollout.',
      color: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300',
      badge: 'bg-cyan-950/80 text-cyan-400 border-cyan-700/80',
    },
    ASSESS: {
      label: 'ASSESS (Evaluating for Enterprise)',
      desc: 'Actively tracking technical evolution, safety benchmarks, and architectural ergonomics.',
      color: 'border-amber-500/40 bg-amber-950/20 text-amber-300',
      badge: 'bg-amber-950/80 text-amber-400 border-amber-700/80',
    },
    HOLD: {
      label: 'HOLD (Avoid in Production)',
      desc: 'Patterns that introduce unmanageable cost spikes, security vulnerabilities, or fragility in production.',
      color: 'border-red-500/40 bg-red-950/20 text-red-300',
      badge: 'bg-red-950/80 text-red-400 border-red-700/80',
    },
  };

  const filteredItems = radarItems.filter((item) => {
    if (selectedRing !== 'ALL' && item.ring !== selectedRing) return false;
    if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div id="radar" className="my-10 sm:my-16 p-5 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
            // Technology Curation & Standards
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2">
            <span>Production Technology Radar</span>
            <Compass className="w-5 h-5 text-cyan-400" />
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl font-sans">
            How I evaluate, select, and filter technologies for client systems — separating marketing hype from resilient production tooling.
          </p>
        </div>

        {/* Ring Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-zinc-950 p-1.5 rounded-xl border border-zinc-800">
          {(['ALL', 'ADOPT', 'TRIAL', 'ASSESS', 'HOLD'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRing(r)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                selectedRing === r
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Radar Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item, idx) => {
          const meta = ringMetadata[item.ring];
          const isHiddenOnMobile = !showAllMobile && idx >= 6;
          return (
            <div
              key={idx}
              className={`p-4 rounded-xl border bg-zinc-950/60 ${meta.color} flex-col justify-between transition-all ${
                isHiddenOnMobile ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${meta.badge}`}>
                    {item.ring}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">
                    {item.category}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-zinc-100 mb-1.5">
                  {item.name}
                </h4>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {item.rationale}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Expand / Collapse Button */}
      {filteredItems.length > 6 && (
        <div className="md:hidden mt-6 text-center">
          <button
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
          >
            <span>{showAllMobile ? 'Show Fewer Technologies' : `View All ${filteredItems.length} Technologies`}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAllMobile ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
};

