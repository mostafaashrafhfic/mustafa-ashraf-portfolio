import React from 'react';
import { Search, FileSpreadsheet, Code2, ShieldCheck, Rocket, ArrowRight } from 'lucide-react';

interface ProcessStep {
  step: string;
  timeline: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: React.ElementType;
}

export const ProcessTimeline: React.FC = () => {
  const steps: ProcessStep[] = [
    {
      step: '01',
      timeline: 'Hours 00 - 48',
      title: 'Discovery & Data Feasibility Audit',
      description: 'We align on business objectives, audit proprietary documents/databases, evaluate compliance boundaries (HIPAA/GDPR), and test initial vector embedding compatibility.',
      deliverables: ['Data Quality Audit Memo', 'Latency & Throughput SLA Targets', 'Feasibility Assessment'],
      icon: Search,
    },
    {
      step: '02',
      timeline: 'Days 03 - 04',
      title: 'Formal Architecture & Trade-Off Blueprint',
      description: 'Delivery of the complete technical specification before writing a single line of code. Covers model selection trade-offs, vector DB topology, and infrastructure cost estimates.',
      deliverables: ['System Architecture Diagram (SVG)', 'Technology Trade-Off Matrix', 'TCO Cost Model ($/mo)'],
      icon: FileSpreadsheet,
    },
    {
      step: '03',
      timeline: 'Weeks 01 - 02',
      title: 'Working Prototype & Logic Engine',
      description: 'Rapid sprint to deliver a functioning end-to-end prototype. Connects the data ingestion pipeline, ChromaDB vector stores, and initial LLM/agentic loop with real test queries.',
      deliverables: ['Interactive Prototype Sandbox', 'Prompt / Embedding Evaluation Logs', 'Early Feedback Review'],
      icon: Code2,
    },
    {
      step: '04',
      timeline: 'Week 03',
      title: 'Production Hardening & Test Suite',
      description: 'Transforming the prototype into an industrial-grade microservice. Implementing strict Pydantic input schemas, Docker containerization, circuit-breaker fallbacks, and automated PyTests.',
      deliverables: ['100% CI/CD Passing PyTests', 'Dockerized Image & Swagger Docs', 'Hallucination Guardrails'],
      icon: ShieldCheck,
    },
    {
      step: '05',
      timeline: 'Week 04',
      title: 'Deployment, Runbooks & Warranty',
      description: 'Zero-downtime deployment to your cloud or on-premise infrastructure. Includes complete developer documentation, architecture walkthrough, and a 14-to-30 day warranty window.',
      deliverables: ['Live Production Endpoint', 'Operations Runbook & Docs', '14-30 Day SLA Bugfix Warranty'],
      icon: Rocket,
    },
  ];

  return (
    <section id="process" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 04
          </span>
          <span className="text-zinc-500 font-mono text-sm">// ENGINEERING ROADMAP</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              The AI Engineering Process
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              No black-box research or unguided scope creep. A structured 5-stage production methodology designed to de-risk your investment and deliver working software every step of the way.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400 self-start md:self-auto">
            <span className="text-cyan-400 font-bold">●</span>
            <span>Predictable 4-Week Production Sprint</span>
          </div>
        </div>

        {/* Process Stepper Grid */}
        <div className="space-y-4">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/90 border-t-zinc-700/50 hover:border-cyan-500/35 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6 group shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-105 group-hover:border-cyan-500/40 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800/70 px-2 py-0.5 rounded">
                        PHASE {s.step}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">
                        {s.timeline}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-zinc-100 mb-2">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 max-w-3xl leading-relaxed font-sans">
                      {s.description}
                    </p>
                  </div>
                </div>

                <div className="lg:border-l lg:border-zinc-800 lg:pl-6 shrink-0 space-y-1.5">
                  <span className="text-[11px] font-mono text-zinc-400 font-semibold uppercase tracking-wider block mb-2">
                    Phase Deliverables:
                  </span>
                  {s.deliverables.map((d, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
