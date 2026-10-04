import React from 'react';
import { Bot, CheckCircle2, Github, ArrowUpRight, ShieldCheck, Terminal, Cpu, Zap, Activity } from 'lucide-react';

export const AgenticTrack: React.FC = () => {
  const steps = [
    {
      title: "Stateful Graph Routing",
      desc: "LangGraph cycles through intention evaluation, macro validation, and ingredient constraints before firing LLM generation.",
      tag: "LangGraph / Python"
    },
    {
      title: "Multimodal Vision Ingestion",
      desc: "Instant image recognition scanning raw fridge photos and pantry items with zero manual data entry.",
      tag: "Gemini Vision"
    },
    {
      title: "Web Grounding & Tool Use",
      desc: "Tavily Search API executes autonomous web queries to fetch verified culinary standards and allergen cross-checks.",
      tag: "Tool Calling"
    },
    {
      title: "Deterministic Abort Control",
      desc: "Instant generation termination via AbortController and server ASGI disconnection with zero thread starvation.",
      tag: "FastAPI / ASGI"
    }
  ];

  return (
    <section id="agentic-track" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-purple-400 bg-purple-950/60 border border-purple-800/60 px-2.5 py-1 rounded">
            SECTION 05
          </span>
          <span className="text-zinc-500 font-mono text-sm">// SPECIALIZED TRACK</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight flex items-center gap-3">
              <span>Agentic AI & Multi-Agent Orchestration</span>
              <Bot className="w-8 h-8 text-purple-400" />
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Moving beyond static prompt completions into autonomous, state-driven agent loops capable of planning, error self-correction, and tool invocation.
            </p>
          </div>

          <a
            href="https://github.com/mostafaashrafhfic/chef-ai-pro-langchain-"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-zinc-950 bg-purple-400 hover:bg-purple-300 transition-colors shadow-lg shadow-purple-500/20"
          >
            <Github className="w-4 h-4" />
            <span>Chef AI Pro Repository</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Feature Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Architecture Visualizer (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-zinc-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-6">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-mono text-zinc-300 font-semibold">Agent Workflow Lifecycle</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex items-center gap-1">
                  <Activity className="w-3 h-3" /> 48/48 CI Tests Passed
                </span>
              </div>

              <div className="space-y-4">
                {steps.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-700 transition-colors flex items-start gap-4"
                  >
                    <div className="w-6 h-6 rounded-md bg-purple-950/60 border border-purple-800/60 flex items-center justify-center text-xs font-mono font-bold text-purple-300 shrink-0 mt-0.5">
                      0{idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-semibold text-zinc-100">{s.title}</h4>
                        <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded">
                          {s.tag}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Enterprise Security: JWT Token Rotation + Fernet Encryption
              </span>
              <span className="text-cyan-400">Production-Ready Microservice</span>
            </div>
          </div>

          {/* Key Differentiators (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex-1 flex flex-col justify-between">
              <div>
                <div className="p-2.5 rounded-lg bg-zinc-800/80 w-fit text-cyan-400 mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-100 mb-2">Immediate Abort Control</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                  Solved LLM stream lockups by coupling browser <code className="text-cyan-300 font-mono text-xs">AbortController</code> with ASGI cancellation events. Users can halt token emission in under 50ms without corrupting server session states.
                </p>
              </div>
              <span className="text-[11px] font-mono text-cyan-400/80">Latency-Optimized Stream</span>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex-1 flex flex-col justify-between">
              <div>
                <div className="p-2.5 rounded-lg bg-zinc-800/80 w-fit text-emerald-400 mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-100 mb-2">Developer Console & Telemetry</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                  Engineered a standalone developer control plane (<code className="text-emerald-300 font-mono text-xs">/developer</code>) providing real-time token tracking, memory cache inspections, and access tier orchestration.
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-400/80">Observability First</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
