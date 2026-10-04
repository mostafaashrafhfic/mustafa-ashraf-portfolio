import React, { useEffect } from 'react';
import { X, Github, ArrowUpRight, CheckCircle2, ShieldCheck, Layers, GitBranch } from 'lucide-react';
import { ProjectData } from '../types/project';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Content */}
      <div className="relative z-10 w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col my-8">
        {/* Modal Header */}
        <div className="p-6 border-b border-zinc-800 flex items-start justify-between gap-4 bg-zinc-900/60 sticky top-0 z-20 backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/70 border border-cyan-800/80 px-2.5 py-0.5 rounded">
                {project.category}
              </span>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {project.status}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100">
              {project.title}
            </h2>
            <p className="text-xs font-mono text-zinc-400 mt-1">
              Role: {project.role} • Timeline: {project.timeline}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Case Study Modal"
            className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-zinc-300">
          {/* Executive Overview */}
          <div>
            <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">Executive Overview</h3>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-200">
              {project.tagline}
            </p>
          </div>

          {/* Key Metrics */}
          <div>
            <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">Empirical Benchmarks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <span className="text-xs font-mono text-zinc-400 block mb-1">{m.label}</span>
                  <span className="text-2xl font-bold font-mono text-cyan-300 block mb-1">{m.value}</span>
                  <span className="text-xs text-zinc-400">{m.context}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Problem & Solution (P-S-A-M) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2 font-semibold">
                01. The Problem
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-2 font-semibold">
                02. Engineering Solution
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Pipeline Steps (Architecture Flow) */}
          {project.caseStudy.pipelineSteps && project.caseStudy.pipelineSteps.length > 0 && (
            <div>
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Architecture Pipeline Flow</span>
              </h3>
              <div className="space-y-3">
                {project.caseStudy.pipelineSteps.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex items-start gap-4"
                  >
                    <span className="w-7 h-7 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-mono font-bold text-cyan-400 shrink-0 mt-0.5">
                      {step.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200 mb-1">{step.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* System Interface & Verification Gallery */}
          {project.media?.screenshots && project.media.screenshots.length > 0 && (
            <div>
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>System Interface & Telemetry Gallery ({project.media.screenshots.length} Screenshots)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.media.screenshots.map((imgSrc, sIdx) => (
                  <a
                    key={sIdx}
                    href={imgSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/shot relative aspect-video rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-900 block shadow-md hover:border-cyan-500/50 transition-colors"
                  >
                    <img
                      src={imgSrc}
                      alt={`${project.title} screenshot ${sIdx + 1}`}
                      className="w-full h-full object-cover object-top group-hover/shot:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover/shot:opacity-100 transition-opacity flex items-end justify-between p-3">
                      <span className="text-[11px] font-mono text-zinc-200">View Full Size</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Matrix */}
          <div>
            <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">System Stack Components</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono flex items-center gap-2"
                >
                  <span className="text-zinc-200 font-semibold">{tech.name}</span>
                  <span className="text-zinc-500">•</span>
                  <span className="text-cyan-400/80">{tech.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer with Direct Link */}
        <div className="p-6 border-t border-zinc-800 bg-zinc-900/80 flex flex-wrap items-center justify-between gap-4 sticky bottom-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <GitBranch className="w-4 h-4 text-cyan-400" />
            <span>Official GitHub Repository:</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Close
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
  );
};
