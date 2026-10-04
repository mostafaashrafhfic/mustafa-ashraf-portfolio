import React from 'react';
import { GraduationCap, Award, ShieldCheck, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 02
          </span>
          <span className="text-zinc-500 font-mono text-sm">// THE ENGINEERING NARRATIVE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight mb-12">
          Engineering Mindset: Systems, Data Integrity & Proof of Work
        </h2>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Profile Card & Credentials (4 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel rounded-2xl p-6 border border-zinc-800/80 relative overflow-hidden group">
              {/* Profile Image with subtle high-tech border */}
              <div className="relative aspect-square max-w-[280px] mx-auto rounded-xl overflow-hidden mb-6 border border-zinc-700/60 shadow-2xl">
                <img
                  src="/assets/02_profile/profile-main.jpg"
                  alt="Mustafa Ashraf"
                  className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-300 bg-zinc-900/90 backdrop-blur-md px-2.5 py-1 rounded border border-zinc-700/60">
                  <span>AI Engineer</span>
                  <span className="text-emerald-400">● Open for Roles</span>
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
                    <p className="text-xs text-zinc-400">{PERSONAL_INFO.education.institution} • {PERSONAL_INFO.education.graduation}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-cyan-400 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Professional Location</h3>
                    <p className="text-sm font-semibold text-zinc-200">Cairo, Egypt</p>
                    <p className="text-xs text-zinc-400">Available for On-site & Global Remote Collaborations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Philosophy & Hackathons (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Engineering Manifesto */}
            <div className="space-y-4 text-zinc-300 text-base leading-relaxed">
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
                <p className="text-xs text-zinc-400">
                  RAG performance is dictated by preprocessing quality. I prioritize layout-aware text chunking and metadata enrichment.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>EMPIRICAL VALIDATION</span>
                </div>
                <h4 className="text-sm font-semibold text-zinc-100 mb-1">Calibrated Probabilities & Tests</h4>
                <p className="text-xs text-zinc-400">
                  Avoiding vanity metrics. Every system includes automated unit/integration suites and calibrated probability distributions.
                </p>
              </div>
            </div>

            {/* Training & Hackathons Showcase */}
            <div>
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Verified Training & Hackathons</span>
              </h3>
              <div className="space-y-3">
                {PERSONAL_INFO.hackathons.map((hackathon, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <span className="text-sm font-semibold text-zinc-200">{hackathon.name}</span>
                      <span className="text-xs font-mono text-cyan-400/90">{hackathon.issuer}</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-normal">{hackathon.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
