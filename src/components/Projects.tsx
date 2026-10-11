import React, { useState } from 'react';
import { Sparkles, FolderGit2, Filter, Layers, Database, Cpu } from 'lucide-react';
import { getProjects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { InteractiveSimulator } from './InteractiveSimulator';
import { OncoRagFlow } from './OncoRagFlow';
import { NlpBenchmarkMatrix } from './NlpBenchmarkMatrix';
import { ProjectData } from '../types/project';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

export const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const { ref, isRevealed } = useIntersectionReveal();
  const allProjects = getProjects();
  const [selectedTrack, setSelectedTrack] = useState<'all' | 'ai' | 'automation'>('all');
  const [selectedTech, setSelectedTech] = useState<string>('All Tech');
  const [activeModalProject, setActiveModalProject] = useState<ProjectData | null>(null);
  const [simulatorProject, setSimulatorProject] = useState<ProjectData | null>(null);
  const [activeShowcase, setActiveShowcase] = useState<'oncorag' | 'benchmark' | 'none'>(() => {
    return typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'oncorag' : 'none';
  });

  // Deep-link hash listener: auto-open modal if landing on or navigating to #project-<id>
  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash && hash.startsWith('#project-')) {
        const targetId = hash.replace('#project-', '').trim();
        const found = allProjects.find((p) => p.id === targetId);
        if (found) {
          setActiveModalProject(found);
        }
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [allProjects]);

  // Dynamically derive tech facets with positive project counts only
  const availableFacets = React.useMemo(() => {
    const counts = new Map<string, number>();
    allProjects.forEach((p) => {
      p.techStack.forEach((t) => {
        const name = t.name.split(' ')[0]; // Normalized main name (e.g. Python, FastAPI, ChromaDB)
        counts.set(t.name, (counts.get(t.name) || 0) + 1);
        if (name !== t.name) {
          counts.set(name, (counts.get(name) || 0) + 1);
        }
      });
    });

    const candidateTechs = ['FastAPI', 'LangGraph', 'ChromaDB', 'PyTorch', 'Docker', 'Google Gemini'];
    const valid = candidateTechs.filter((tech) => {
      return allProjects.some((p) =>
        p.techStack.some((t) =>
          t.name.toLowerCase().includes(tech.toLowerCase()) ||
          t.category.toLowerCase().includes(tech.toLowerCase())
        )
      );
    });

    return ['All Tech', ...valid];
  }, [allProjects]);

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

  const handleResetFilters = () => {
    setSelectedTrack('all');
    setSelectedTech('All Tech');
  };

  return (
    <section id="projects" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative" ref={ref}>
      <div className={`journey-connector ${isRevealed ? 'is-revealed' : ''}`} />
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${isRevealed ? 'is-revealed' : ''}`}>
        {/* Section Header */}
        <div className="hidden md:flex items-center gap-3 mb-4 reveal-child">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            {t('projects', 'tag', '03')}
          </span>
          <span className="text-zinc-500 font-mono text-sm">{t('projects', 'code', '// SELECTED WORK & CASE STUDIES')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 reveal-child">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              {language === 'ar' ? 'مستودعات وأنظمة AI حقيقية للإنتاج' : 'Production AI Repositories & Systems'}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              {language === 'ar'
                ? 'تطبيقات برمجية قابلة للتحقق ومستقلة، مدعومة باختبارات مؤتمتة ومقاييس أداء دقيقة ومجهزة في حاويات Microservices.'
                : 'Decoupled, verifiable implementations with automated tests, empirical metrics, and production microservice packaging.'}
            </p>
          </div>

          {/* Primary Track Filter Pills (>=44px touch targets) */}
          <div className="flex flex-wrap items-center gap-2 bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800 self-start md:self-auto max-w-full">
            <button
              type="button"
              onClick={() => setSelectedTrack('all')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-mono font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                selectedTrack === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {language === 'ar' ? `كافة الأنظمة (${allProjects.length})` : `All Systems (${allProjects.length})`}
            </button>
            <button
              type="button"
              onClick={() => setSelectedTrack('ai')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-mono font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                selectedTrack === 'ai'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {language === 'ar' ? `RAG & ML (${allProjects.filter((p) => p.track === 'ai').length})` : `RAG & ML (${allProjects.filter((p) => p.track === 'ai').length})`}
            </button>
            <button
              type="button"
              onClick={() => setSelectedTrack('automation')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-mono font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                selectedTrack === 'automation'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {language === 'ar' ? `Agentic (${allProjects.filter((p) => p.track === 'automation').length})` : `Agentic (${allProjects.filter((p) => p.track === 'automation').length})`}
            </button>
          </div>
        </div>

        {/* Secondary Tech Stack Tag Filtering (Derived, >=44px) */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-zinc-800/80 reveal-child">
          <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5 mr-2">
            <Filter className="w-4 h-4 text-cyan-400" />
            <span>Filter Tech:</span>
          </span>
          {availableFacets.map((facet) => {
            const count =
              facet === 'All Tech'
                ? allProjects.length
                : allProjects.filter((p) =>
                    p.techStack.some((t) =>
                      t.name.toLowerCase().includes(facet.toLowerCase()) ||
                      t.category.toLowerCase().includes(facet.toLowerCase())
                    )
                  ).length;

            return (
              <button
                type="button"
                key={facet}
                onClick={() => setSelectedTech(facet)}
                aria-pressed={selectedTech === facet}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono transition-all focus-visible:ring-2 focus-visible:ring-cyan-400 ${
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

        {/* Project Cards Grid / Empty State */}
        {filteredProjects.length === 0 ? (
          <div role="status" className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-center mb-12">
            <p className="text-zinc-300 text-sm mb-4 font-mono">
              {language === 'ar'
                ? 'لا توجد مشاريع تطابق الفلتر المحدد.'
                : 'No projects found matching the selected filter criteria.'}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-mono font-semibold bg-cyan-400 text-zinc-950 hover:bg-cyan-300 transition-colors"
            >
              {language === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset All Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 reveal-child">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={(proj) => setActiveModalProject(proj)}
                onOpenSimulator={(proj) => setSimulatorProject(proj)}
              />
            ))}
          </div>
        )}

        {/* Interactive Deep-Dive Showcases Switcher */}
        <div className="mt-8 pt-8 border-t border-zinc-800/80 reveal-child">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                // ARCHITECTURAL BLUEPRINTS
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-100">
                Deep-Dive Visual Systems Telemetry
              </h3>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-zinc-900/90 p-1.5 rounded-xl border border-zinc-800 self-start sm:self-auto">
              <button
                onClick={() => setActiveShowcase(activeShowcase === 'oncorag' ? 'none' : 'oncorag')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                  activeShowcase === 'oncorag'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                <span>OncoRAG Retrieval Flow</span>
              </button>

              <button
                onClick={() => setActiveShowcase(activeShowcase === 'benchmark' ? 'none' : 'benchmark')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                  activeShowcase === 'benchmark'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>19-Model NLP Benchmark</span>
              </button>
            </div>
          </div>

          {activeShowcase === 'oncorag' && <OncoRagFlow />}
          {activeShowcase === 'benchmark' && <NlpBenchmarkMatrix />}
        </div>

        {/* GitHub Footnote Card */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="p-3 rounded-xl bg-zinc-800/60 border border-zinc-700/60 text-cyan-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-200">Inspect raw source code and test runners</h4>
              <p className="text-xs text-zinc-400 font-sans">All repositories include full commit histories, PyTests, and Docker configurations.</p>
            </div>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-medium text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors self-stretch sm:self-auto justify-center"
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

      {/* Interactive Simulator Modal */}
      <InteractiveSimulator
        project={simulatorProject}
        isOpen={Boolean(simulatorProject)}
        onClose={() => setSimulatorProject(null)}
      />
    </section>
  );
};

export default Projects;
