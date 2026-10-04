import { ProjectData } from '../types/project';

// Dynamically import all JSON project specifications from project-data/
// This strictly guarantees that adding/removing a project JSON automatically updates the portfolio!
const projectModules = import.meta.glob('/project-data/*.json', { eager: true });

export const getProjects = (): ProjectData[] => {
  const projects = Object.values(projectModules).map((mod: any) => (mod.default ? mod.default : mod) as ProjectData);
  
  // Sort projects: featured first, then by priority (OncoRAG, Chef AI, Sentiment)
  const priorityOrder = ['oncorag', 'chef-ai-pro', 'womens-clothing-sentiment'];
  return projects.sort((a, b) => {
    const aIdx = priorityOrder.indexOf(a.id);
    const bIdx = priorityOrder.indexOf(b.id);
    if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
    if (aIdx !== -1) return -1;
    if (bIdx !== -1) return 1;
    return 0;
  });
};

export const getProjectBySlug = (slug: string): ProjectData | undefined => {
  const all = getProjects();
  return all.find((p) => p.slug === slug || p.id === slug);
};
