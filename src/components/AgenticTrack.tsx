import React, { useState, useEffect } from 'react';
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
  Play,
  Pause,
  Layers,
  Database,
  Search,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AgentNode {
  id: string;
  number: string;
  name: string;
  type: 'Ingestion' | 'Router' | 'Tool' | 'Generation' | 'Guardrail';
  description: string;
  stateSchema: string;
  promptSnippet: string;
  fallbackStrategy: string;
  runtimeLog: string;
}

export const AgenticTrack: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeNodeId, setActiveNodeId] = useState<string>('node-router');
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number | null>(null);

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
      runtimeLog: '[T+00ms] Ingestion: image loaded (1024x768). Gemini Vision detected 3 ingredients (p>0.95). Bounding boxes confirmed.',
    },
    {
      id: 'node-router',
      number: '02',
      name: 'LangGraph Cyclical State Router',
      type: 'Router',
      description: 'Coordinates conditional state transitions, branch evaluation, and non-blocking asynchronous execution.',
      stateSchema: '{\n  "current_step": "evaluate_inventory",\n  "recursion_depth": 1,\n  "max_recursion": 3,\n  "abort_signal": false\n}',
      promptSnippet: 'StateGraph(AgentState).add_conditional_edges("evaluator", route_tools_or_generate)',
      fallbackStrategy: 'Deterministic AbortController terminates hung ASGI generators after 1200ms timeout.',
      runtimeLog: '[T+120ms] Router: StateGraph evaluated inventory. Branch chosen: parallel_tool_dispatch (Tavily + USDA).',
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
      runtimeLog: '[T+380ms] Tools: Tavily search (200 OK) + USDA FoodData verified 38g protein / 410 kcal. Injected into state.',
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
      runtimeLog: '[T+640ms] Synthesizer: Recipe constructed ("Mediterranean Spinach & Egg Skillet", 14 min cook time). 100% inventory match.',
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
      runtimeLog: '[T+790ms] Guardrail: Hallucination check PASSED. Allergen score 1.0. Zero hallucinated ingredients. Ready for user.',
    },
  ];

  // Auto-play / Watch System Run sequence
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isRunning) {
      if (currentStepIndex === null) {
        setCurrentStepIndex(0);
        setActiveNodeId(nodes[0].id);
      } else if (currentStepIndex < nodes.length - 1) {
        timer = setTimeout(() => {
          const nextIndex = currentStepIndex + 1;
          setCurrentStepIndex(nextIndex);
          setActiveNodeId(nodes[nextIndex].id);
        }, 1500);
      } else {
        // Finished
        timer = setTimeout(() => {
          setIsRunning(false);
          setCurrentStepIndex(null);
        }, 2000);
      }
    }
    return () => clearTimeout(timer);
  }, [isRunning, currentStepIndex]);

  const handleToggleRun = () => {
    if (isRunning) {
      setIsRunning(false);
      setCurrentStepIndex(null);
    } else {
      setIsRunning(true);
      setCurrentStepIndex(0);
      setActiveNodeId(nodes[0].id);
    }
  };

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[1];

  return (
    <section id="agentic" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            {t('agentic', 'tag', '04')}
          </span>
          <span className="text-zinc-500 font-mono text-sm">{t('agentic', 'code', '// FLAGSHIP LIVE AGENTIC SYSTEM')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-700/80 text-[10px] font-mono text-cyan-300 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              {t('agentic', 'flagshipBadge', 'FLAGSHIP SHOWCASE // CHEF AI PRO 2.0')}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight flex items-center gap-3">
              <span>{t('agentic', 'title', 'Live Stateful Agent Architecture')}</span>
              <Bot className="w-7 h-7 text-cyan-400 hidden sm:inline" />
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              {t('agentic', 'subtitle', 'Stateful agent loop coordinating multimodal vision OCR, LangGraph cyclic state routing, verified tool calls, and immediate abort signal controls.')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {/* Flagship CTA: Watch System Run */}
            <button
              onClick={handleToggleRun}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all shadow-md ${
                isRunning
                  ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-amber-500/20'
                  : 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300 shadow-emerald-500/20'
              }`}
            >
              {isRunning ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isRunning ? t('agentic', 'pauseRun', 'PAUSE EXECUTION') : t('agentic', 'watchRun', 'WATCH SYSTEM RUN')}</span>
            </button>

            {/* GitHub Repo Button with fixed URL (no trailing dash) */}
            <a
              href="https://github.com/mostafaashrafhfic/chef-ai-pro-langchain"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('agentic', 'repoBtn', 'Chef AI Repo')}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
            </a>
          </div>
        </div>

        {/* Conceptual Pipeline Strip — responsive wrapping without clipping */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 mb-8 shadow-inner">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <strong>Input:</strong> Fridge OCR Photo
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden md:inline shrink-0" />
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <strong>Planner:</strong> LangGraph Router
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden md:inline shrink-0" />
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <strong>Tools:</strong> Tavily + USDA APIs
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden md:inline shrink-0" />
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <strong>Memory:</strong> State Checkpointer
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden md:inline shrink-0" />
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-emerald-800/60 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <strong>Response:</strong> Verified Recipe
            </div>
          </div>
        </div>

        {/* Live Running Telemetry Banner (when simulation active) */}
        {isRunning && (
          <div className="mb-6 p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/50 flex items-center justify-between gap-3 text-xs font-mono animate-pulse">
            <div className="flex items-center gap-2 text-cyan-300">
              <Activity className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>
                RUNNING SIMULATION // ACTIVE NODE {nodes[currentStepIndex ?? 0].number}: {nodes[currentStepIndex ?? 0].name}
              </span>
            </div>
            <span className="text-[10px] text-zinc-400 hidden sm:inline">
              Step {(currentStepIndex ?? 0) + 1} of {nodes.length}
            </span>
          </div>
        )}

        {/* Interactive Visual Graph & Inspector (Mobile: DAG first, then Telemetry) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Interactive DAG Nodes (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-5 sm:p-7 border border-zinc-800/80 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-800/80 mb-5">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-zinc-300 font-semibold">
                    Interactive DAG Execution Graph (Tap Node to Inspect)
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                  <Activity className="w-3 h-3" /> 48/48 CI Tests Passed
                </span>
              </div>

              {/* Node Sequence with Connectors */}
              <div className="space-y-2.5">
                {nodes.map((node, idx) => {
                  const isSelected = activeNodeId === node.id;
                  const isSimActive = isRunning && currentStepIndex === idx;
                  return (
                    <div
                      key={node.id}
                      onClick={() => {
                        setActiveNodeId(node.id);
                        if (isRunning) setIsRunning(false);
                      }}
                      className={`cursor-pointer min-h-[48px] p-3.5 sm:p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                        isSimActive
                          ? 'bg-emerald-950/30 border-emerald-400 shadow-md ring-1 ring-emerald-400'
                          : isSelected
                          ? 'bg-cyan-950/30 border-cyan-500/60 shadow-md ring-1 ring-cyan-500/20'
                          : 'bg-zinc-900/40 border-zinc-800/90 hover:border-zinc-700 hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                            isSimActive
                              ? 'bg-emerald-400 text-zinc-950 border-emerald-300'
                              : isSelected
                              ? 'bg-cyan-400 text-zinc-950 border-cyan-300'
                              : 'bg-zinc-800/80 text-zinc-400 border-zinc-700/80'
                          }`}
                        >
                          {node.number}
                        </span>

                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4
                              className={`text-xs sm:text-sm font-semibold transition-colors ${
                                isSimActive
                                  ? 'text-emerald-300 font-bold'
                                  : isSelected
                                  ? 'text-cyan-300 font-bold'
                                  : 'text-zinc-200'
                              }`}
                            >
                              {node.name}
                            </h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/60">
                              {node.type}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed font-sans line-clamp-2 sm:line-clamp-none">
                            {node.description}
                          </p>
                        </div>
                      </div>

                      {/* Animated Pulse Beacon on Selected or Active */}
                      {(isSelected || isSimActive) && (
                        <span className="relative flex h-2 w-2 mt-2 shrink-0">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isSimActive ? 'bg-emerald-400' : 'bg-cyan-400'}`} />
                          <span className={`relative inline-flex rounded-full h-2 w-2 ${isSimActive ? 'bg-emerald-500' : 'bg-cyan-500'}`} />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cyclical Feedback Loop Indicator */}
            <div className="mt-5 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Cyclical Feedback Loop: Guardrail ➔ Synthesizer</span>
              </span>
              <span className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">Max Recursion: 3</span>
            </div>
          </div>

          {/* Node Inspector Drawer (5 cols) */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-5 sm:p-7 border border-zinc-800/80 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-5">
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

              <h3 className="text-base sm:text-lg font-bold text-zinc-100 mb-1.5">
                {activeNode.name}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4 font-sans">
                {activeNode.description}
              </p>

              {/* Runtime Execution Log Feed */}
              <div className="mb-4">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                  Live Runtime Telemetry:
                </span>
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-emerald-900/60 font-mono text-[11px] text-emerald-300">
                  {activeNode.runtimeLog}
                </div>
              </div>

              {/* State Schema JSON (Safe Wrapping) — hidden on mobile */}
              <div className="mb-4 hidden sm:block">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                  Active State Schema:
                </span>
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-cyan-300 overflow-x-auto leading-relaxed shadow-inner">
                  <pre className="whitespace-pre-wrap break-words">{activeNode.stateSchema}</pre>
                </div>
              </div>

              {/* Prompt Template / Node Logic — hidden on mobile */}
              <div className="mb-4 hidden sm:block">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                  Prompt Constraint / Node Logic:
                </span>
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-zinc-300 leading-relaxed shadow-inner whitespace-pre-wrap break-words">
                  {activeNode.promptSnippet}
                </div>
              </div>

              {/* Fallback Strategy */}
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block mb-1 font-semibold">
                  Circuit Breaker & Fallback:
                </span>
                <div className="p-3 rounded-xl bg-zinc-950/80 border border-amber-950/60 font-sans text-xs text-zinc-300 leading-relaxed">
                  {activeNode.fallbackStrategy}
                </div>
              </div>
            </div>

            {/* Test Harness Proof */}
            <div className="pt-4 border-t border-zinc-800/80 mt-5 flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-500">Test Harness:</span>
              <span className="text-emerald-400 font-bold bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-0.5 rounded">
                100% Async Coverage (48/48 Passing)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgenticTrack;
