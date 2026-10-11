import React, { useState, useEffect, useRef } from 'react';
import { X, Play, RotateCcw, Terminal, CheckCircle2, Sparkles } from 'lucide-react';
import { ProjectData } from '../types/project';

interface InteractiveSimulatorProps {
  project: ProjectData | null;
  isOpen: boolean;
  onClose: () => void;
}

interface SimulationLog {
  timestamp: string;
  level: 'INFO' | 'RETRIEVAL' | 'VISION' | 'STATE' | 'BENCHMARK' | 'SUCCESS';
  message: string;
  detail?: string;
}

export const InteractiveSimulator: React.FC<InteractiveSimulatorProps> = ({ project, isOpen, onClose }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<SimulationLog[]>([]);
  const [queryInput, setQueryInput] = useState('');
  const timerHandlesRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const defaultQueries: Record<string, string> = {
    oncorag: 'Stage III Colorectal Cancer with KRAS G12D mutation: NCCN 1st line recommendations',
    'chef-ai-pro': '[IMAGE UPLOAD]: fridge_shelf_01.jpg (Eggs, Greek Yogurt, Spinach, Garlic, Tomatoes)',
    'womens-clothing-sentiment': 'Review #18492: "Fabric quality was unexpectedly durable, but waist sizing runs 2 inches smaller than stated."',
  };

  const clearTimers = () => {
    timerHandlesRef.current.forEach((t) => clearTimeout(t));
    timerHandlesRef.current = [];
  };

  const getSimulatedSteps = (id: string, query: string): SimulationLog[] => {
    if (id === 'oncorag') {
      return [
        { timestamp: '0.00s', level: 'INFO', message: 'Incoming clinical query received via FastAPI ASGI endpoint', detail: `Query: "${query}"` },
        { timestamp: '0.04s', level: 'RETRIEVAL', message: 'Query clinical NER: extracted entities [Stage III Colorectal, KRAS G12D]', detail: 'Deterministic Medical Terminology Normalizer' },
        { timestamp: '0.12s', level: 'RETRIEVAL', message: 'ChromaDB Hybrid Search: BM25 sparse + BioLinkBERT dense vector index', detail: 'Reciprocal Rank Fusion (RRF k=60) across NCCN Guideline collections' },
        { timestamp: '0.21s', level: 'RETRIEVAL', message: 'Retrieved 8 guideline chunks with Cosine Similarity > 0.892', detail: 'Chunk [COLON-2024-V2.1, p.44-48: Systemic Adjuvant Therapy]' },
        { timestamp: '0.28s', level: 'STATE', message: 'Evaluating AJCC 4-Factor risk scoring & biomarker contraindications', detail: 'KRAS mutant detected: Anti-EGFR (Cetuximab/Panitumumab) strictly contraindicated' },
        { timestamp: '0.39s', level: 'SUCCESS', message: 'Clinical Decision Synthesized with 100% Citation Grounding', detail: 'Recommended Regimen: mFOLFOX6 or CAPOX (Oxaliplatin + Fluoropyrimidine). Citations: NCCN Colon Cancer V2.2024.' },
      ];
    } else if (id === 'chef-ai-pro') {
      return [
        { timestamp: '0.00s', level: 'INFO', message: 'Multimodal payload uploaded: 1920x1080 JPEG fridge scan', detail: 'Size: 1.4MB | User constraints: High Protein, Mediterranean' },
        { timestamp: '0.08s', level: 'VISION', message: 'Gemini 1.5 Flash Vision OCR detected 5 pantry ingredients', detail: 'Detected: Eggs (Confidence: 98%), Spinach (95%), Greek Yogurt (94%), Garlic (91%), Tomatoes (96%)' },
        { timestamp: '0.15s', level: 'STATE', message: 'LangGraph State Router initialized: Node [InventoryValidator]', detail: 'State: { ingredients_count: 5, macro_target: "high-protein" }' },
        { timestamp: '0.24s', level: 'RETRIEVAL', message: 'Parallel Tool Call: Tavily Search + USDA FoodData API', detail: 'Fetched verified micronutrient profile & allergen safety checklist' },
        { timestamp: '0.36s', level: 'STATE', message: 'LangGraph Evaluator: Guardrails verification passed (0 Hallucinations)', detail: 'All recipe ingredients strictly sourced from verified detected inventory' },
        { timestamp: '0.45s', level: 'SUCCESS', message: 'Structured Recipe Schema emitted: Mediterranean Spinach & Egg Skillet', detail: 'Est. 38g Protein, 410 kcal, 14 min cook time. Zero missing ingredients.' },
      ];
    } else {
      return [
        { timestamp: '0.00s', level: 'INFO', message: 'FastAPI Batch Endpoint called with review text', detail: `Payload length: ${query.length} chars` },
        { timestamp: '0.01s', level: 'BENCHMARK', message: 'Tokenizing via HuggingFace FastTokenizer (DeBERTa-v3)', detail: 'Sequence length: 28 tokens | Input IDs tensor cached' },
        { timestamp: '0.03s', level: 'BENCHMARK', message: 'ONNX Runtime execution on CPU/GPU engine', detail: 'Latency: 3.84ms (vs. 1820ms OpenAI GPT-4o API call)' },
        { timestamp: '0.05s', level: 'STATE', message: 'Multi-aspect sentiment classification resolved', detail: 'Aspect [Quality]: POSITIVE (0.96) | Aspect [Sizing]: NEGATIVE (0.91)' },
        { timestamp: '0.06s', level: 'SUCCESS', message: 'Classification: Mixed / Recommended (Star Rating: 4/5)', detail: 'Confidence: 94.2% | Saved $0.008 API token cost per review' },
      ];
    }
  };

  useEffect(() => {
    if (project) {
      setQueryInput(defaultQueries[project.id] || 'Test input query');
      setLogs([]);
      setIsRunning(false);
      clearTimers();
    }
    return () => clearTimers();
  }, [project]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearTimers();
        setIsRunning(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const runSimulation = () => {
    if (!project) return;
    clearTimers();
    setIsRunning(true);
    setLogs([]);

    const steps = getSimulatedSteps(project.id, queryInput);
    steps.forEach((step, idx) => {
      const handle = setTimeout(() => {
        setLogs((prev) => [...prev, step]);
        if (idx === steps.length - 1) {
          setIsRunning(false);
        }
      }, (idx + 1) * 600);
      timerHandlesRef.current.push(handle);
    });
  };

  const resetSimulation = () => {
    clearTimers();
    setIsRunning(false);
    setLogs([]);
  };

  if (!isOpen || !project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="simulator-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
        onClick={() => {
          clearTimers();
          setIsRunning(false);
          onClose();
        }}
      />

      <div className="relative z-10 w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-6">
        {/* Terminal Header — Responsive to prevent clipping close button */}
        <div className="px-4 sm:px-6 py-3.5 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <h2 id="simulator-dialog-title" className="text-xs font-mono text-zinc-300 font-semibold truncate">
              simulator://{project.id}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
              ● Sandbox Simulator
            </span>
            <button
              type="button"
              onClick={() => {
                clearTimers();
                setIsRunning(false);
                onClose();
              }}
              aria-label="Close Simulator"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Educational Sandbox Notice */}
        <div className="px-4 py-2 bg-cyan-950/30 border-b border-cyan-900/40 text-[11px] font-mono text-cyan-300/90 flex items-center gap-2">
          <span className="shrink-0">ℹ️</span>
          <span>Educational Simulation: Illustrates asynchronous execution pipeline. Does not query real hospital databases.</span>
        </div>

        {/* Input Bar */}
        <div className="p-4 sm:p-6 bg-zinc-900/40 border-b border-zinc-800">
          <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>Simulate System Input Payload</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              disabled={isRunning}
              className="flex-1 bg-zinc-900 border border-zinc-700/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-zinc-100 font-mono focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="Enter test query or payload..."
            />
            <div className="flex items-center gap-2">
              <button
                onClick={runSimulation}
                disabled={isRunning}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 transition-all shadow-md shadow-cyan-500/20"
              >
                {isRunning ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>Executing Pipeline...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Run Pipeline</span>
                  </>
                )}
              </button>
              <button
                onClick={resetSimulation}
                disabled={isRunning}
                className="p-2.5 rounded-xl text-zinc-400 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 disabled:opacity-50 transition-colors"
                title="Reset Console"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Console Output Screen */}
        <div className="p-4 sm:p-6 bg-zinc-950 min-h-[300px] max-h-[420px] overflow-y-auto font-mono text-xs space-y-3">
          {logs.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-zinc-500 text-center">
              <Terminal className="w-8 h-8 text-zinc-600 mb-2" />
              <p className="text-zinc-400 font-semibold mb-1">Interactive Telemetry Terminal Ready</p>
              <p className="text-zinc-600 max-w-sm text-[11px]">
                Click "Run Pipeline" above to execute a real-time step-by-step trace of {project.title}'s internal architecture.
              </p>
            </div>
          ) : (
            logs.map((log, index) => {
              const badgeColors: Record<string, string> = {
                INFO: 'text-zinc-400 bg-zinc-800/80 border-zinc-700',
                RETRIEVAL: 'text-cyan-400 bg-cyan-950/60 border-cyan-800',
                VISION: 'text-purple-400 bg-purple-950/60 border-purple-800',
                STATE: 'text-amber-400 bg-amber-950/60 border-amber-800',
                BENCHMARK: 'text-blue-400 bg-blue-950/60 border-blue-800',
                SUCCESS: 'text-emerald-400 bg-emerald-950/60 border-emerald-800 font-bold',
              };

              return (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/80 flex flex-col gap-1 animate-fadeIn"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-500">[{log.timestamp}]</span>
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] uppercase font-mono ${badgeColors[log.level] || 'text-zinc-400'}`}
                      >
                        {log.level}
                      </span>
                      <span className="text-zinc-200 font-semibold">{log.message}</span>
                    </div>
                    {log.level === 'SUCCESS' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </div>
                  {log.detail && (
                    <div className="text-[11px] text-zinc-400 pl-4 border-l border-zinc-800 mt-1 leading-relaxed">
                      ↳ {log.detail}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Metrics */}
        <div className="px-6 py-3 bg-zinc-900/80 border-t border-zinc-800 text-[11px] font-mono text-zinc-400 flex flex-wrap items-center justify-between gap-2">
          <span>
            STATUS:{' '}
            <strong className={isRunning ? 'text-amber-400' : logs.length > 0 ? 'text-emerald-400' : 'text-zinc-500'}>
              {isRunning ? 'EXECUTION IN PROGRESS...' : logs.length > 0 ? 'PIPELINE RESOLVED (0 ERRORS)' : 'STANDBY'}
            </strong>
          </span>
          <span>SYSTEM ARCHITECTURE: ZERO-LATENCY SANDBOX</span>
        </div>
      </div>
    </div>
  );
};
