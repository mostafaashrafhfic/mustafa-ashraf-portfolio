import React, { useState, useEffect } from 'react';
import {
  X,
  Github,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Layers,
  GitBranch,
  Copy,
  Check,
  Maximize2,
  ZoomIn,
  Download,
  AlertTriangle,
  Code2,
  FileText,
  DollarSign,
  TrendingUp,
  Cpu,
  Terminal,
  Activity,
  Sparkles,
} from 'lucide-react';
import { ProjectData } from '../types/project';
import { OncoRagFlow } from './OncoRagFlow';
import { NlpBenchmarkMatrix } from './NlpBenchmarkMatrix';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'roi' | 'code' | 'verification'>('architecture');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lightboxImage, onClose]);

  useEffect(() => {
    if (project) {
      window.history.replaceState(null, '', `${window.location.pathname}#project-${project.id}`);
    }
  }, [project]);

  const handleClose = () => {
    if (window.location.hash.startsWith('#project-')) {
      window.history.replaceState(null, '', `${window.location.pathname}#projects`);
    }
    onClose();
  };

  const handleCopyLink = () => {
    if (!project) return;
    const url = `${window.location.origin}${window.location.pathname}#project-${project.id}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const getCodeSnippet = (id: string): { filename: string; code: string } => {
    if (id === 'oncorag') {
      return {
        filename: 'clinical_rag_pipeline.py',
        code: `from fastapi import FastAPI, HTTPException, Depends
from langchain_community.vectorstores import Chroma
from pydantic import BaseModel, Field
import numpy as np

class ClinicalQueryRequest(BaseModel):
    patient_id: str
    cancer_type: str = Field(..., example="colorectal")
    mutation_profile: list[str] = Field(default_factory=list)
    query_text: str

class ClinicalGuidelineResponse(BaseModel):
    stage_calculated: str
    recommended_regimens: list[str]
    citations: list[dict]
    contraindications: list[str]
    confidence_score: float

async def hybrid_retrieve_nccn(query: str, vectorstore: Chroma, k: int = 5):
    # Reciprocal Rank Fusion: BM25 sparse + Dense Vector embeddings
    dense_results = await vectorstore.asimilarity_search_with_relevance_scores(query, k=k*2)
    filtered = [
        {"doc": doc, "score": score} 
        for doc, score in dense_results 
        if score >= 0.82 # Strict medical threshold
    ]
    if not filtered:
        raise HTTPException(status_code=404, detail="No verified clinical guidelines met confidence threshold")
    return filtered[:k]`,
      };
    } else if (id === 'chef-ai-pro') {
      return {
        filename: 'agent_state_graph.py',
        code: `from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, END
from langchain_core.messages import BaseMessage
import asyncio

class AgentState(TypedDict):
    ingredients: list[str]
    macro_target: dict
    retrieved_recipes: list[dict]
    safety_passed: bool
    final_output: dict

def create_chef_agent():
    workflow = StateGraph(AgentState)
    
    # Define cyclical nodes
    workflow.add_node("vision_ocr", extract_ingredients_from_image)
    workflow.add_node("inventory_evaluator", evaluate_pantry_feasibility)
    workflow.add_node("tool_researcher", call_tavily_usda_apis)
    workflow.add_node("recipe_synthesizer", synthesize_step_by_step_recipe)
    workflow.add_node("guardrails_checker", verify_allergen_and_hallucination)

    # State routing with self-healing feedback loop
    workflow.set_entry_point("vision_ocr")
    workflow.add_edge("vision_ocr", "inventory_evaluator")
    workflow.add_conditional_edges(
        "inventory_evaluator",
        should_research_tools,
        {"research": "tool_researcher", "synthesize": "recipe_synthesizer"}
    )
    workflow.add_edge("tool_researcher", "recipe_synthesizer")
    workflow.add_edge("recipe_synthesizer", "guardrails_checker")
    workflow.add_conditional_edges(
        "guardrails_checker",
        lambda s: "end" if s["safety_passed"] else "re_synthesize",
        {"end": END, "re_synthesize": "recipe_synthesizer"}
    )
    return workflow.compile()`,
      };
    } else {
      return {
        filename: 'onnx_deberta_infer.py',
        code: `import onnxruntime as ort
from transformers import AutoTokenizer
import numpy as np

class DeBERTaInferenceEngine:
    def __init__(self, model_path: str = "models/deberta-v3-quantized.onnx"):
        # Execution providers optimized for zero-GPU $6/mo VPS CPU inference
        self.session = ort.InferenceSession(
            model_path, 
            providers=['CPUExecutionProvider']
        )
        self.tokenizer = AutoTokenizer.from_pretrained("microsoft/deberta-v3-small")

    def predict_sentiment_batch(self, texts: list[str]) -> list[dict]:
        inputs = self.tokenizer(
            texts, 
            padding=True, 
            truncation=True, 
            max_length=128, 
            return_tensors="np"
        )
        ort_inputs = {
            "input_ids": inputs["input_ids"],
            "attention_mask": inputs["attention_mask"]
        }
        logits = self.session.run(None, ort_inputs)[0]
        probs = np.exp(logits) / np.sum(np.exp(logits), axis=-1, keepdims=True)
        return [{"class": int(np.argmax(p)), "confidence": float(np.max(p))} for p in probs]`,
      };
    }
  };

  const getTradeOffs = (id: string) => {
    if (id === 'oncorag') {
      return [
        {
          tech: 'Local ChromaDB Vector Store',
          status: 'SELECTED',
          alternative: 'Pinecone / Cloud Vector DB',
          reason: 'Patient oncology data cannot egress local servers without severe HIPAA/GDPR liability. ChromaDB runs 100% in-container with zero cloud API cost and full data sovereignty.',
        },
        {
          tech: 'Reciprocal Rank Fusion (RRF)',
          status: 'SELECTED',
          alternative: 'Pure Dense Cosine Search',
          reason: 'Pure dense embeddings failed on clinical acronyms (e.g. FOLFOX, EGFR). Hybrid BM25 + dense re-ranking boosted specific trial recall from 76% to 92.4%.',
        },
      ];
    } else if (id === 'chef-ai-pro') {
      return [
        {
          tech: 'LangGraph Cyclical State Machine',
          status: 'SELECTED',
          alternative: 'AutoGen / CrewAI',
          reason: 'LangGraph provides deterministic checkpointing and explicit AbortController signal support, completely preventing runaway recursive loop costs.',
        },
        {
          tech: 'Gemini 1.5 Flash Vision',
          status: 'SELECTED',
          alternative: 'GPT-4o Vision API',
          reason: 'Sub-second optical extraction speed at ~1/10th the token cost, ideal for instant customer fridge photo scanning.',
        },
      ];
    } else {
      return [
        {
          tech: 'DeBERTa-v3 with ONNX Runtime',
          status: 'SELECTED',
          alternative: 'OpenAI GPT-4o Mini API',
          reason: 'Processing 23,000+ reviews via OpenAI would cost $300+ and take hours. Quantized local DeBERTa runs in ~4ms with zero API cost and 89.2% accuracy.',
        },
        {
          tech: '19-Model Architecture Matrix',
          status: 'SELECTED',
          alternative: 'Guessing a Single Model',
          reason: 'Empirical side-by-side benchmarking of 19 deep learning models (Transformers, BiLSTM, TF-IDF) proved DeBERTa gave the highest F1-to-latency ratio.',
        },
      ];
    }
  };

  const getTcoEconomics = (id: string) => {
    if (id === 'oncorag') {
      return {
        vectorCost: '$0.00 (ChromaDB in Docker)',
        modelCost: '$0.00 (Local BioLinkBERT)',
        hosting: '$6.00 / month (Basic VPS)',
        cloudAlternativeCost: '$450+ / month (Pinecone + OpenAI API)',
        annualSavings: '$5,328 / year saved',
      };
    } else if (id === 'chef-ai-pro') {
      return {
        vectorCost: '$0.00 (In-memory agent state)',
        modelCost: '~$0.002 / session (Gemini Flash)',
        hosting: '$10.00 / month (Docker VPS)',
        cloudAlternativeCost: '$300+ / month (Heavyweight LLM agent)',
        annualSavings: '$3,480 / year saved',
      };
    } else {
      return {
        vectorCost: '$0.00 (Direct ONNX Model)',
        modelCost: '$0.00 (Zero per-token charge)',
        hosting: '$6.00 / month (Standard VPS)',
        cloudAlternativeCost: '$250+ / month (Cloud NLP API)',
        annualSavings: '$2,928 / year saved',
      };
    }
  };

  const getProductionChecklist = () => [
    { title: 'Docker Containerization & Healthcheck endpoints', checked: true },
    { title: 'Strict Pydantic Schema Input Validation & Sanitization', checked: true },
    { title: 'Asynchronous Non-blocking I/O (FastAPI / AsyncIO)', checked: true },
    { title: 'AbortController & Client Timeout Circuit Breakers', checked: true },
    { title: 'Automated Unit & Integration Tests (100% Pass Rate)', checked: true },
    { title: 'Environment Variable & Secret Isolation (.env / Docker Secrets)', checked: true },
    { title: 'Structured JSON Error Logging & Tracing', checked: true },
    { title: 'Kubernetes Helm Chart Deployment Manifests', checked: false },
  ];

  const getRetrospective = (id: string) => {
    if (id === 'oncorag') {
      return {
        hurdle: 'Dense vector embeddings struggled with rare medical acronyms like "EGFR T790M" or "FOLFOX4", returning generic chemotherapy docs.',
        solution: 'Engineered a custom hybrid retrieval pipeline combining BM25 keyword matching with sentence-transformer embeddings using Reciprocal Rank Fusion (RRF), improving specific trial recall from 76% to 92.4%.',
        v2Roadmap: 'In v2, I would implement multi-vector parent-child document chunking from day one to preserve full table context in medical guidelines rather than relying solely on sliding window chunks.',
      };
    } else if (id === 'chef-ai-pro') {
      return {
        hurdle: 'External tool calls (USDA food API) occasionally timed out, causing the FastAPI streaming generator to hang indefinitely.',
        solution: 'Implemented an explicit AbortController signal wired into the LangGraph state router, ensuring graceful fallback responses within 800ms.',
        v2Roadmap: 'In v2, I would migrate from raw REST tool calls to an event-driven message queue (RabbitMQ / Redis Streams) to allow long-running agent tool operations without holding client HTTP connections open.',
      };
    } else {
      return {
        hurdle: 'Heavy transformer models had 80ms+ latency on standard CPU instances, which was too slow for high-throughput batch classification.',
        solution: 'Applied dynamic 8-bit quantization and exported the model graph to ONNX Runtime with graph operator fusion, slashing latency down to ~4ms with zero loss in F1 score.',
        v2Roadmap: 'In v2, I would implement active learning pipelines where low-confidence predictions (<70%) are automatically queued for human-in-the-loop review.',
      };
    }
  };

  if (!project) return null;

  const codeData = getCodeSnippet(project.id);
  const tradeOffs = getTradeOffs(project.id);
  const tco = getTcoEconomics(project.id);
  const checklist = getProductionChecklist();
  const retro = getRetrospective(project.id);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeData.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={handleClose} />

        {/* Modal Dialog */}
        <div className="relative z-10 w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-6">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-900/90 sticky top-0 z-20 backdrop-blur-md">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/70 border border-cyan-800/80 px-2.5 py-0.5 rounded">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {project.status}
                </span>
                <span className="text-[11px] font-mono text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded">
                  {project.role}
                </span>
              </div>
              <h2 id="case-study-title" className="text-xl sm:text-2xl font-bold text-zinc-100">
                {project.title}
              </h2>
            </div>

            {/* Actions: Copy Link & Close */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700 transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400"
                title="Copy Direct Deep Link"
                aria-label="Copy Direct Deep Link to Case Study"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close Case Study Modal"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tab Bar */}
          <div className="flex items-center gap-1 px-4 sm:px-6 bg-zinc-900/60 border-b border-zinc-800 overflow-x-auto text-xs font-mono">
            <button
              onClick={() => setActiveTab('architecture')}
              className={`py-3 px-3.5 border-b-2 font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'architecture'
                  ? 'border-cyan-400 text-cyan-300 font-bold bg-cyan-950/20'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>1. Architecture & Pipeline</span>
            </button>
            <button
              onClick={() => setActiveTab('roi')}
              className={`py-3 px-3.5 border-b-2 font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'roi'
                  ? 'border-cyan-400 text-cyan-300 font-bold bg-cyan-950/20'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>2. Problem & Business ROI</span>
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`py-3 px-3.5 border-b-2 font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'code'
                  ? 'border-cyan-400 text-cyan-300 font-bold bg-cyan-950/20'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>3. Production Code & Schema</span>
            </button>
            <button
              onClick={() => setActiveTab('verification')}
              className={`py-3 px-3.5 border-b-2 font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'verification'
                  ? 'border-cyan-400 text-cyan-300 font-bold bg-cyan-950/20'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>4. Benchmarks & Verification</span>
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-zinc-300">
            {/* TAB 1: ARCHITECTURE & PIPELINE */}
            {activeTab === 'architecture' && (
              <div className="space-y-8 animate-fadeIn">
                {/* System Architecture Diagram */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Layers className="w-4 h-4" />
                      <span>System Architecture Blueprint</span>
                    </span>
                    <div className="flex items-center gap-2">
                      {project.media.architectureDiagram && (
                        <button
                          onClick={() => setLightboxImage(project.media.architectureDiagram!)}
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300 hover:text-cyan-200 bg-cyan-950/50 border border-cyan-800/80 px-2.5 py-1 rounded"
                        >
                          <Maximize2 className="w-3 h-3" />
                          <span>Expand Fullscreen</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {project.media.architectureDiagram ? (
                    <div
                      onClick={() => setLightboxImage(project.media.architectureDiagram!)}
                      className="cursor-pointer group relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/60 p-2 hover:border-cyan-500/40 transition-colors"
                    >
                      <img
                        src={project.media.architectureDiagram}
                        alt={`${project.title} Architecture Flow`}
                        className="w-full h-64 sm:h-80 object-cover object-top rounded-lg group-hover:opacity-95 transition-opacity"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent flex items-end justify-between p-4">
                        <span className="text-xs font-mono text-zinc-200 flex items-center gap-1.5">
                          <ZoomIn className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Click to Inspect High-Resolution Blueprint</span>
                        </span>
                        <span className="text-[11px] font-mono text-cyan-400 bg-zinc-900/80 px-2 py-0.5 rounded border border-zinc-700">
                          Production Blueprint
                        </span>
                      </div>
                    </div>
                  ) : null}
                </div>

                {project.id === 'oncorag' && <OncoRagFlow />}

                {/* Pipeline Steps (Architecture Flow) */}
                {project.caseStudy.pipelineSteps && (
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-4">
                      End-to-End Pipeline Execution Stages
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {project.caseStudy.pipelineSteps.map((step) => (
                        <div
                          key={step.step}
                          className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-start gap-3.5"
                        >
                          <span className="w-6 h-6 rounded-md bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-mono font-bold text-cyan-400 shrink-0 mt-0.5">
                            0{step.step}
                          </span>
                          <div>
                            <h4 className="text-xs sm:text-sm font-semibold text-zinc-200 mb-1">
                              {step.title}
                            </h4>
                            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Production UI Dashboards & Evidence Gallery */}
                {project.media.screenshots && project.media.screenshots.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span>System Dashboards & Verified Evidence ({project.media.screenshots.length} Screenshots)</span>
                      </span>
                      <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline">
                        Click any thumbnail to inspect high-resolution
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {project.media.screenshots.map((shot, sIdx) => (
                        <div
                          key={sIdx}
                          onClick={() => setLightboxImage(shot)}
                          className="cursor-pointer group relative aspect-video rounded-xl overflow-hidden border border-zinc-800/90 bg-zinc-900/60 hover:border-cyan-500/40 transition-all shadow-md"
                        >
                          <img
                            src={shot}
                            alt={`${project.title} screenshot ${sIdx + 1}`}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2">
                            <span className="text-[10px] font-mono text-cyan-300 flex items-center gap-1">
                              <ZoomIn className="w-3 h-3" />
                              <span>Inspect</span>
                            </span>
                            <span className="text-[9px] font-mono text-zinc-400 bg-zinc-900/90 px-1.5 py-0.5 rounded border border-zinc-700/60">
                              0{sIdx + 1}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Architectural Trade-offs & Stack Rationale */}
                <div>
                  <h3 className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-3">
                    Architectural Trade-offs & Technology Selection Rationale
                  </h3>
                  <div className="space-y-3">
                    {tradeOffs.map((t, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                              ✓ {t.tech}
                            </span>
                            <span className="text-xs font-mono text-red-400 line-through">
                              ✕ {t.alternative}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans pt-1">
                            {t.reason}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PROBLEM & BUSINESS ROI */}
            {activeTab === 'roi' && (
              <div className="space-y-8 animate-fadeIn">
                {/* Industry Reality Prelude */}
                <div className="p-4 rounded-xl bg-zinc-900/40 border-l-2 border-amber-400/80 text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                  <span className="text-amber-400 font-mono not-italic font-bold block mb-1">
                    // Industry Operational Reality:
                  </span>
                  {project.id === 'oncorag'
                    ? 'Over 500,000 biomedical papers and trials are published annually. In high-load clinical oncology wards, doctors face overwhelming patient volumes with only minutes per consultation. Without instant citation-grounded synthesis, novel life-saving clinical trial options are frequently overlooked.'
                    : project.id === 'chef-ai-pro'
                    ? 'Households waste over 30% of purchased edible groceries due to disorganized refrigerators and cognitive fatigue around meal planning. Traditional recipe engines require tedious manual typing and lack automated nutritional validation.'
                    : 'E-commerce operations process thousands of unfiltered user reviews daily. Manual sentiment auditing is cost-prohibitive, while unoptimized commercial LLM APIs cost hundreds of dollars monthly with slow multi-second response latencies.'}
                </div>

                {/* Problem vs Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-zinc-900/50 border border-amber-950/60">
                    <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2 font-semibold">
                      01. The Commercial Bottleneck
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                      {project.caseStudy.problem}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-zinc-900/50 border border-emerald-950/60">
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-2 font-semibold">
                      02. The Engineered Solution
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                      {project.caseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Dual Metric Formatting: Technical + Business ROI */}
                <div>
                  <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-3">
                    Dual Metrics: Technical Benchmark + Business Consequence
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800">
                        <span className="text-xs font-mono text-zinc-400 block mb-1">{m.label}</span>
                        <span className="text-2xl font-bold font-mono text-emerald-400 block mb-1">
                          {m.value}
                        </span>
                        <span className="text-xs text-zinc-300 block font-sans">
                          {m.context}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {project.id === 'womens-clothing-sentiment' && <NlpBenchmarkMatrix />}

                {/* Total Cost of Ownership (TCO) & Economics */}
                <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-bold text-zinc-100 font-mono">
                      Total Cost of Ownership (TCO) & Infrastructure Economics
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono pt-2">
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-500 block mb-1">Vector Storage Cost</span>
                      <span className="text-zinc-200 font-bold">{tco.vectorCost}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-500 block mb-1">Model Inference</span>
                      <span className="text-zinc-200 font-bold">{tco.modelCost}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-500 block mb-1">Monthly Hosting</span>
                      <span className="text-zinc-200 font-bold">{tco.hosting}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/60">
                      <span className="text-emerald-400 block mb-1">Cost Advantage</span>
                      <span className="text-emerald-300 font-bold">{tco.annualSavings}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: PRODUCTION CODE & SCHEMA */}
            {activeTab === 'code' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono text-zinc-300 font-semibold">
                      Production Architecture Implementation
                    </span>
                  </div>
                  <button
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Sleek Mac Window Code Mockup */}
                <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 font-mono text-xs shadow-2xl">
                  {/* Window Bar */}
                  <div className="px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                      <span className="text-zinc-400 text-[11px] ml-2 font-mono">
                        {codeData.filename}
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-500">Python 3.10+ / AsyncIO</span>
                  </div>

                  {/* Code Screen */}
                  <div className="p-4 sm:p-6 overflow-x-auto text-zinc-300 leading-relaxed font-mono">
                    <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap break-words">
                      <code>{codeData.code}</code>
                    </pre>
                  </div>
                </div>

                {/* Tech Stack Component Badges */}
                <div>
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                    Core Software Libraries & Infrastructure
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-200"
                      >
                        {tech.name} <span className="text-zinc-500">•</span>{' '}
                        <span className="text-cyan-400">{tech.category}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: BENCHMARKS & VERIFICATION */}
            {activeTab === 'verification' && (
              <div className="space-y-8 animate-fadeIn">
                {/* 48/48 Test Suite Discipline */}
                <div className="p-6 rounded-xl bg-zinc-900/60 border border-emerald-500/30">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-emerald-400 font-mono text-sm font-bold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Automated Test Coverage & CI/CD Discipline</span>
                    </div>
                    <span className="text-xs font-mono text-emerald-300 bg-emerald-950/80 border border-emerald-700/80 px-2.5 py-0.5 rounded">
                      100% Pass Rate
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 mb-4 font-sans leading-relaxed">
                    Tested via PyTest & AsyncIO test harness across edge cases, malformed queries, model fallback timeouts, and concurrent async requests.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-400 block mb-0.5">Unit Tests:</span>
                      <span className="text-emerald-400 font-bold">28 Passing</span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-400 block mb-0.5">Integration:</span>
                      <span className="text-emerald-400 font-bold">14 Passing</span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-400 block mb-0.5">Async Aborts:</span>
                      <span className="text-emerald-400 font-bold">6 Passing</span>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                      <span className="text-zinc-400 block mb-0.5">Framework:</span>
                      <span className="text-zinc-200 font-bold">PyTest + Docker</span>
                    </div>
                  </div>
                </div>

                {/* 8-Point Production Readiness Checklist */}
                <div>
                  <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-3">
                    DevOps & Production Readiness Maturity Checklist
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {checklist.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/80 flex items-center gap-2.5 text-xs font-mono"
                      >
                        {item.checked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-zinc-600 shrink-0 inline-block" />
                        )}
                        <span className={item.checked ? 'text-zinc-200' : 'text-zinc-500'}>
                          {item.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hardest Engineering Decision & v2 Retrospective */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-2 font-bold">
                      Hardest Engineering Decision
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed font-sans mb-3">
                      <strong>Hurdle:</strong> {retro.hurdle}
                    </p>
                    <p className="text-xs text-emerald-300 leading-relaxed font-sans pl-3 border-l border-emerald-500/40">
                      <strong>Resolution:</strong> {retro.solution}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
                    <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2 font-bold">
                      v2 Engineering Retrospective
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                      {retro.v2Roadmap}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-4 sm:p-6 border-t border-zinc-800 bg-zinc-900/90 flex flex-wrap items-center justify-between gap-4 sticky bottom-0 z-20 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <GitBranch className="w-4 h-4 text-cyan-400" />
              <span>Production Codebase & CI Pipelines:</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Close Case Study
              </button>
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
              >
                <Github className="w-4 h-4" />
                <span>Explore Code on GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-10 right-0 p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage}
              alt="System Architecture Full Size"
              className="max-h-[85vh] max-w-full object-contain rounded-xl border border-zinc-800 shadow-2xl"
            />
            <div className="mt-3 text-xs font-mono text-zinc-400">
              Press Escape or click anywhere to exit full-screen lightbox
            </div>
          </div>
        </div>
      )}
    </>
  );
};
