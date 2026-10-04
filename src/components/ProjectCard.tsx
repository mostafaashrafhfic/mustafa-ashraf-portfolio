import React from 'react';
import { Github, ArrowUpRight, CheckCircle2, FileCode, Layers } from 'lucide-react';
import { ProjectData } from '../types/project';

interface ProjectCardProps {
  project: ProjectData;
  onOpenCaseStudy: (project: ProjectData) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy }) => {
  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 relative overflow-hidden group">
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Project Screenshot Thumbnail Banner */}
        {project.media?.thumbnail && (
          <div
            onClick={() => onOpenCaseStudy(project)}
            className="cursor-pointer relative aspect-video w-full rounded-xl overflow-hidden mb-5 border border-zinc-800/80 bg-zinc-900 group/img shadow-md"
          >
            <img
              src={project.media.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover object-top filter contrast-105 group-hover/img:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60 group-hover/img:opacity-30 transition-opacity" />
            <div className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded bg-zinc-900/90 backdrop-blur-md border border-zinc-700/80 text-[10px] font-mono text-cyan-300 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center gap-1">
              <span>Inspect UI</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </div>
        )}

        {/* Category & Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded-md">
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-2.5 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              <span>{project.status}</span>
            </span>
            <span className="text-xs font-mono text-zinc-500">{project.role}</span>
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors mb-3">
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="text-sm text-zinc-300 leading-relaxed mb-6">
          {project.tagline}
        </p>

        {/* Real Empirical Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">{metric.label}</span>
              <span className="text-lg font-bold font-mono text-zinc-100 text-cyan-300">{metric.value}</span>
              <span className="text-[10px] text-zinc-400 line-clamp-1">{metric.context}</span>
            </div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <div className="mb-6">
          <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">Technologies Used</span>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="text-xs font-mono px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-cyan-500/60 transition-colors"
        >
          <Github className="w-4 h-4 text-cyan-400" />
          <span>View on GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
        </a>

        <button
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-800/60 transition-colors"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Architecture & Case Study</span>
        </button>
      </div>
    </div>
  );
};
