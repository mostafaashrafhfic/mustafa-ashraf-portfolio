import React, { useState } from 'react';
import { Sparkles, FolderGit2, Filter } from 'lucide-react';
import { getProjects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { InteractiveSimulator } from './InteractiveSimulator';
import { RoiCalculator } from './RoiCalculator';
import { ProjectData } from '../types/project';
import { PERSONAL_INFO } from '../data/personal';

export const Projects: React.FC = () => {
  const allProjects = getProjects();
  const [selectedTrack, setSelectedTrack] = useState<'all' | 'ai' | 'automation'>('all');
  const [selectedTech, setSelectedTech] = useState<string>('All Tech');
  const [activeModalProject, setActiveModalProject] = useState<ProjectData | null>(null);
  const [simulatorProject, setSimulatorProject] = useState<ProjectData | null>(null);

  // Available facet technologies
  const techFacets = [
    'All Tech',
    'FastAPI',
    'LangGraph',
    'ChromaDB',
    'PyTorch',
    'Gemini Vision',
    'Docker',
  ];

  const filteredProjects = allProjects.filter((p) => {
    // Track filter
    if (selectedTrack !== 'all' && p.track !== selectedTrack) return false;

    // Tech facet filter
    if (selectedTech !== 'All Tech') {
      const hasTech = p.techStack.some((t) =>
        t.name.toLowerCase().includes(selectedTech.toLowerCase()) ||
        t.category.toLowerCase().includes(selectedTech.toLowerCase())
      );
      if (!hasTech) return false;
    }

    return true;
  });

  return (
    <section id="projects" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 05
          </span>
          <span className="text-zinc-500 font-mono text-sm">// SELECTED WORK & CASE STUDIES</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              Production AI Repositories & Systems
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              Verified implementations hosted on GitHub. Source code is decoupled into official repositories for maximum build speed and maintainability.
            </p>
          </div>

          {/* Primary Track Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 bg-zinc-900/80 p-1.5 rounded-xl border border-zinc-800 self-start md:self-auto max-w-full">
            <button
              onClick={() => setSelectedTrack('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                selectedTrack === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All Tracks ({allProjects.length})
            </button>
            <button
              onClick={() => setSelectedTrack('ai')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                selectedTrack === 'ai'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              RAG & ML ({allProjects.filter((p) => p.track === 'ai').length})
            </button>
            <button
              onClick={() => setSelectedTrack('automation')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                selectedTrack === 'automation'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Agentic Track ({allProjects.filter((p) => p.track === 'automation').length})
            </button>
          </div>
        </div>

        {/* Secondary Tech Stack Tag Filtering (IMP-11) */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-zinc-800/80">
          <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <span>Filter Tech Stack:</span>
          </span>
          {techFacets.map((facet) => {
            const count =
              facet === 'All Tech'
                ? allProjects.length
                : allProjects.filter((p) =>
                    p.techStack.some((t) =>
                      t.name.toLowerCase().includes(facet.toLowerCase())
                    )
                  ).length;

            return (
              <button
                key={facet}
                onClick={() => setSelectedTech(facet)}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  selectedTech === facet
                    ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-bold'
                    : 'bg-zinc-900/60 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {facet} <span className="opacity-60 text-[10px]">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={(proj) => setActiveModalProject(proj)}
              onOpenSimulator={(proj) => setSimulatorProject(proj)}
            />
          ))}
        </div>

        {/* Interactive AI ROI Calculator Widget (IMP-40) */}
        <RoiCalculator />

        {/* GitHub Footnote Card */}
        <div className="mt-8 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="p-3 rounded-xl bg-zinc-800/60 border border-zinc-700/60 text-cyan-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-200">Want to inspect raw commits and pipelines?</h4>
              <p className="text-xs text-zinc-400 font-sans">Browse all repositories, branches, and unit tests directly on GitHub.</p>
            </div>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-medium text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors"
          >
            <span>GitHub Profile</span>
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />

      {/* Interactive Simulator Modal (IMP-12) */}
      <InteractiveSimulator
        project={simulatorProject}
        isOpen={Boolean(simulatorProject)}
        onClose={() => setSimulatorProject(null)}
      />
    </section>
  );
};
