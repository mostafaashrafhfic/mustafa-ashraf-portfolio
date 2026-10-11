import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, Github, ArrowUpRight, CheckCircle2, Layers, Play, Sparkles } from 'lucide-react';
import { ProjectData } from '../types/project';

interface ProjectCardProps {
  project: ProjectData;
  onOpenCaseStudy: (project: ProjectData) => void;
  onOpenSimulator?: (project: ProjectData) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenCaseStudy,
  onOpenSimulator,
}) => {
  const { language } = useLanguage();
  // Determine scope bar signals per project
  const getScopeMeta = () => {
    if (project.id === 'oncorag') {
      return { scale: 'ENTERPRISE RAG', tests: 'NCCN GUIDELINES', pipeline: '4-STAGE HYBRID', isFlagship: true };
    }
    if (project.id === 'chef-ai-pro' || project.id === 'chef_ai') {
      return { scale: 'MULTI-AGENT', tests: '48/48 TESTS (100%)', pipeline: 'LANGGRAPH CYCLICAL', isFlagship: false };
    }
    return { scale: 'ML BENCHMARK', tests: '19 ARCHITECTURES', pipeline: '23K+ DATASET', isFlagship: false };
  };

  const scope = getScopeMeta();
  const [isExpanded, setIsExpanded] = useState(false);


  return (
    <div
      className={`glass-panel rounded-2xl flex flex-col justify-between border transition-all duration-300 relative overflow-hidden group shadow-xl active:scale-[0.985] ${
        scope.isFlagship
          ? 'border-cyan-500/40 ring-1 ring-cyan-500/20 lg:hover:border-cyan-400/60'
          : 'border-zinc-800/90 border-t-zinc-700/50 lg:hover:border-cyan-500/40'
      }`}
    >
      {/* Top System Scope Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono px-4 py-2 bg-zinc-950/85 border-b border-zinc-800/80 text-zinc-400">
        <div className="flex items-center gap-2">
          {scope.isFlagship && (
            <span className="text-[9px] font-mono font-bold text-cyan-300 bg-cyan-950/90 border border-cyan-800/80 px-1.5 py-0.2 rounded uppercase">
              FLAGSHIP
            </span>
          )}
          <span>SCALE: <strong className="text-zinc-200">{scope.scale}</strong></span>
        </div>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <strong className="text-emerald-400 font-semibold">{scope.tests}</strong>
        </span>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        {/* 1. IMAGE: Prominent Thumbnail Layer */}
        {project.media?.thumbnail && (
          <div
            onClick={() => onOpenCaseStudy(project)}
            className="cursor-pointer relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-5 border border-zinc-800/90 bg-zinc-900 group/img shadow-md"
          >
            <img
              src={project.media.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover object-top filter contrast-[1.03] lg:group-hover/img:scale-[1.03] transition-transform duration-[400ms]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/20 to-transparent opacity-60 group-hover/img:opacity-30 transition-opacity" />

            <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-zinc-950/85 backdrop-blur-md border border-zinc-800/90 text-[10px] font-mono text-cyan-300 flex items-center gap-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>{scope.pipeline}</span>
            </div>

            <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-zinc-950/85 backdrop-blur-md border border-zinc-800/90 text-[10px] font-mono text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>{project.status}</span>
            </div>

            <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-zinc-900/95 backdrop-blur-md border border-zinc-700/80 text-[11px] font-mono text-cyan-300 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center gap-1 shadow-lg">
              <span>View Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        )}

        {/* 2. PROJECT NAME */}
        <div className="mb-2">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded">
              {project.category}
            </span>
          </div>
          <h3
            onClick={() => onOpenCaseStudy(project)}
            className="text-lg sm:text-xl font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors cursor-pointer leading-snug"
          >
            {project.title}
          </h3>
        </div>

        {/* 3. VALUE / IMPACT */}
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4 font-sans line-clamp-2">
          {project.tagline}
        </p>

        {/* Empirical Benchmarks Strip - responsive 1-col on mobile, 3-col on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-zinc-950/80 border border-zinc-800/80 mb-4">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col text-left min-w-0">
              <span className="text-[10px] sm:text-[9px] font-mono text-zinc-400 uppercase tracking-wider">{metric.label}</span>
              <span className="text-xs sm:text-sm font-bold font-mono text-cyan-300 break-words">{metric.value}</span>
              <span className="text-[10px] sm:text-[9px] text-zinc-400 font-sans leading-tight mt-0.5">{metric.context}</span>
            </div>
          ))}
        </div>

        {/* 4. TECHNOLOGY */}
        <div className="mt-auto pt-1 mb-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
              >
                {tech.name}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900/60 border border-zinc-800/60 text-zinc-400">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 5. VIEW PROJECT / ACTIONS (Standardized >= 44px Touch Targets) */}
      <div className="flex flex-col border-t border-zinc-800/80 bg-zinc-950/80">
        <div className="p-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400"
              title="Inspect GitHub Repository"
              aria-label={`Inspect GitHub Repository for ${project.title}`}
            >
              <Github className="w-4 h-4 text-cyan-400" />
              <span>Repo</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
            </a>

            {onOpenSimulator && (
              <button
                type="button"
                onClick={() => onOpenSimulator(project)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono text-emerald-300 hover:text-emerald-200 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-800/60 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
                title="Test Live Pipeline Simulation"
                aria-label={`Test Live Pipeline Simulation for ${project.title}`}
              >
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>Sim</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-sm shadow-cyan-500/20 active:scale-95 focus-visible:ring-2 focus-visible:ring-cyan-300"
            aria-label={`View Case Study for ${project.title}`}
          >
            <Layers className="w-4 h-4 text-zinc-950" />
            <span>Case Study</span>
          </button>
        </div>
        
        {/* Mobile Expansion Toggle (>= 44px) */}
        <div className="px-4 pb-4">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            className="w-full min-h-[44px] flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/90 active:scale-[0.985] transition-all focus-visible:ring-2 focus-visible:ring-cyan-400 text-left"
          >
            <span className="text-[12px] font-mono text-cyan-400/90 font-medium">
              {language === 'ar' ? 'استكشف كيف يعمل هذا المشروع' : 'Explore how this project works'}
            </span>
            <div className="p-1.5 rounded-full bg-zinc-950 border border-zinc-800">
              <ChevronDown className={`w-3.5 h-3.5 text-cyan-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </div>
          </button>
        </div>
        
        {/* Expanded Inline Details */}
        {isExpanded && (
          <div className="px-4 pb-4 border-t border-zinc-800/60 pt-4 animate-fadeIn space-y-4">
            {project.caseStudy?.problem && (
              <div>
                <strong className="block text-xs font-mono text-amber-400 mb-1 uppercase">{language === 'ar' ? 'المشكلة' : 'The Problem'}</strong>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed">{project.caseStudy?.problem}</p>
              </div>
            )}
            {project.caseStudy?.solution && (
              <div>
                <strong className="block text-xs font-mono text-emerald-400 mb-1 uppercase">{language === 'ar' ? 'الحل' : 'The Solution'}</strong>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed">{project.caseStudy?.solution}</p>
              </div>
            )}
            
            {project.techStack && (
              <div>
                <strong className="block text-xs font-mono text-cyan-400 mb-2 uppercase">{language === 'ar' ? 'البنية التقنية' : 'Architecture & Tech'}</strong>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400">
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
