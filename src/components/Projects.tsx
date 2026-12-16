// Section 2 — Rule-of-3 Spotlight Trio + Expandable Complete Engineering Arsenal Drawer (11+ Production Systems).

import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Compass,
  FolderGit2,
  Layers,
  RotateCcw,
  Search,
  ArrowUpRight,
} from 'lucide-react';
import { getProjects, getProjectsForLens } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { InteractiveSimulator } from './InteractiveSimulator';
import { ProjectData } from '../types/project';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

type ArsenalDomainFilter =
  | 'all'
  | 'ai-rag'
  | 'agents'
  | 'automation'
  | 'ml'
  | 'apps'
  | 'media';

const LEGACY_HASH_SLUGS: Record<string, string> = {
  chef_ai: 'chef-ai-pro',
  'womens-clothing-sentiment': 'sentiment-onnx',
  womens_clothing_sentiment: 'sentiment-onnx',
};

export const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config, activeLens, navigateToLens } = usePortfolioConfig();
  const { ref, isRevealed } = useIntersectionReveal();

  const allProjects = useMemo(() => getProjects(language, config), [language, config]);

  // Exact 3 Spotlight Projects resolved dynamically from activeLens.slugs
  const spotlightTrio = useMemo(
    () =>
      getProjectsForLens(
        activeLens.slugs && activeLens.slugs.length > 0 ? activeLens.slugs : activeLens.id,
        language,
        config,
        3
      ),
    [activeLens.id, activeLens.slugs, language, config]
  );

  const [isArsenalOpen, setIsArsenalOpen] = useState(false);
  const [arsenalDomain, setArsenalDomain] = useState<ArsenalDomainFilter>('all');
  const [arsenalQuery, setArsenalQuery] = useState('');
  const [activeModalSlug, setActiveModalSlug] = useState<string | null>(null);
  const [simulatorSlug, setSimulatorSlug] = useState<string | null>(null);

  const activeModalProject = useMemo(
    () =>
      activeModalSlug
        ? allProjects.find((p) => p.slug === activeModalSlug || p.id === activeModalSlug) || null
        : null,
    [activeModalSlug, allProjects]
  );

  const simulatorProject = useMemo(
    () =>
      simulatorSlug
        ? allProjects.find((p) => p.slug === simulatorSlug || p.id === simulatorSlug) || null
        : null,
    [simulatorSlug, allProjects]
  );

  // Deep-link hash listener (#project-<slug> & #arsenal)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      if (hash === '#arsenal') {
        setIsArsenalOpen(true);
        return;
      }
      if (hash.startsWith('#project-')) {
        const rawTarget = hash.replace('#project-', '').trim().toLowerCase();
        const normalizedTarget = LEGACY_HASH_SLUGS[rawTarget] || rawTarget;
        const found = allProjects.find(
          (p) =>
            p.slug.toLowerCase() === normalizedTarget ||
            p.id.toLowerCase() === normalizedTarget
        );
        if (found) {
          setActiveModalSlug(found.slug);
        }
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [allProjects]);

  const domainPills: Array<{
    id: ArsenalDomainFilter;
    labelEn: string;
    labelAr: string;
    match: (p: ProjectData) => boolean;
  }> = useMemo(
    () => [
      {
        id: 'all',
        labelEn: 'All',
        labelAr: 'الكل',
        match: () => true,
      },
      {
        id: 'ai-rag',
        labelEn: 'AI & RAG',
        labelAr: 'AI وRAG',
        match: (p) =>
          Boolean(p.lenses?.some((l) => l === 'ai' || l === 'rag')) ||
          p.category.toLowerCase().includes('rag'),
      },
      {
        id: 'agents',
        labelEn: 'Agents & MCP',
        labelAr: 'الوكلاء وMCP',
        match: (p) =>
          Boolean(p.lenses?.some((l) => l === 'agents' || l === 'infra')) ||
          p.category.toLowerCase().includes('agent') ||
          p.category.toLowerCase().includes('mcp'),
      },
      {
        id: 'automation',
        labelEn: 'Automation',
        labelAr: 'الأتمتة',
        match: (p) =>
          Boolean(p.lenses?.some((l) => l === 'automation')) || p.track === 'automation',
      },
      {
        id: 'ml',
        labelEn: 'ML & Data',
        labelAr: 'تعلّم الآلة والبيانات',
        match: (p) => Boolean(p.lenses?.some((l) => l === 'ml' || l === 'data')),
      },
      {
        id: 'apps',
        labelEn: 'Apps',
        labelAr: 'التطبيقات',
        match: (p) => Boolean(p.lenses?.some((l) => l === 'apps')),
      },
      {
        id: 'media',
        labelEn: 'Media',
        labelAr: 'الميديا',
        match: (p) => Boolean(p.lenses?.some((l) => l === 'media')),
      },
    ],
    []
  );

  const filteredArsenal = useMemo(() => {
    const activePill = domainPills.find((d) => d.id === arsenalDomain) || domainPills[0];
    const q = arsenalQuery.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (!activePill.match(p)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.techStack.some((tech) => tech.name.toLowerCase().includes(q))
      );
    });
  }, [allProjects, arsenalDomain, arsenalQuery, domainPills]);

  const totalCount = allProjects.length;

  return (
    <section
      id="projects-legacy-wrapper"
      className="py-16 sm:py-22 bg-zinc-950 border-t border-zinc-900 relative"
      ref={ref}
    >
      {/* Legacy anchor alias so #projects links land smoothly */}
      <div id="projects" className="absolute -top-20" aria-hidden="true" />

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${
          isRevealed ? 'is-revealed' : ''
        }`}
      >
        {/* Section Header + Active Lens Status */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10 reveal-child text-start">
          <div>
            <h2 className="heading-section font-bold text-zinc-100">
              {t('projects', 'title', isAr ? 'أنظمة إنتاجية مختارة قابلة للتحقق' : 'Selected Production Systems')}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed font-sans">
              {t('projects', 'subtitle')}
            </p>
          </div>

          {/* Active Lens Context Pill */}
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs font-mono self-start lg:self-auto">
            <Compass className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="text-zinc-400">{isAr ? 'العدسة النشطة:' : 'Active Lens:'}</span>
            <strong className="text-cyan-300 font-semibold">
              {isAr ? activeLens.labelAr : activeLens.labelEn}
            </strong>
            <span
              dir="ltr"
              className="ltr-isolate text-[11px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800"
            >
              3 / {totalCount}
            </span>
            {(activeLens.id !== 'flagship' || activeLens.isCustomDealRoom) && (
              <button
                type="button"
                onClick={() => navigateToLens('flagship', { forClient: null })}
                className="ms-1 text-[11px] text-zinc-400 hover:text-cyan-300 inline-flex items-center gap-1 transition-colors"
                title={isAr ? 'إعادة للثلاثية الرئيسية' : 'Reset to Flagship Trio'}
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Rule-of-3 Spotlight Trio Grid (EXACTLY 3 Projects) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 mb-10 reveal-child">
          {spotlightTrio.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              variant="spotlight"
              onOpenCaseStudy={(proj) => setActiveModalSlug(proj.slug)}
              onOpenSimulator={(proj) => setSimulatorSlug(proj.slug)}
            />
          ))}
        </div>

        {/* Sleek Complete Engineering Arsenal Drawer Trigger & Expandable Panel */}
        <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800/90 overflow-hidden reveal-child">
          <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-start">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-400 shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-zinc-100 flex flex-wrap items-center gap-2">
                  <span>
                    {isAr
                      ? `استكشف الترسانة الهندسية الكاملة (${totalCount} منظومة إنتاجية)`
                      : `Explore Complete Engineering Arsenal (${totalCount} Production Systems)`}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-0.5">
                  {t('projects', 'arsenalSub')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={config.contact.github || PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono text-zinc-300 hover:text-white bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 transition-colors"
              >
                <FolderGit2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span dir="ltr" className="ltr-isolate">
                  GitHub
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 rtl:-scale-x-100" />
              </a>

              <button
                type="button"
                onClick={() => setIsArsenalOpen((prev) => !prev)}
                aria-expanded={isArsenalOpen}
                aria-controls="complete-arsenal-drawer"
                className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all ${
                  isArsenalOpen
                    ? 'bg-zinc-800 text-zinc-100 border border-zinc-700'
                    : 'bg-cyan-400 text-zinc-950 hover:bg-cyan-300'
                }`}
              >
                <span>
                  {isArsenalOpen
                    ? isAr
                      ? 'طي الأرشيف الكامل'
                      : 'Collapse Full Arsenal'
                    : isAr
                    ? `تصفح كل الأنظمة (${totalCount})`
                    : `Browse All ${totalCount} Systems`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isArsenalOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Expandable Complete Arsenal Body */}
          {isArsenalOpen && (
            <div
              id="complete-arsenal-drawer"
              className="p-5 sm:p-6 pt-4 border-t border-zinc-800/90 bg-zinc-950/60 animate-fadeIn space-y-6 text-start"
            >
              {/* Domain Filter Pills + Search Input */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="relative min-w-0">
                  <div
                    role="group"
                    aria-label={isAr ? 'تصفية المشاريع حسب المجال' : 'Filter systems by engineering domain'}
                    className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0 pe-8 lg:pe-0"
                  >
                    {domainPills.map((pill) => {
                      const count = allProjects.filter(pill.match).length;
                      const active = arsenalDomain === pill.id;
                      return (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() => setArsenalDomain(pill.id)}
                          aria-pressed={active}
                          className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition-colors duration-75 active:scale-95 shrink-0 flex items-center gap-1.5 border ${
                            active
                              ? 'bg-cyan-950/75 border-cyan-400 text-cyan-300 font-bold'
                              : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                          }`}
                        >
                          <span>{isAr ? pill.labelAr : pill.labelEn}</span>
                          <span
                            dir="ltr"
                            className="ltr-isolate text-[10px] opacity-75"
                          >
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none lg:hidden absolute inset-y-0 end-0 w-8 bg-gradient-to-l rtl:bg-gradient-to-r from-zinc-950/90 to-transparent"
                  />
                </div>

                <div className="relative w-full lg:w-72 shrink-0">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={arsenalQuery}
                    onChange={(e) => setArsenalQuery(e.target.value)}
                    placeholder={
                      isAr
                        ? 'ابحث بالاسم أو التقنية (FastAPI, MCP...)'
                        : 'Filter by name or stack (FastAPI, MCP...)'
                    }
                    aria-label={isAr ? 'البحث في الترسانة الكاملة' : 'Filter complete engineering arsenal'}
                    className="w-full min-h-[42px] ps-9 pe-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                </div>
              </div>

              {/* Arsenal Grid */}
              {filteredArsenal.length === 0 ? (
                <div className="py-10 text-center rounded-xl bg-zinc-900/40 border border-zinc-800">
                  <p className="text-xs sm:text-sm text-zinc-400 mb-3 font-sans">
                    {isAr
                      ? 'لا توجد أنظمة تطابق الفلتر الحالي.'
                      : 'No systems match the current filter.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setArsenalDomain('all');
                      setArsenalQuery('');
                    }}
                    className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-400 text-zinc-950 hover:bg-cyan-300"
                  >
                    {isAr ? 'عرض جميع الأنظمة' : 'Reset Filter'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredArsenal.map((proj, idx) => (
                    <ProjectCard
                      key={proj.slug}
                      project={proj}
                      index={idx}
                      variant="arsenal"
                      onOpenCaseStudy={(p) => setActiveModalSlug(p.slug)}
                      onOpenSimulator={(p) => setSimulatorSlug(p.slug)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Rich Bilingual Case-Study & @2x Lightbox Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalSlug(null)}
      />

      {/* Interactive Pipeline Trace Simulator */}
      <InteractiveSimulator
        project={simulatorProject}
        isOpen={Boolean(simulatorProject)}
        onClose={() => setSimulatorSlug(null)}
      />
    </section>
  );
};

export default Projects;
