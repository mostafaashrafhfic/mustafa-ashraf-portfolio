import React, { useState } from 'react';
import {
  GraduationCap,
  Award,
  ShieldCheck,
  Cpu,
  Github,
  GitCommit,
  CheckCircle2,
  Code2,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export const About: React.FC = () => {
  const [showAllMatrix, setShowAllMatrix] = useState(false);

  const hackathons = [
    {
      title: 'Information Technology Institute (ITI)',
      track: 'Intensive 3-Month AI & ML Track',
      desc: 'Selected for intensive competitive fellowship focused on deep learning, transformer architectures, and production ML pipelines.',
      badge: 'Certified Graduate',
    },
    {
      title: 'Orange Digital Center (ODC)',
      track: 'Innovation Hackathon Finalist',
      desc: 'Engineered computer vision and multimodal agent prototype under a 48-hour competitive sprint deadline.',
      badge: 'Hackathon Finalist',
    },
    {
      title: 'CREATIVA Innovation Hub',
      track: 'Applied AI & Systems Incubation',
      desc: 'Advanced training in containerized microservice architectures, enterprise cloud deployments, and AI ethics.',
      badge: 'Verified Program',
    },
  ];

  const productionProofMatrix = [
    {
      domain: 'RAG Systems',
      level: 'Production-Hardened',
      artifact: 'OncoRAG Ultra: Hybrid dense/sparse retrieval with clinical oncology guardrails & local ChromaDB',
      badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-700/60',
    },
    {
      domain: 'Multi-Agent Systems',
      level: 'Production-Hardened',
      artifact: 'Chef AI Pro: LangGraph cyclical state machine with 48/48 automated tests & AbortController handling',
      badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-700/60',
    },
    {
      domain: 'NLP Benchmarking',
      level: 'Research-Grade',
      artifact: '19-Model Architecture Matrix: 23,486 reviews evaluated, DeBERTa-v3 fine-tuned & ONNX quantized',
      badgeColor: 'text-purple-400 bg-purple-950/60 border-purple-700/60',
    },
    {
      domain: 'API & Microservices',
      level: 'Production-Hardened',
      artifact: 'FastAPI async microservices, strict Pydantic validation schemas, and Docker containerization',
      badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-700/60',
    },
    {
      domain: 'Clinical AI Safety',
      level: 'Domain Specialized',
      artifact: 'AJCC 4-factor TNM staging math calibration & 100% citation grounding to prevent hallucination',
      badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-700/60',
    },
  ];

  return (
    <section id="about" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 08
          </span>
          <span className="text-zinc-500 font-mono text-sm">// THE ENGINEERING NARRATIVE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight mb-12">
          Engineering Mindset: Systems, Data Integrity & Proof of Work
        </h2>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Profile Card & Credentials (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel rounded-2xl p-6 border border-zinc-800/80 relative overflow-hidden group">
              {/* Profile Image with subtle high-tech chamfered border */}
              <div className="relative aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden mb-6 border border-zinc-700/80 shadow-2xl p-1 bg-gradient-to-br from-cyan-500/20 via-zinc-800 to-zinc-900">
                <picture>
                  <source srcSet="/assets/02_profile/profile-main.webp" type="image/webp" />
                  <img
                    src="/assets/02_profile/profile-main.jpg"
                    alt="Mustafa Ashraf"
                    width="280"
                    height="280"
                    className="w-full h-full object-cover object-top rounded-xl filter contrast-105 group-hover:scale-102 transition-all duration-500"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-300 bg-zinc-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-zinc-700/60">
                  <span>Mustafa Ashraf</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Available Q4
                  </span>
                </div>
              </div>

              {/* Quick Academic & Base Info */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-cyan-400 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Academic Foundation</h3>
                    <p className="text-sm font-semibold text-zinc-200">{PERSONAL_INFO.education.degree}</p>
                    <p className="text-xs text-zinc-400 font-sans">{PERSONAL_INFO.education.institution} • {PERSONAL_INFO.education.graduation}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-cyan-400 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Professional Location</h3>
                    <p className="text-sm font-semibold text-zinc-200">Cairo, Egypt</p>
                    <p className="text-xs text-zinc-400 font-sans">Available for On-site & Global Remote Collaborations</p>
                  </div>
                </div>

                {/* Human Voice Note */}
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-xs text-zinc-400 font-sans leading-relaxed italic">
                  "{PERSONAL_INFO.humanTouch}"
                </div>

                {/* Live GitHub Activity Indicator */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-300 hover:text-cyan-300 transition-colors group/pulse"
                  title="View Mustafa Ashraf on GitHub"
                >
                  <div className="flex items-center gap-2">
                    <GitCommit className="w-4 h-4 text-emerald-400" />
                    <span>GitHub Commit Pulse:</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                      100+ Commits / 90 Days
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover/pulse:text-cyan-400 transition-colors" />
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Detailed Philosophy & Hackathons (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Engineering Manifesto */}
            <div className="space-y-4 text-zinc-300 text-base leading-relaxed font-sans">
              <p>
                As an AI and Machine Learning Engineer, my focus centers on the transition from experimental notebooks to reproducible, scalable systems. Rather than treating deep learning models as isolated black boxes, I design the entire lifecycle: high-throughput data extraction, deterministic validations, hybrid vector retrieval, and low-latency inference pipelines.
              </p>
              <p className="text-zinc-400">
                In my clinical oncology platform (<span className="text-zinc-200 font-medium">OncoRAG Ultra</span>), I engineered deterministic 4-factor risk scorers to prevent clinical hallucination. In <span className="text-zinc-200 font-medium">Chef AI Pro 2.0</span>, I structured autonomous agent state machines with LangGraph backed by 48 passing tests and immediate abort controls. In <span className="text-zinc-200 font-medium">Women's Clothing Sentiment</span>, I rigorously evaluated 19 distinct model architectures on 23,000+ reviews before selecting calibrated endpoints.
              </p>
            </div>

            {/* Core Values Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>DATA-FIRST ARCHITECTURE</span>
                </div>
                <h4 className="text-sm font-semibold text-zinc-100 mb-1">Clean Embeddings & Layout Chunking</h4>
                <p className="text-xs text-zinc-400 font-sans">
                  RAG performance is dictated by preprocessing quality. I prioritize layout-aware text chunking and metadata enrichment.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>EMPIRICAL VALIDATION</span>
                </div>
                <h4 className="text-sm font-semibold text-zinc-100 mb-1">Calibrated Probabilities & Tests</h4>
                <p className="text-xs text-zinc-400 font-sans">
                  Avoiding vanity metrics. Every system includes automated unit/integration suites and calibrated probability distributions.
                </p>
              </div>
            </div>

            {/* Verified Hackathon & Training Badges */}
            <div>
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Verified Programs & Technical Fellowships</span>
              </h3>
              <div className="space-y-3">
                {hackathons.map((h, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="text-xs sm:text-sm font-semibold text-zinc-200">{h.title}</h4>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-1.5 py-0.2 rounded">
                          {h.badge}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-zinc-400 mb-1">{h.track}</p>
                      <p className="text-xs text-zinc-400 font-sans leading-relaxed">{h.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Depth-Over-Breadth Production Proof Matrix */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-800">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                // Verifiable Competence
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                Depth-Over-Breadth Production Proof Matrix
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-400 bg-zinc-950 px-3 py-1 rounded-full border border-zinc-800 self-start sm:self-auto">
              Zero keyword stuffing • Verifiable repositories
            </span>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto pb-2">
            <table className="w-full text-left text-xs font-mono min-w-[540px]">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 pb-2">
                  <th className="py-2.5 pr-4 font-semibold uppercase tracking-wider text-[11px]">Technology Domain</th>
                  <th className="py-2.5 px-4 font-semibold uppercase tracking-wider text-[11px]">Engineering Depth</th>
                  <th className="py-2.5 pl-4 font-semibold uppercase tracking-wider text-[11px]">Production Proof Artifact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 font-sans">
                {productionProofMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="py-3.5 pr-4 font-bold text-zinc-100 font-mono whitespace-nowrap">
                      {row.domain}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${row.badgeColor}`}>
                        {row.level}
                      </span>
                    </td>
                    <td className="py-3.5 pl-4 text-zinc-300 text-xs leading-relaxed">
                      {row.artifact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (Zero Horizontal Scroll on 360px-430px) */}
          <div className="md:hidden space-y-3">
            {(showAllMatrix ? productionProofMatrix : productionProofMatrix.slice(0, 3)).map((row, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/90 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-sm text-zinc-100">{row.domain}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${row.badgeColor}`}>
                    {row.level}
                  </span>
                </div>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                  {row.artifact}
                </p>
              </div>
            ))}
            {productionProofMatrix.length > 3 && (
              <button
                onClick={() => setShowAllMatrix(!showAllMatrix)}
                className="w-full py-2.5 px-4 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800/70 text-xs font-mono text-cyan-400 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{showAllMatrix ? 'Show Top 3 Domains ↑' : `View Full Proof Matrix (${productionProofMatrix.length - 3} More) ↓`}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
