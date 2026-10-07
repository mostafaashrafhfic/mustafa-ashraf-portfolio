import React, { useState } from 'react';
import {
  Database,
  Bot,
  Cpu,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Clock,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  contactServiceValue: string;
  pricingAnchor: string;
}

interface EngagementModel {
  title: string;
  duration: string;
  scope: string;
  bestFor: string;
  contactServiceValue: string;
}

interface ServicesProps {
  onSelectService?: (serviceType: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { language, t } = useLanguage();
  const [isSprintOpenMobile, setIsSprintOpenMobile] = useState(false);
  const [isManifestoOpenMobile, setIsManifestoOpenMobile] = useState(false);

  const handleInquire = (serviceValue: string) => {
    if (onSelectService) {
      onSelectService(serviceValue);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services: ServiceItem[] = [
    {
      id: 'rag-systems',
      badge: 'SOLUTION 01',
      title: 'Enterprise RAG & Knowledge Retrieval',
      description: 'Transform internal documents, clinical literature, and tabular datasets into cited, conversational microservices with 100% source traceability and zero hallucinations.',
      deliverables: [
        'Custom layout-aware PDF & multimodal chunking pipeline',
        'Persistent vector store (ChromaDB / Qdrant) with metadata filtering',
        'Hybrid BM25 sparse + dense semantic re-ranking (RRF)',
        'Domain citation validation & strict out-of-domain guardrails',
        'Containerized FastAPI microservice with OpenAPI Swagger specs',
      ],
      techStack: ['ChromaDB', 'FastAPI', 'LangChain', 'Python', 'Docker'],
      timeline: '2 - 4 Weeks Delivery',
      contactServiceValue: 'Build Custom AI / RAG System',
      pricingAnchor: '2 - 4 Wk Sprint • Fixed Milestone Scope',
    },
    {
      id: 'agentic-systems',
      badge: 'SOLUTION 02',
      title: 'Autonomous Multi-Agent Systems & Workflows',
      description: 'Build stateful, self-correcting AI workflows that coordinate specialized agent nodes, call external APIs, evaluate responses, and handle complex real-world operations.',
      deliverables: [
        'LangGraph cyclical state machine architecture',
        'Deterministic tool execution (Web search, DB query, OCR)',
        'Self-healing evaluator loops with hallucination circuit breakers',
        'Multimodal Vision parsing (photos, receipts, scans)',
        'Full PyTest async integration suite with AbortController handling',
      ],
      techStack: ['LangGraph', 'Gemini Vision', 'Tavily Search', 'AsyncIO', 'PyTest'],
      timeline: '3 - 5 Weeks Delivery',
      contactServiceValue: 'Autonomous Multi-Agent Workflow',
      pricingAnchor: '3 - 5 Wk Sprint • Fixed Milestone Scope',
    },
    {
      id: 'ml-pipelines',
      badge: 'SOLUTION 03',
      title: 'Custom ML Pipelines, Fine-Tuning & Benchmarking',
      description: 'Systematically benchmark multiple open-source models, fine-tune domain-specific classifiers, and deploy optimized low-latency inference microservices.',
      deliverables: [
        'Comprehensive multi-model evaluation matrix (up to 19 models)',
        'Domain-specific tokenization & fine-tuning (DeBERTa-v3, RoBERTa)',
        'ONNX Runtime conversion & INT8 quantization for sub-5ms latency',
        'Production data pre-processing and automated drift detection',
        'Zero-dependency high-throughput REST API deployment',
      ],
      techStack: ['PyTorch', 'HuggingFace', 'ONNX Runtime', 'FastAPI', 'Scikit-Learn'],
      timeline: '2 - 4 Weeks Delivery',
      contactServiceValue: 'ML Model Fine-Tuning & Benchmarking',
      pricingAnchor: '2 - 4 Wk Sprint • Fixed Milestone Scope',
    },
  ];

  const engagementModels: EngagementModel[] = [
    {
      title: 'Architecture Audit & PoC Sprint',
      duration: '1 - 2 Weeks',
      scope: 'Deep code review of existing AI pipeline, data audit, system architecture proposal, and working benchmarked proof-of-concept.',
      bestFor: 'Companies validating an AI initiative before committing significant capital.',
      contactServiceValue: 'Architecture Audit & PoC Sprint',
    },
    {
      title: 'End-to-End Production System Build',
      duration: '3 - 6 Weeks',
      scope: 'Turnkey development: Data ingestion, vector indexing, multi-agent orchestration, FastAPI microservice, 100% automated tests, and deployment.',
      bestFor: 'Startups & engineering teams needing a production-grade AI solution launched fast.',
      contactServiceValue: 'Build Custom AI / RAG System',
    },
    {
      title: 'Fractional AI Engineering Partnership',
      duration: 'Monthly Retainer',
      scope: 'Continuous model evaluation, prompt optimization, new tool integrations, latency reduction, and monthly SLA monitoring.',
      bestFor: 'Tech companies needing senior AI leadership without full-time executive overhead.',
      contactServiceValue: 'Fractional AI Engineering Partnership',
    },
  ];

  const standardDeliverables = [
    { title: 'Production-Ready Microservices', desc: 'FastAPI / Dockerized with strict Pydantic validation & OpenAPI docs' },
    { title: '100% Automated Test Suites', desc: 'PyTest unit + async integration tests with CI coverage reports' },
    { title: 'System Architecture Schemas', desc: 'High-res data flow, state machine schemas, and ER diagrams' },
    { title: 'Deployment & Environment Runbooks', desc: 'Zero-downtime deployment instructions and secret management guidance' },
    { title: 'Post-Delivery Warranty & Handoff', desc: '14-to-30 day SLA bugfix support and 1-on-1 team training session' },
  ];

  const engineeringStandards = [
    {
      negative: 'I never deliver throwaway Jupyter notebooks',
      positive: 'Everything is packaged into clean, versioned, containerized microservices ready for staging or prod.',
    },
    {
      negative: 'I never build unconstrained agents in production',
      positive: 'Every agent workflow has strict state boundaries, recursion limits, schema validation, and fallback mechanisms.',
    },
    {
      negative: 'I never default to expensive frontier LLMs when small models work',
      positive: 'I benchmark cost vs. latency first, often saving teams significant monthly costs with fine-tuned local models.',
    },
    {
      negative: 'I never ship untested AI systems',
      positive: 'Automated regression test suites and hallucination guardrails are mandatory deliverables on every project.',
    },
  ];

  const sprintMilestones = [
    { days: 'Days 01 - 03', title: 'Discovery & Architecture Blueprint', desc: 'Data audit, constraint mapping, and formal system architecture delivery.' },
    { days: 'Days 04 - 10', title: 'Data Pipeline & Working MVP', desc: 'Core ingestion pipeline operational with live testable baseline interface.' },
    { days: 'Days 11 - 20', title: 'Core AI Logic & Model Benchmarking', desc: 'Vector index tuning, agentic state loops, and empirical accuracy benchmarking.' },
    { days: 'Days 21 - 26', title: 'Production Hardening & Test Suite', desc: 'FastAPI async microservice, Dockerization, error fallbacks, and 100% test suite.' },
    { days: 'Days 27 - 30', title: 'Deployment, Runbooks & Live Handoff', desc: 'Production server deployment, client team walkthrough, and warranty commencement.' },
  ];

  return (
    <section id="services" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            {t('services', 'tag', 'SECTION 05')}
          </span>
          <span className="text-zinc-500 font-mono text-sm">{t('services', 'code', '// COMMERCIAL ENGINEERING SERVICES')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {t('services', 'title', 'Engineering Solutions & Delivery')}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-base mt-2 max-w-2xl leading-relaxed">
              {t('services', 'subtitle', 'End-to-end AI engineering for technical leaders — verified code, reliable tests, zero production crashes.')}
            </p>
          </div>

          <button
            onClick={() => handleInquire('Build Custom AI / RAG System')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20 self-start md:self-auto"
          >
            <span>{t('services', 'inquireBtn', 'Inquire About An Engagement')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Core Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-4 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
                    {service.badge}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400 bg-zinc-800/80 px-2.5 py-1 rounded flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-cyan-400" />
                    {service.timeline}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-zinc-100 mb-2 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-3 sm:mb-5 font-sans">
                  {service.description}
                </p>

                {/* Scope & Pricing Anchor */}
                <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-emerald-400 mb-3 sm:mb-5 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{service.pricingAnchor}</span>
                </div>

                {/* Deliverables Checklist — show top 3 on mobile */}
                <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                  <span className="text-[11px] font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                    Key Deliverables:
                  </span>
                  {service.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className={`flex items-start gap-2 text-xs text-zinc-300 ${dIdx >= 3 ? 'hidden sm:flex' : ''}`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Stack Pills — hide on mobile */}
                <div className="hidden sm:flex flex-wrap gap-1.5 pt-4 border-t border-zinc-800 mb-5">
                  {service.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono text-zinc-400 bg-zinc-800/60 border border-zinc-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Inquire Button automatically preselects this service in the contact form */}
                <button
                  onClick={() => handleInquire(service.contactServiceValue)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold text-zinc-200 bg-zinc-800/90 hover:bg-zinc-700 hover:text-white border border-zinc-700 transition-all group-hover:border-cyan-500/50"
                >
                  <span>Inquire About This Solution</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 30-Day Value Delivery Sprint Timeline (Collapsible on mobile) */}
        <div className="p-4 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 mb-8 sm:mb-16 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                // Predictable Sprint Milestones
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                The 30-Day Value Delivery Sprint
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1 rounded-full self-start sm:self-auto">
                Working MVP Delivered by Day 10
              </span>
              {/* Mobile toggle button */}
              <button
                onClick={() => setIsSprintOpenMobile(!isSprintOpenMobile)}
                className="sm:hidden p-1.5 text-zinc-400 hover:text-white bg-zinc-800 rounded-lg"
                aria-label="Toggle Sprint Milestones"
              >
                {isSprintOpenMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Desktop always visible, mobile collapsible */}
          <div className={`mt-6 ${isSprintOpenMobile ? 'block' : 'hidden sm:block'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {sprintMilestones.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-cyan-500/40 transition-colors relative"
                >
                  <span className="text-xs font-mono text-cyan-400 font-bold block mb-1">
                    {m.days}
                  </span>
                  <h4 className="text-xs sm:text-sm font-semibold text-zinc-100 mb-2">
                    {m.title}
                  </h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deliverables Checklist & Manifesto (Collapsible on mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 mb-8 sm:mb-16">
          {/* Deliverables Checklist */}
          <div className="p-4 sm:p-8 rounded-2xl bg-zinc-900/50 border border-emerald-500/30">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base sm:text-lg font-bold text-zinc-100">
                What Clients Receive (Formal Handoff)
              </h3>
            </div>
            <p className="text-xs text-zinc-400 mb-4 leading-relaxed hidden sm:block">
              Every engagement concludes with formal deliverables designed for complete team ownership and zero vendor lock-in.
            </p>
            <div className="space-y-2.5 sm:space-y-3.5">
              {standardDeliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-950/80 border border-emerald-500/60 flex items-center justify-center text-xs font-bold text-emerald-400 shrink-0 mt-0.5">
                    ✓
                  </span>
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-200">{item.title}</h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5 hidden sm:block">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* "What I Don't Do" Engineering Standards Manifesto */}
          <div className="p-4 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-400" />
                <h3 className="text-base sm:text-lg font-bold text-zinc-100">
                  Engineering Standards
                </h3>
              </div>
              <button
                onClick={() => setIsManifestoOpenMobile(!isManifestoOpenMobile)}
                className="sm:hidden p-1.5 text-zinc-400 hover:text-white bg-zinc-800 rounded-lg"
                aria-label="Toggle Manifesto"
              >
                {isManifestoOpenMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-zinc-400 mb-4 leading-relaxed hidden sm:block">
              Uncompromising engineering discipline that protects your budget, operational sanity, and customer data.
            </p>

            <div className={`space-y-2.5 sm:space-y-3.5 ${isManifestoOpenMobile ? 'block' : 'hidden sm:block'}`}>
              {engineeringStandards.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-red-400 mb-1">
                    <span>✕</span>
                    <span>{item.negative}</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans pl-4 border-l border-zinc-800 hidden sm:block">
                    {item.positive}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Commercial Engagement Models */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
              // Engagement Framework
            </span>
            <h3 className="text-2xl font-bold text-zinc-100">
              Commercial Engagement Models
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-sans">
              Flexible structures tailored to where your team currently stands in its AI adoption lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {engagementModels.map((model, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded inline-block mb-2">
                    {model.duration}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-100 mb-1.5">
                    {model.title}
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed mb-3 font-sans hidden sm:block">
                    {model.scope}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-800">
                  <div className="text-[11px] font-mono text-zinc-400 mb-3 hidden sm:block">
                    <strong className="text-zinc-300">Ideal For:</strong> {model.bestFor}
                  </div>
                  <button
                    onClick={() => handleInquire(model.contactServiceValue)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-cyan-300 bg-cyan-950/40 hover:bg-cyan-950/70 border border-cyan-800/60 transition-colors"
                  >
                    <span>Discuss This Model</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
