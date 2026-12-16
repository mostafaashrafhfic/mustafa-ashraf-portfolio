// Interactive 5-node LangGraph cyclical state machine & MCP agent telemetry inspector.

import React, { useState, useEffect } from 'react';
import {
  Github,
  ArrowUpRight,
  Terminal,
  Cpu,
  Activity,
  RotateCcw,
  Play,
  Pause,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AgentNode {
  id: string;
  number: string;
  name: string;
  type: string;
  description: string;
  stateSchema: string;
  fallbackStrategy: string;
  runtimeLog: string;
}

interface AgenticTrackProps {
  embedded?: boolean;
}

export const AgenticTrack: React.FC<AgenticTrackProps> = ({ embedded = false }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [activeNodeId, setActiveNodeId] = useState<string>('node-router');
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number | null>(null);

  const nodes: AgentNode[] = [
    {
      id: 'node-vision',
      number: '01',
      name: isAr ? 'الاستيعاب البصري وإدراك الشاشة (Vision & OCR)' : 'Multimodal Vision & OCR Perception',
      type: isAr ? 'استيعاب' : 'Perception',
      description: isAr
        ? 'استخراج المكونات والعناصر البصرية بدقة عالية عبر Gemini Flash Vision وOCR ثنائي اللغة في أقل من 250ms.'
        : 'Extracts verified entities and UI/image objects via Gemini Flash Vision and sub-250ms bilingual OCR.',
      stateSchema:
        '{\n  "source": "multimodal_frame",\n  "detected_items": ["Eggs", "Spinach", "Garlic"],\n  "confidence_min": 0.94\n}',
      fallbackStrategy: isAr
        ? 'طلب تأكيد نصي من المستخدم إذا انخفضت ثقة الرصد البصري عن الحد المعتمد 0.85.'
        : 'Prompts user for text confirmation if optical confidence drops below the 0.85 threshold.',
      runtimeLog:
        '[T+00ms] Perception: frame parsed (1024x768). Detected 3 verified items (p >= 0.94).',
    },
    {
      id: 'node-router',
      number: '02',
      name: isAr ? 'موجه الحالات الدوري وبوابة الحصص' : 'LangGraph State Router & Gateway',
      type: isAr ? 'توجيه' : 'Router',
      description: isAr
        ? 'تنسيق انتقالات الحالة الشرطية وتوزيع الطلبات عبر البوابة متعددة العمليات مع سقف تكرار صارم.'
        : 'Coordinates conditional state edges and quota-aware model routing with hard recursion bounds.',
      stateSchema:
        '{\n  "step": "route_tools",\n  "recursion_depth": 1,\n  "max_recursion": 3,\n  "abort_signal": false\n}',
      fallbackStrategy: isAr
        ? 'قاطع AbortController ينهي المولدات المعلقة فوراً بعد مهلة 1200ms ويبدل الحساب تلقائياً.'
        : 'Deterministic AbortController cancels hung streams at 1200ms and fails over cleanly.',
      runtimeLog:
        '[T+110ms] Router: StateGraph branch selected -> parallel_mcp_tool_dispatch.',
    },
    {
      id: 'node-tools',
      number: '03',
      name: isAr ? 'استدعاء أدوات MCP المتوازي' : 'Parallel MCP & External Tool Dispatch',
      type: isAr ? 'أدوات' : 'MCP Tools',
      description: isAr
        ? 'تنفيذ متوازٍ لأدوات البحث والتحقق من البيانات الخارجية (Tavily + USDA + Windows UIA) بعقود مهيكلة.'
        : 'Concurrent execution of typed MCP tools and external APIs (Tavily, USDA FoodData, OS UIA).',
      stateSchema:
        '{\n  "active_tools": ["tavily_search", "usda_macros"],\n  "verified_macros": { "protein_g": 38, "kcal": 410 }\n}',
      fallbackStrategy: isAr
        ? 'الرجوع الفوري للذاكرة المخبأة محلياً في حال عدم استجابة الـ API الخارجي.'
        : 'Local SQLite/in-memory cache serves verified priors if an upstream API returns 503.',
      runtimeLog:
        '[T+340ms] Tools: parallel tool calls resolved (200 OK). Verified payload merged into state.',
    },
    {
      id: 'node-synthesizer',
      number: '04',
      name: isAr ? 'التركيب المهيكل بعقود Pydantic' : 'Typed Schema Synthesizer',
      type: isAr ? 'توليد' : 'Synthesis',
      description: isAr
        ? 'بناء المخرجات النهائية مقيدة حصرياً بالبيانات المكتشفة فعلياً دون أي افتراضات خارجية.'
        : 'Constructs step-by-step output strictly constrained to verified state inventory.',
      stateSchema:
        '{\n  "output_schema": "VerifiedActionPlan",\n  "inventory_coverage": 1.0,\n  "extraneous_assumptions": 0\n}',
      fallbackStrategy: isAr
        ? 'إعادة ضبط المخرجات آلياً عبر Pydantic v2 Validator عند أي انحراف في بنية JSON.'
        : 'Automatic Pydantic v2 validation retry on any JSON contract violation.',
      runtimeLog:
        '[T+590ms] Synthesizer: typed response compiled. 100% inventory match confirmed.',
    },
    {
      id: 'node-guardrail',
      number: '05',
      name: isAr ? 'حاجز الأمان وحلقة التصحيح الذاتي' : 'Self-Correction Safety Guardrail',
      type: isAr ? 'حماية' : 'Guardrail',
      description: isAr
        ? 'تدقيق المخرجات ضد الهلوسة وتعارضات الأمان؛ وإذا رُصد خطأ يعيد التوجيه للمركّب بقيد تصحيحي.'
        : 'Audits final state for hallucinations or policy violations; loops back to Node 04 if delta > 0.',
      stateSchema:
        '{\n  "hallucination_detected": false,\n  "policy_compliant": true,\n  "ci_suite": "48/48 PASS"\n}',
      fallbackStrategy: isAr
        ? 'يعود للعقدة 04 بقيد سلبي صريح وبحد أقصى 3 محاولات قبل الإيقاف الآمن.'
        : 'Cycles back to Node 04 with explicit negative constraint; hard-capped at 3 retries.',
      runtimeLog:
        '[T+740ms] Guardrail: 0 hallucinations. Safety score 1.0. Emitting verified response.',
    },
  ];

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
        }, 1250);
      } else {
        timer = setTimeout(() => {
          setIsRunning(false);
          setCurrentStepIndex(null);
        }, 1500);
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

  const content = (
    <div className="p-5 sm:p-6 rounded-2xl bg-zinc-900/55 border border-zinc-800 text-start">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800 mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-zinc-100 flex flex-wrap items-center gap-2">
            <span>
              {isAr
                ? 'مخطط تنفيذ الوكلاء الدوري (LangGraph + FastMCP)'
                : 'Stateful LangGraph & FastMCP Execution DAG'}
            </span>
            <span
              dir="ltr"
              className="ltr-isolate text-[11px] font-mono font-normal text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded inline-flex items-center gap-1"
            >
              <Activity className="w-3 h-3 shrink-0" /> 48/48 CI Tests
            </span>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleToggleRun}
            className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-colors ${
              isRunning
                ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300'
                : 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300'
            }`}
          >
            {isRunning ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>
              {isRunning
                ? isAr
                  ? 'إيقاف مؤقت'
                  : 'Pause Trace'
                : isAr
                ? 'تشغيل دورة الوكيل'
                : 'Simulate Agent Run'}
            </span>
          </button>

          <a
            href="https://github.com/mostafaashrafhfic/chef-ai-pro-langchain-"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono text-zinc-200 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span dir="ltr" className="ltr-isolate">
              LangGraph Repo
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 rtl:-scale-x-100 shrink-0" />
          </a>
        </div>
      </div>

      {/* Two-Column DAG + Node State Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="space-y-2" role="tablist">
            {nodes.map((node, idx) => {
              const isSelected = activeNodeId === node.id;
              const isSimActive = isRunning && currentStepIndex === idx;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  key={node.id}
                  onClick={() => {
                    setActiveNodeId(node.id);
                    if (isRunning) setIsRunning(false);
                  }}
                  className={`w-full text-start cursor-pointer min-h-[54px] p-3.5 rounded-xl border transition-colors duration-75 active:scale-[0.99] flex items-start justify-between gap-3 ${
                    isSimActive
                      ? 'bg-emerald-950/35 border-emerald-400'
                      : isSelected
                      ? 'bg-cyan-950/35 border-cyan-400/70'
                      : 'bg-zinc-950/75 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      dir="ltr"
                      className={`ltr-isolate w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                        isSimActive
                          ? 'bg-emerald-400 text-zinc-950 border-emerald-300'
                          : isSelected
                          ? 'bg-cyan-400 text-zinc-950 border-cyan-300'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                      }`}
                    >
                      {node.number}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <h4
                          className={`text-xs sm:text-sm font-semibold ${
                            isSimActive
                              ? 'text-emerald-300 font-bold'
                              : isSelected
                              ? 'text-cyan-300 font-bold'
                              : 'text-zinc-100'
                          }`}
                        >
                          {node.name}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                          {node.type}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                        {node.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
            <span className="flex items-center gap-1.5 text-cyan-300">
              <RotateCcw className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>
                {isAr
                  ? 'حلقة تصحيح ذاتي: العقدة 05 ← العقدة 04'
                  : 'Cyclical Self-Correction: Node 05 → Node 04'}
              </span>
            </span>
            <span
              dir="ltr"
              className="ltr-isolate text-[11px] text-zinc-300 bg-zinc-950 px-2.5 py-0.5 rounded border border-zinc-800"
            >
              max_recursion = 3
            </span>
          </div>
        </div>

        {/* Right Telemetry Drawer */}
        <div
          role="tabpanel"
          className="lg:col-span-5 rounded-xl p-4 sm:p-5 bg-zinc-950/90 border border-zinc-800 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs font-mono text-zinc-200 font-semibold">
                  {isAr ? 'حالة العقدة وسجل التشغيل' : 'Node State & Circuit Breaker'}
                </span>
              </div>
              <span
                dir="ltr"
                className="ltr-isolate text-xs font-mono text-cyan-400 bg-cyan-950/70 border border-cyan-800/60 px-2 py-0.5 rounded"
              >
                NODE {activeNode.number}
              </span>
            </div>

            <div className="mb-3.5">
              <span className="text-[10px] font-mono text-zinc-400 block mb-1">
                {isAr ? 'سجل القياس الحي:' : 'RUNTIME LOG:'}
              </span>
              <div
                dir="ltr"
                className="ltr-isolate p-2.5 rounded-lg bg-zinc-900/90 border border-emerald-900/50 font-mono text-[11px] text-emerald-300 text-left"
              >
                {activeNode.runtimeLog}
              </div>
            </div>

            <div className="mb-3.5">
              <span className="text-[10px] font-mono text-zinc-400 block mb-1">
                {isAr ? 'عقد الحالة (State Contract):' : 'STATE CONTRACT:'}
              </span>
              <div
                dir="ltr"
                className="ltr-isolate p-3 rounded-lg bg-zinc-900/75 border border-zinc-800 font-mono text-[11px] text-cyan-300 overflow-x-auto text-left"
              >
                <pre className="whitespace-pre-wrap break-words">{activeNode.stateSchema}</pre>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono text-amber-400 block mb-1 font-semibold">
                {isAr ? 'قاطع الدائرة وخطة التراجع:' : 'CIRCUIT BREAKER & FALLBACK:'}
              </span>
              <div className="p-3 rounded-lg bg-zinc-900/60 border border-amber-900/40 font-sans text-xs text-zinc-300 leading-relaxed">
                {activeNode.fallbackStrategy}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-800 mt-4 flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isAr ? 'التغطية:' : 'Test Suite:'}</span>
            </span>
            <span
              dir="ltr"
              className="ltr-isolate text-emerald-400 font-bold bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-0.5 rounded"
            >
              48/48 PyTests Passing
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <section id="agentic" className="py-16 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
};

export default AgenticTrack;
