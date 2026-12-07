// Interactive Architecture Trace Simulator dynamically driven by ProjectData pipelineSteps & real flagship payloads.

import React, { useState, useEffect, useRef } from 'react';
import { X, Play, RotateCcw, Terminal, CheckCircle2, Sparkles, Info } from 'lucide-react';
import { ProjectData } from '../types/project';
import { useLanguage } from '../context/LanguageContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface InteractiveSimulatorProps {
  project: ProjectData | null;
  isOpen: boolean;
  onClose: () => void;
}

interface SimulationLog {
  timestamp: string;
  level: 'INFO' | 'RETRIEVAL' | 'GATEWAY' | 'STATE' | 'BENCHMARK' | 'SUCCESS';
  message: string;
  detail?: string;
}

export const InteractiveSimulator: React.FC<InteractiveSimulatorProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<SimulationLog[]>([]);
  const [queryInput, setQueryInput] = useState('');
  const timerHandlesRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const presetSamples: Record<string, string[]> = {
    oncorag: [
      'Stage III Colorectal Cancer with KRAS G12D mutation: NCCN 1st-line protocol check',
      'HER2-positive Stage IIA Breast Cancer: Neoadjuvant therapy guideline citation',
    ],
    'aistudio-gateway': [
      'POST /v1/chat/completions { "model": "gemini-3.8-flash", "tools": ["mcp_deep_research"] }',
      'MCP tool_call: batch_parallel_generate(accounts=4, fallback_quota_rotate=true)',
    ],
    'urbanmind-ai': [
      'H3 Hex [883f1a4b29fffff] Cairo East: Thermal + Flood Risk Counterfactual (+18% Tree Canopy)',
      'Query GeoTIFF + Parquet Twin: District priority rank for transit cooling corridors',
    ],
    'desktop-pilot': [
      'mcp://desktop-pilot/perceive_screen { "lang": "ar+en", "uia_tree": true, "consent_hud": "strict" }',
      'TLS 1.3 Remote Action: focus_window("Ledger v6") -> click_control(automation_id="btnExport")',
    ],
    'chef-ai-pro': [
      '[VISION UPLOAD]: fridge_shelf_01.jpg (Eggs, Greek Yogurt, Spinach, Garlic, Tomatoes)',
      '[PANTRY SCAN]: Salmon fillet, Lemon, Olive oil, Asparagus (< 450 kcal target)',
    ],
    'sentiment-onnx': [
      'Review #18492: "Fabric quality held up after ten washes, though waist sizing runs 2 inches small."',
      'Review #09214: "Seam stitching came apart on day two, returning immediately."',
    ],
  };

  const clearTimers = () => {
    timerHandlesRef.current.forEach((t) => clearTimeout(t));
    timerHandlesRef.current = [];
  };

  const getSimulatedSteps = (proj: ProjectData, query: string): SimulationLog[] => {
    if (proj.caseStudy?.pipelineSteps && proj.caseStudy.pipelineSteps.length > 0) {
      const steps: SimulationLog[] = [
        {
          timestamp: '0.00s',
          level: 'INFO',
          message: `Request accepted by ${proj.slug} runtime`,
          detail: `Payload: "${query}"`,
        },
      ];
      proj.caseStudy.pipelineSteps.forEach((pStep, idx) => {
        const ts = ((idx + 1) * 0.08).toFixed(2);
        steps.push({
          timestamp: `${ts}s`,
          level: idx === 0 ? 'GATEWAY' : idx === 1 ? 'RETRIEVAL' : 'STATE',
          message: `Stage 0${pStep.step}: ${pStep.title}`,
          detail: pStep.description,
        });
      });
      steps.push({
        timestamp: `${((proj.caseStudy.pipelineSteps.length + 1) * 0.08).toFixed(2)}s`,
        level: 'SUCCESS',
        message: 'Verified output contract emitted (0 errors)',
        detail: proj.metrics?.[0]
          ? `${proj.metrics[0].label}: ${proj.metrics[0].value} (${proj.metrics[0].context})`
          : 'All schema & safety checks passed.',
      });
      return steps;
    }

    return [
      {
        timestamp: '0.00s',
        level: 'INFO',
        message: `Endpoint invoked for ${proj.title}`,
        detail: `Input: "${query}"`,
      },
      {
        timestamp: '0.07s',
        level: 'STATE',
        message: 'Typed input contract & boundary validation passed',
        detail: `Stack: ${proj.techStack.map((t) => t.name).slice(0, 3).join(' + ')}`,
      },
      {
        timestamp: '0.19s',
        level: 'RETRIEVAL',
        message: 'Core pipeline & deterministic fallback guardrails executed',
        detail: 'Zero schema drift detected',
      },
      {
        timestamp: '0.26s',
        level: 'SUCCESS',
        message: 'Structured response emitted',
        detail: `Verified metric: ${proj.metrics?.[0]?.value || '100% Pass'}`,
      },
    ];
  };

  const dialogRef = useRef<HTMLDivElement>(null);

  const handleCloseSimulator = () => {
    clearTimers();
    setIsRunning(false);
    onClose();
  };

  useModalFocusTrap(isOpen && Boolean(project), dialogRef, handleCloseSimulator);

  useEffect(() => {
    if (project) {
      const samples = presetSamples[project.slug] || presetSamples[project.id];
      setQueryInput(samples?.[0] || `${project.slug}://verify_pipeline --strict`);
      setLogs([]);
      setIsRunning(false);
      clearTimers();
    }
    return () => clearTimers();
  }, [project?.slug]);

  const runSimulation = () => {
    if (!project) return;
    clearTimers();
    setIsRunning(true);
    setLogs([]);

    const steps = getSimulatedSteps(project, queryInput);
    steps.forEach((step, idx) => {
      const handle = setTimeout(() => {
        setLogs((prev) => [...prev, step]);
        if (idx === steps.length - 1) {
          setIsRunning(false);
        }
      }, (idx + 1) * 420);
      timerHandlesRef.current.push(handle);
    });
  };

  const resetSimulation = () => {
    clearTimers();
    setIsRunning(false);
    setLogs([]);
  };

  if (!isOpen || !project) return null;

  const samples = presetSamples[project.slug] || presetSamples[project.id] || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="simulator-dialog-title"
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
        onClick={handleCloseSimulator}
      />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] max-h-[88dvh] flex flex-col my-4 text-start overscroll-contain"
      >
        <div className="px-4 sm:px-6 py-3.5 bg-zinc-900/95 border-b border-zinc-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <h2
              id="simulator-dialog-title"
              dir="ltr"
              className="ltr-isolate text-xs font-mono text-zinc-200 font-semibold truncate"
            >
              trace://{project.slug}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
              {isAr ? 'محاكاة مسار التنفيذ' : 'Architecture Trace'}
            </span>
            <button
              type="button"
              onClick={handleCloseSimulator}
              aria-label={isAr ? 'إغلاق المحاكي' : 'Close Simulator'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-2 bg-cyan-950/30 border-b border-cyan-900/40 text-[11px] font-sans text-cyan-300/90 flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>
            {isAr
              ? 'محاكاة معمارية توضيحية داخل المتصفح تستعرض مراحل التنفيذ الفعلية للنظام بأمان.'
              : 'In-browser architectural trace illustrating the verified execution stages of this system.'}
          </span>
        </div>

        <div className="p-4 sm:p-6 bg-zinc-900/40 border-b border-zinc-800 space-y-3">
          <label
            htmlFor="sim-query-input"
            className="text-xs font-mono text-zinc-300 flex items-center gap-2 font-semibold"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>{isAr ? 'حمولة الإدخال التجريبية:' : 'INPUT PAYLOAD:'}</span>
          </label>

          {samples.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono text-zinc-400">
                {isAr ? 'سيناريوهات:' : 'Presets:'}
              </span>
              {samples.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={isRunning}
                  onClick={() => setQueryInput(s)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[10px] font-mono border transition-colors ${
                    queryInput === s
                      ? 'bg-cyan-950/70 border-cyan-500/50 text-cyan-300'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isAr ? `سيناريو 0${idx + 1}` : `Scenario 0${idx + 1}`}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="sim-query-input"
              dir="ltr"
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              disabled={isRunning}
              className="flex-1 bg-zinc-900 border border-zinc-700/80 rounded-xl px-4 py-2.5 text-base sm:text-xs text-zinc-100 font-mono focus:outline-none focus:border-cyan-500 transition-colors text-left"
              placeholder="Enter test query or payload..."
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={runSimulation}
                disabled={isRunning}
                className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 transition-colors"
              >
                {isRunning ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>{isAr ? 'جاري التنفيذ...' : 'Running...'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تشغيل المسار' : 'Run Trace'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetSimulation}
                disabled={isRunning}
                aria-label={isAr ? 'مسح السجل' : 'Reset Console'}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 disabled:opacity-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          dir="ltr"
          className="p-4 sm:p-6 bg-zinc-950 min-h-[260px] max-h-[380px] overflow-y-auto font-mono text-xs space-y-2.5 text-left"
        >
          {logs.length === 0 ? (
            <div className="h-40 flex flex-col items-center justify-center text-zinc-500 text-center">
              <Terminal className="w-7 h-7 text-zinc-600 mb-2" />
              <p className="text-zinc-300 font-semibold mb-1">
                {isAr ? 'طرفية تتبع المسار جاهزة' : 'Pipeline Trace Terminal Ready'}
              </p>
              <p className="text-zinc-500 max-w-sm text-[11px] font-sans">
                {isAr
                  ? 'اضغط على تشغيل المسار بالأعلى لمشاهدة تسلسل التنفيذ خطوة بخطوة.'
                  : `Click "Run Trace" above to inspect the execution stages of ${project.title}.`}
              </p>
            </div>
          ) : (
            logs.map((log, index) => {
              const badgeColors: Record<string, string> = {
                INFO: 'text-zinc-300 bg-zinc-800/80 border-zinc-700',
                RETRIEVAL: 'text-cyan-300 bg-cyan-950/60 border-cyan-800',
                GATEWAY: 'text-cyan-400 bg-cyan-950/70 border-cyan-700',
                STATE: 'text-amber-300 bg-amber-950/60 border-amber-800',
                BENCHMARK: 'text-emerald-300 bg-emerald-950/50 border-emerald-800',
                SUCCESS: 'text-emerald-400 bg-emerald-950/70 border-emerald-700 font-bold',
              };

              return (
                <div
                  key={index}
                  className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col gap-1 animate-fadeIn"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-zinc-500">[{log.timestamp}]</span>
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] uppercase font-mono ${
                          badgeColors[log.level] || 'text-zinc-400'
                        }`}
                      >
                        {log.level}
                      </span>
                      <span className="text-zinc-100 font-semibold">{log.message}</span>
                    </div>
                    {log.level === 'SUCCESS' && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    )}
                  </div>
                  {log.detail && (
                    <div className="text-[11px] text-zinc-400 ps-3 mt-0.5 leading-relaxed">
                      → {log.detail}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
