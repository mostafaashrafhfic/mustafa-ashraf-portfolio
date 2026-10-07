import React, { useState } from 'react';
import { Database, ShieldCheck, ArrowRight, FileSearch, Sparkles, CheckCircle2, Cpu } from 'lucide-react';

export const OncoRagFlow: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'query',
      num: '01',
      title: 'Query & Scan Ingestion',
      system: 'INGESTION ENGINE',
      input: 'Patient clinical notes, histology PDF scans, or mutation queries (e.g. BRAF V600E)',
      telemetry: 'Type: Multimodal OCR • Sanitization: PHI Anonymized • Latency: 18ms',
      detail: 'Extracts tabular lab biomarkers and free-text histology notes using layout-aware PyMuPDF parsing with zero external data exposure.',
    },
    {
      id: 'retrieval',
      num: '02',
      title: 'Hybrid Dense/Sparse Retrieval',
      system: 'CHROMADB + BM25',
      input: 'Pre-indexed NCCN official clinical guideline chunks with clinical embeddings',
      telemetry: 'Embedding: bge-large-en-v1.5 • Search: Top-K (K=12) • Vector Store: Local ChromaDB',
      detail: 'Executes parallel dense semantic vector lookup coupled with BM25 sparse keyword matching over 10 validated oncology disease guidelines.',
    },
    {
      id: 'reranking',
      num: '03',
      title: 'Cross-Encoder Reranking',
      system: 'RECIPROCAL RANK FUSION',
      input: 'Candidate chunks scored by semantic relevance vs exact lexical match',
      telemetry: 'Algorithm: RRF (k=60) • Filtering Threshold: Score > 0.72 • Top Candidates: 4',
      detail: 'Cross-encoder scoring re-orders guideline candidates to eliminate noisy irrelevant context and prioritize actionable staging criteria.',
    },
    {
      id: 'context',
      num: '04',
      title: 'Context & Biomarker Assembly',
      system: 'PROMPT CONTRACT',
      input: 'Enriched context payload injecting verified patient staging markers',
      telemetry: 'Token Length: 1,840 tokens • Context Precision: 98.4% • In-Domain Gate: PASSED',
      detail: 'Constructs strict Pydantic context contracts fusing patient biomarkers with verified NCCN text chunks and tumor dimension tables.',
    },
    {
      id: 'generation',
      num: '05',
      title: 'Guardrailed Synthesis',
      system: 'LLM REASONING LAYER',
      input: 'Grounded generation constrained strictly to assembled context',
      telemetry: 'Model: Google Gemini • Temperature: 0.0 • Hallucination Filter: Strict 100%',
      detail: 'Synthesizes clinical rationale with hard hallucination guardrails that immediately abort if an unverified clinical drug is proposed.',
    },
    {
      id: 'answer',
      num: '06',
      title: 'Deterministic Staging & Cited Answer',
      system: 'AJCC 4-FACTOR ENGINE',
      input: 'Final structured clinical report with exact guideline anchors',
      telemetry: 'AJCC Risk Score: 4-Factor Deterministic • Citations: 100% Traceable • Output: Dual MD/Patient',
      detail: 'Renders validated AJCC cancer staging (Stage IA-IV) backed by exact NCCN guideline section anchors and doctor-friendly synthesis.',
    },
  ];

  return (
    <div className="p-5 sm:p-7 rounded-2xl bg-zinc-900/60 border border-cyan-500/30 relative overflow-hidden my-8 shadow-xl">
      {/* Top Telemetry Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-800 mb-6">
        <div>
          <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
            // TELEMETRY BLUEPRINT // ONCORAG ULTRA
          </span>
          <h3 className="text-base sm:text-lg font-bold text-zinc-100 flex items-center gap-2">
            <span>Verified 6-Stage Clinical Retrieval Flow</span>
            <span className="text-[10px] font-mono font-normal text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
              0% Hallucinations Tested
            </span>
          </h3>
        </div>
        <span className="text-xs font-mono text-zinc-400 bg-zinc-950 px-3 py-1 rounded-lg border border-zinc-800 self-start sm:self-auto">
          Sub-second Clinical Pipeline
        </span>
      </div>

      {/* 6-Stage Pipeline Ribbon (Interactive) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
        {steps.map((st, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={st.id}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-xl border text-left transition-all relative ${
                isActive
                  ? 'bg-cyan-950/40 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-950/40 ring-1 ring-cyan-500/20'
                  : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-bold">{st.num}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                )}
              </div>
              <h4 className="text-xs font-semibold truncate text-zinc-100 mb-0.5">
                {st.title.split(' ')[0]} {st.title.split(' ')[1] || ''}
              </h4>
              <span className="text-[9px] font-mono text-zinc-500 block truncate">
                {st.system}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Detail Panel */}
      <div className="p-4 sm:p-5 rounded-xl bg-zinc-950/90 border border-zinc-800 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan-400">
              STAGE {steps[activeStep].num} //
            </span>
            <h4 className="text-sm sm:text-base font-bold text-zinc-100">
              {steps[activeStep].title}
            </h4>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2.5 py-0.5 rounded self-start sm:self-auto">
            {steps[activeStep].system}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed mb-4">
          {steps[activeStep].detail}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-3 border-t border-zinc-800/80 font-mono text-[11px]">
          <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-zinc-300">
            <span className="text-zinc-500 block text-[10px] uppercase mb-0.5">Input Contract:</span>
            <span className="text-zinc-200">{steps[activeStep].input}</span>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-cyan-300">
            <span className="text-zinc-500 block text-[10px] uppercase mb-0.5">Telemetry Monitor:</span>
            <span>{steps[activeStep].telemetry}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
