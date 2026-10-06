import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, ShieldCheck, Database, Cpu, Send } from 'lucide-react';

interface AiAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyAuditToContact?: (auditSummary: string) => void;
}

interface Question {
  id: string;
  title: string;
  subtitle: string;
  options: { label: string; detail: string; scoreTag: string }[];
}

export const AiAuditModal: React.FC<AiAuditModalProps> = ({ isOpen, onClose, onApplyAuditToContact }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const questions: Question[] = [
    {
      id: 'dataType',
      title: '01 // What primary format is your data in?',
      subtitle: 'Understanding the underlying structure determines chunking and ingestion strategy.',
      options: [
        { label: 'Unstructured Documents', detail: 'PDFs, Clinical notes, Guidelines, Manuals', scoreTag: 'RAG_CHUNK' },
        { label: 'Relational / SQL Tables', detail: 'PostgreSQL, MySQL, Enterprise data warehouses', scoreTag: 'SQL_AGENT' },
        { label: 'Multimodal Media', detail: 'Photos, Histology scans, Receipts, Audio files', scoreTag: 'VISION_OCR' },
        { label: 'Real-Time Text / Streams', detail: 'Customer reviews, Support chats, Live logs', scoreTag: 'STREAM_NLP' },
      ],
    },
    {
      id: 'targetProblem',
      title: '02 // What core operational challenge needs solving?',
      subtitle: 'Identifies the appropriate architectural archetype (RAG vs Agent vs Classifier).',
      options: [
        { label: 'Search & Evidence Retrieval', detail: 'Instant answers with exact citations and zero hallucination', scoreTag: 'HYBRID_RAG' },
        { label: 'Multi-Step Autonomous Workflow', detail: 'Self-correcting agent calling external APIs and tools', scoreTag: 'LANGGRAPH_AGENT' },
        { label: 'High-Throughput Classification', detail: 'Classifying millions of text items in milliseconds with low compute cost', scoreTag: 'ONNX_BENCHMARK' },
        { label: 'Data Extraction & Structuring', detail: 'Converting chaotic messy text into strict Pydantic JSON schemas', scoreTag: 'SCHEMA_PARSER' },
      ],
    },
    {
      id: 'privacy',
      title: '03 // What compliance & data privacy boundaries apply?',
      subtitle: 'Defines whether public cloud LLMs are legal or local air-gapped models are required.',
      options: [
        { label: 'Strict Confidential / Healthcare (HIPAA)', detail: 'Zero data can leave local on-premise hardware or private VPC', scoreTag: 'LOCAL_AIRGAP' },
        { label: 'SOC2 / Corporate Privacy', detail: 'Zero data retention enterprise cloud agreements acceptable', scoreTag: 'PRIVATE_CLOUD' },
        { label: 'Standard Web Application', detail: 'Standard commercial API endpoints (Google Gemini, OpenAI) approved', scoreTag: 'COMMERCIAL_API' },
      ],
    },
    {
      id: 'scale',
      title: '04 // What is your expected query / request volume?',
      subtitle: 'Determines latency budgets and hosting infrastructure.',
      options: [
        { label: 'Internal Team Tool', detail: '< 500 requests / day (Zero-cost lightweight VPS)', scoreTag: 'LOW_SCALE' },
        { label: 'Customer-Facing Application', detail: '1,000 - 50,000 requests / day (Asynchronous FastAPI + Caching)', scoreTag: 'MED_SCALE' },
        { label: 'High-Throughput Enterprise Stream', detail: 'Millions of items / day (Distributed ONNX inference clusters)', scoreTag: 'HIGH_SCALE' },
      ],
    },
  ];

  const handleSelectOption = (questionId: string, optionLabel: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionLabel }));
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const resetAudit = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const getAuditRecommendation = () => {
    const isHealthcareOrPrivate = answers['privacy']?.includes('Strict') || answers['privacy']?.includes('HIPAA');
    const isAgent = answers['targetProblem']?.includes('Autonomous');
    const isClassification = answers['targetProblem']?.includes('Classification');

    if (isHealthcareOrPrivate) {
      return {
        title: 'Air-Gapped Hybrid RAG with Local Vector Storage',
        summary: 'Your compliance profile demands zero data egress. Recommended architecture: In-container ChromaDB vector index, layout-aware PDF chunking, BM25 + BioLinkBERT hybrid re-ranking, and deterministic Pydantic schema guardrails.',
        estTimeline: '3 - 4 Weeks Sprint',
        estMonthlyInfra: '$10 - $20 / month (Zero per-token cloud leak)',
      };
    } else if (isAgent) {
      return {
        title: 'LangGraph Stateful Multi-Agent System',
        summary: 'Recommended architecture: Cyclical LangGraph state machine with explicit AbortController timeouts, multimodal vision ingestion, and verified tool-calling integrations with fallback recovery.',
        estTimeline: '4 - 5 Weeks Sprint',
        estMonthlyInfra: '< $30 / month with Gemini 1.5 Flash Vision',
      };
    } else if (isClassification) {
      return {
        title: 'DeBERTa-v3 Fine-Tuned ONNX Microservice',
        summary: 'Recommended architecture: 19-model systematic benchmark to train and quantize a dedicated Transformer classifier achieving <5ms latency and $0 per-token cloud costs.',
        estTimeline: '2 - 3 Weeks Sprint',
        estMonthlyInfra: '$6 / month (Standard single VPS)',
      };
    } else {
      return {
        title: 'Production FastAPI RAG Knowledge Platform',
        summary: 'Recommended architecture: ChromaDB hybrid search, Reciprocal Rank Fusion, LangChain RAG pipeline, and Dockerized FastAPI endpoints with 100% test coverage.',
        estTimeline: '3 - 4 Weeks Sprint',
        estMonthlyInfra: '$15 - $25 / month',
      };
    }
  };

  const handleApplyToContact = () => {
    const rec = getAuditRecommendation();
    const summaryText = `[AI Readiness Audit Summary]\n• Data Format: ${answers['dataType']}\n• Core Problem: ${answers['targetProblem']}\n• Privacy: ${answers['privacy']}\n• Scale: ${answers['scale']}\n• Recommended Architecture: ${rec.title}\n\nHi Mustafa, I just ran the AI Readiness Audit on your portfolio. Let's discuss building this system.`;
    
    if (onApplyAuditToContact) {
      onApplyAuditToContact(summaryText);
    }
    onClose();
    
    // Smooth scroll to contact
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  const currentQ = questions[currentStep];
  const rec = getAuditRecommendation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-zinc-300 font-semibold">
              Interactive AI Readiness & Architecture Audit
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Audit Body */}
        <div className="p-6 sm:p-8">
          {!isCompleted ? (
            <div>
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-6 pb-2 border-b border-zinc-800">
                <span>QUESTION {currentStep + 1} OF {questions.length}</span>
                <span className="text-cyan-400 font-bold">{Math.round(((currentStep + 1) / questions.length) * 100)}% COMPLETE</span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-zinc-100 mb-2">
                {currentQ.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mb-6 font-sans">
                {currentQ.subtitle}
              </p>

              <div className="space-y-3">
                {currentQ.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(currentQ.id, opt.label)}
                    className="w-full p-4 rounded-xl bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 hover:border-cyan-500/40 text-left transition-all flex items-start justify-between group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                        {opt.label}
                      </div>
                      <div className="text-xs text-zinc-400 mt-1 font-sans">
                        {opt.detail}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                  </button>
                ))}
              </div>

              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Question</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-xs font-mono text-emerald-400 mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Audit Analysis Complete
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-100">
                  Recommended System Architecture
                </h3>
              </div>

              <div className="p-6 rounded-xl bg-zinc-900/60 border border-cyan-500/30 shadow-lg shadow-cyan-950/20">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold mb-2">
                  <Database className="w-4 h-4" />
                  <span>{rec.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                  {rec.summary}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-zinc-800 text-xs font-mono">
                  <div>
                    <span className="text-zinc-500 block">Est. Delivery:</span>
                    <span className="text-zinc-200 font-semibold">{rec.estTimeline}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Est. Monthly Cloud Cost:</span>
                    <span className="text-emerald-400 font-semibold">{rec.estMonthlyInfra}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={handleApplyToContact}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send This Audit To Mustafa For Review</span>
                </button>
                <button
                  onClick={resetAudit}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl font-mono text-xs text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800"
                >
                  Retake Audit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
