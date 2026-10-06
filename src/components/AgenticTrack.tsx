import React, { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Github,
  ArrowUpRight,
  ShieldCheck,
  Terminal,
  Cpu,
  Zap,
  Activity,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Eye,
  Database,
  Search,
} from 'lucide-react';

interface AgentNode {
  id: string;
  number: string;
  name: string;
  type: 'Ingestion' | 'Router' | 'Tool' | 'Generation' | 'Guardrail';
  description: string;
  stateSchema: string;
  promptSnippet: string;
  fallbackStrategy: string;
}

export const AgenticTrack: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('node-router');

  const nodes: AgentNode[] = [
    {
      id: 'node-vision',
      number: '01',
      name: 'Multimodal Vision Ingestion',
      type: 'Ingestion',
      description: 'Gemini 1.5 Flash Vision extracts unstructured ingredients from raw pantry and refrigerator photos.',
      stateSchema: '{\n  "raw_image_url": "s3://...",\n  "detected_items": ["Eggs", "Spinach", "Garlic"],\n  "confidence_scores": [0.98, 0.95, 0.91]\n}',
      promptSnippet: 'SYSTEM: You are a precision culinary vision OCR agent. Output only verified ingredients detected with bounding box confidence > 0.85.',
      fallbackStrategy: 'Prompt user for manual text clarification if image brightness < 30% or zero ingredients detected.',
    },
    {
      id: 'node-router',
      number: '02',
      name: 'LangGraph Cyclical State Router',
      type: 'Router',
      description: 'Coordinates conditional state transitions, branch evaluation, and non-blocking asynchronous execution.',
      stateSchema: '{\n  "current_step": "evaluate_inventory",\n  "recursion_depth": 1,\n  "max_recursion": 5,\n  "abort_signal": false\n}',
      promptSnippet: 'StateGraph(AgentState).add_conditional_edges("evaluator", route_tools_or_generate)',
      fallbackStrategy: 'Deterministic AbortController terminates hung ASGI generators after 1200ms timeout.',
    },
    {
      id: 'node-tools',
      number: '03',
      name: 'Parallel Tool Calling (Tavily + USDA)',
      type: 'Tool',
      description: 'Fetches verified macronutrient nutritional profiles and checks real-time allergen contraindications.',
      stateSchema: '{\n  "tool_queries": ["USDA FoodData: Raw Spinach 100g", "Tavily: Quick frittata cook time"],\n  "verified_macros": { "protein_g": 38, "kcal": 410 }\n}',
      promptSnippet: 'tools = [TavilySearchResults(max_results=3), USDAFoodDataSearch()]',
      fallbackStrategy: 'Local cached nutrition database serves average macronutrient priors if external API returns 503.',
    },
    {
      id: 'node-synthesizer',
      number: '04',
      name: 'Structured Recipe Synthesizer',
      type: 'Generation',
      description: 'Constructs validated, step-by-step culinary instructions constrained strictly to detected inventory.',
      stateSchema: '{\n  "recipe_title": "Mediterranean Spinach & Egg Skillet",\n  "cook_time_minutes": 14,\n  "steps": ["Heat skillet...", "Saute garlic..."]\n}',
      promptSnippet: 'Ensure 100% of mentioned ingredients exist in detected_items. Zero extraneous pantry assumptions.',
      fallbackStrategy: 'Automatic schema re-prompting with Pydantic OutputFixingParser on JSON decoding failure.',
    },
    {
      id: 'node-guardrail',
      number: '05',
      name: 'Self-Correction Safety Guardrail',
      type: 'Guardrail',
      description: 'Audits output for allergen hallucinations; if an unverified ingredient is detected, loops back to synthesizer.',
      stateSchema: '{\n  "hallucination_detected": false,\n  "allergen_compliance": true,\n  "safety_score": 1.0\n}',
      promptSnippet: 'Evaluate generated recipe vs verified inventory. If delta > 0, return feedback: "Ingredient X not in pantry".',
      fallbackStrategy: 'Loops back to Node 04 with negative feedback constraint. Hard cap of 3 retry iterations.',
    },
  ];

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[1];

  return (
    <section id="agentic" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 06
          </span>
          <span className="text-zinc-500 font-mono text-sm">// SPECIALIZED TRACK: AGENTIC AI</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight flex items-center gap-3">
              <span>Agentic AI & Multi-Agent Orchestration</span>
              <Bot className="w-8 h-8 text-cyan-400" />
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              Moving beyond static prompt completions into autonomous, state-driven agent loops capable of planning, error self-correction, and tool invocation.
            </p>
          </div>

          <a
            href="https://github.com/mostafaashrafhfic/chef-ai-pro-langchain-"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-500/20"
          >
            <Github className="w-4 h-4" />
            <span>Chef AI Pro Repository</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Interactive Visual Graph & Inspector (IMP-06) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive DAG Nodes (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-zinc-800/80 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-800/80 mb-6">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-zinc-300 font-semibold">
                    Interactive DAG Pipeline (Click Node to Inspect)
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                  <Activity className="w-3 h-3" /> 48/48 CI Tests Passed
                </span>
              </div>

              {/* Node Sequence with Connectors */}
              <div className="space-y-3">
                {nodes.map((node, idx) => {
                  const isSelected = activeNodeId === node.id;
                  return (
                    <div
                      key={node.id}
                      onClick={() => setActiveNodeId(node.id)}
                      className={`cursor-pointer p-4 rounded-xl border transition-all flex items-start justify-between gap-4 ${
                        isSelected
                          ? 'bg-cyan-950/30 border-cyan-500/60 shadow-md shadow-cyan-950/30 ring-1 ring-cyan-500/20'
                          : 'bg-zinc-900/40 border-zinc-800/90 hover:border-zinc-700 hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-cyan-400 text-zinc-950 border-cyan-300'
                              : 'bg-zinc-800/80 text-zinc-400 border-zinc-700/80'
                          }`}
                        >
                          {node.number}
                        </span>

                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4
                              className={`text-sm font-semibold transition-colors ${
                                isSelected ? 'text-cyan-300 font-bold' : 'text-zinc-200'
                              }`}
                            >
                              {node.name}
                            </h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/60">
                              {node.type}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                            {node.description}
                          </p>
                        </div>
                      </div>

                      {/* Animated Pulse Beacon on Selected */}
                      {isSelected ? (
                        <span className="relative flex h-2 w-2 mt-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cyclical Feedback Loop Indicator */}
            <div className="mt-6 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Cyclical Feedback Loop: Guardrail ➔ Synthesizer</span>
              </span>
              <span className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">Max Recursion: 3</span>
            </div>
          </div>

          {/* Node Inspector Drawer (5 cols) */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 border border-zinc-800/80 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-6">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-zinc-300 font-semibold">
                    Node Telemetry & State Schema
                  </span>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2 py-0.5 rounded">
                  {activeNode.number} // {activeNode.type}
                </span>
              </div>

              <h3 className="text-lg font-bold text-zinc-100 mb-2">
                {activeNode.name}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-sans">
                {activeNode.description}
              </p>

              {/* State Schema JSON */}
              <div className="mb-5">
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                  Active State Schema:
                </span>
                <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-cyan-300 overflow-x-auto leading-relaxed shadow-inner">
                  <pre>{activeNode.stateSchema}</pre>
                </div>
              </div>

              {/* Prompt Template / Code Snippet */}
              <div className="mb-5">
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                  Prompt Constraint / Node Logic:
                </span>
                <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-300 leading-relaxed shadow-inner">
                  {activeNode.promptSnippet}
                </div>
              </div>

              {/* Fallback Strategy */}
              <div>
                <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider block mb-2 font-semibold">
                  Circuit Breaker & Fallback Strategy:
                </span>
                <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-amber-950/60 font-sans text-xs text-zinc-300 leading-relaxed">
                  {activeNode.fallbackStrategy}
                </div>
              </div>
            </div>

            {/* Test Harness Proof */}
            <div className="pt-6 border-t border-zinc-800/80 mt-6 flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-500">Test Harness:</span>
              <span className="text-emerald-400 font-bold bg-emerald-950/50 border border-emerald-800/60 px-2 py-0.5 rounded">
                100% Async Coverage (48/48 Passing)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
