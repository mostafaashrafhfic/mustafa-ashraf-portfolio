import React, { useState } from 'react';
import { Sparkles, Github, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { getProjects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { ProjectData } from '../types/project';
import { PERSONAL_INFO } from '../data/personal';

export const Projects: React.FC = () => {
  const allProjects = getProjects();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'ai' | 'automation'>('all');
  const [activeModalProject, setActiveModalProject] = useState<ProjectData | null>(null);

  const filteredProjects = allProjects.filter((p) => {
    if (selectedFilter === 'all') return true;
    return p.track === selectedFilter;
  });

  return (
    <section id="projects" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 04
          </span>
          <span className="text-zinc-500 font-mono text-sm">// SELECTED WORK & CASE STUDIES</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              Production AI Repositories & Systems
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Verified implementations hosted on GitHub. Source code is decoupled into official repositories for maximum build speed and maintainability.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-zinc-900/80 p-1.5 rounded-xl border border-zinc-800 self-start md:self-auto">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All Projects ({allProjects.length})
            </button>
            <button
              onClick={() => setSelectedFilter('ai')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                selectedFilter === 'ai'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              RAG & ML ({allProjects.filter((p) => p.track === 'ai').length})
            </button>
            <button
              onClick={() => setSelectedFilter('automation')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                selectedFilter === 'automation'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Agentic Track ({allProjects.filter((p) => p.track === 'automation').length})
            </button>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={(proj) => setActiveModalProject(proj)}
            />
          ))}
        </div>

        {/* GitHub Footnote Card */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="p-3 rounded-xl bg-zinc-800/60 border border-zinc-700/60 text-cyan-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-200">Want to inspect raw commits and pipelines?</h4>
              <p className="text-xs text-zinc-400">Browse all repositories, branches, and unit tests directly on GitHub.</p>
            </div>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors"
          >
            <Github className="w-4 h-4 text-cyan-400" />
            <span>github.com/mostafaashrafhfic</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
