// Dynamic project loader, bilingual localizer, priority sorter, and Rule-of-3 lens resolver.
import { ProjectData } from '../types/project';
import { localizeProject } from './bilingualProjects';
import type { PortfolioStudioConfig } from '../context/PortfolioConfigContext';

const projectModules = import.meta.glob('/project-data/*.json', { eager: true });

export const PRESET_LENS_SLUGS: Record<string, readonly string[]> = {
  flagship: ['oncorag', 'aistudio-gateway', 'urbanmind-ai'],
  ai: ['oncorag', 'aistudio-gateway', 'chef-ai-pro'],
  rag: ['oncorag', 'urbanmind-ai', 'careerpilot-ai'],
  agents: ['aistudio-gateway', 'desktop-pilot', 'chef-ai-pro'],
  automation: ['desktop-pilot', 'fillbridge', 'momation-studio'],
  ml: ['urbanmind-ai', 'sentiment-onnx', 'oncorag'],
  apps: ['smart-ledger-v6', 'careerpilot-ai', 'fillbridge'],
  media: ['momation-studio', 'aistudio-gateway', 'desktop-pilot'],
  infra: ['aistudio-gateway', 'desktop-pilot', 'oncorag'],
  data: ['urbanmind-ai', 'sentiment-onnx', 'oncorag'],
};

const LEGACY_SLUG_ALIASES: Record<string, string> = {
  chef_ai: 'chef-ai-pro',
  'womens-clothing-sentiment': 'sentiment-onnx',
  womens_clothing_sentiment: 'sentiment-onnx',
};

function normalizeSlug(raw: string): string {
  const cleaned = raw.trim().toLowerCase();
  return LEGACY_SLUG_ALIASES[cleaned] || cleaned;
}

function sortByPriority<T extends ProjectData>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const aPri = typeof a.priority === 'number' ? a.priority : 999;
    const bPri = typeof b.priority === 'number' ? b.priority : 999;
    if (aPri !== bPri) return aPri - bPri;
    return a.id.localeCompare(b.id);
  });
}

export const getBaseProjects = (): ProjectData[] => {
  const projects = Object.values(projectModules).map((mod: unknown) => {
    const m = mod as { default?: ProjectData };
    return m.default ? m.default : (mod as ProjectData);
  });

  return sortByPriority(projects);
};

export const getProjects = (
  language: 'en' | 'ar' = 'en',
  studioConfig?: PortfolioStudioConfig
): ProjectData[] => {
  const base = getBaseProjects();
  const hidden = new Set((studioConfig?.hiddenProjectIds || []).map(normalizeSlug));
  const isAr = language === 'ar';

  const localizedBase = base
    .filter((p) => !hidden.has(normalizeSlug(p.id)) && !hidden.has(normalizeSlug(p.slug)))
    .map((p) => {
      const loc = localizeProject(p, language);
      const ov = studioConfig?.projectOverrides?.[p.id] ?? studioConfig?.projectOverrides?.[p.slug];
      if (!ov) return loc;

      const ovExt = ov as typeof ov & { priority?: number; lenses?: string[] };
      return {
        ...loc,
        priority: typeof ovExt.priority === 'number' ? ovExt.priority : loc.priority,
        lenses: Array.isArray(ovExt.lenses) ? ovExt.lenses : loc.lenses,
        title: isAr ? ov.titleAr || ov.titleEn || loc.title : ov.titleEn || loc.title,
        category: isAr ? ov.categoryAr || ov.categoryEn || loc.category : ov.categoryEn || loc.category,
        status: isAr ? ov.statusAr || ov.statusEn || loc.status : ov.statusEn || loc.status,
        tagline: isAr ? ov.taglineAr || ov.taglineEn || loc.tagline : ov.taglineEn || loc.tagline,
        links: {
          ...loc.links,
          github: ov.github || loc.links.github,
          liveDemo: ov.liveDemo !== undefined ? ov.liveDemo || null : loc.links.liveDemo,
        },
        media: {
          ...loc.media,
          thumbnail: ov.thumbnail || loc.media.thumbnail,
        },
      };
    });

  const customList = (studioConfig?.customProjects || [])
    .filter((cp) => !hidden.has(normalizeSlug(cp.id)) && !hidden.has(normalizeSlug(cp.slug)))
    .map((cp, index) => {
      const withPriority: ProjectData = {
        ...cp,
        priority: typeof cp.priority === 'number' ? cp.priority : -(customListLengthOffset(index)),
      };
      if (!isAr) return withPriority;
      const viaArBlock = localizeProject(withPriority, 'ar');
      return {
        ...viaArBlock,
        title: cp.titleAr || viaArBlock.title,
        category: cp.categoryAr || viaArBlock.category,
        status: cp.statusAr || viaArBlock.status,
        tagline: cp.taglineAr || viaArBlock.tagline,
        caseStudy: {
          ...viaArBlock.caseStudy,
          problem: cp.problemAr || viaArBlock.caseStudy.problem,
          solution: cp.solutionAr || viaArBlock.caseStudy.solution,
        },
      };
    });

  return sortByPriority([...customList, ...localizedBase]);
};

function customListLengthOffset(index: number): number {
  return 100 - index;
}

export const getProjectBySlug = (
  slug: string,
  language: 'en' | 'ar' = 'en',
  studioConfig?: PortfolioStudioConfig
): ProjectData | undefined => {
  const target = normalizeSlug(slug);
  const all = getProjects(language, studioConfig);
  return all.find((p) => normalizeSlug(p.slug) === target || normalizeSlug(p.id) === target);
};

export const getProjectsForLens = (
  lensIdOrSlugs: string | readonly string[],
  language: 'en' | 'ar' = 'en',
  studioConfig?: PortfolioStudioConfig,
  limit = 3
): ProjectData[] => {
  const all = getProjects(language, studioConfig);
  if (all.length === 0) return [];

  const bySlug = new Map<string, ProjectData>();
  for (const project of all) {
    bySlug.set(normalizeSlug(project.slug), project);
    bySlug.set(normalizeSlug(project.id), project);
  }

  let candidateSlugs: string[] = [];
  let lensTag: string | null = null;

  if (Array.isArray(lensIdOrSlugs)) {
    candidateSlugs = lensIdOrSlugs.map((s) => normalizeSlug(String(s))).filter(Boolean);
  } else if (typeof lensIdOrSlugs === 'string') {
    const raw = lensIdOrSlugs.trim().replace(/^\/+|\/+$/g, '');
    if (!raw) {
      lensTag = 'flagship';
    } else if (raw.includes('+') || raw.includes(',')) {
      candidateSlugs = raw
        .split(/[+,]/)
        .map((s) => normalizeSlug(decodeURIComponent(s)))
        .filter(Boolean);
    } else {
      lensTag = raw.toLowerCase();
    }
  }

  if (lensTag) {
    const configLenses = (
      studioConfig as (PortfolioStudioConfig & {
        lenses?: Record<string, { slugs?: string[] } | string[]>;
      }) | undefined
    )?.lenses;
    const customLensEntry = configLenses?.[lensTag];
    if (Array.isArray(customLensEntry)) {
      candidateSlugs = customLensEntry.map(normalizeSlug);
    } else if (customLensEntry && Array.isArray(customLensEntry.slugs)) {
      candidateSlugs = customLensEntry.slugs.map(normalizeSlug);
    } else if (PRESET_LENS_SLUGS[lensTag]) {
      candidateSlugs = [...PRESET_LENS_SLUGS[lensTag]];
    }
  }

  const picked: ProjectData[] = [];
  const seenIds = new Set<string>();

  const pushUnique = (proj: ProjectData | undefined) => {
    if (!proj || seenIds.has(proj.id) || picked.length >= limit) return;
    seenIds.add(proj.id);
    picked.push(proj);
  };

  for (const slug of candidateSlugs) {
    pushUnique(bySlug.get(slug));
  }

  if (picked.length < limit && lensTag) {
    for (const proj of all) {
      if (proj.lenses?.some((l) => l.toLowerCase() === lensTag)) {
        pushUnique(proj);
      }
    }
  }

  if (picked.length < limit) {
    for (const flagshipSlug of PRESET_LENS_SLUGS.flagship) {
      pushUnique(bySlug.get(flagshipSlug));
    }
  }

  if (picked.length < limit) {
    for (const proj of all) {
      pushUnique(proj);
    }
  }

  return picked.slice(0, limit);
};
