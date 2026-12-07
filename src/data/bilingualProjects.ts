// Thin backward-compatible localization shim; all real bilingual content lives in project-data/*.json (`project.ar`).
import { CaseStudy, MetricItem, ProjectArabicTranslation, ProjectData } from '../types/project';

export interface LocalizedProjectOverride extends ProjectArabicTranslation {
  metrics: MetricItem[];
  caseStudy: CaseStudy;
}

export const ARABIC_PROJECT_OVERRIDES: Record<string, LocalizedProjectOverride> = {};

export function localizeProject(project: ProjectData, language: 'en' | 'ar'): ProjectData {
  if (language !== 'ar') return project;

  const arBlock = project.ar ?? ARABIC_PROJECT_OVERRIDES[project.id];
  if (!arBlock) return project;

  return {
    ...project,
    title: arBlock.title || project.title,
    category: arBlock.category || project.category,
    status: arBlock.status || project.status,
    tagline: arBlock.tagline || project.tagline,
    role: arBlock.role || project.role,
    timeline: arBlock.timeline || project.timeline,
    metrics: arBlock.metrics?.length ? arBlock.metrics : project.metrics,
    caseStudy: {
      ...project.caseStudy,
      problem: arBlock.caseStudy?.problem || project.caseStudy.problem,
      solution: arBlock.caseStudy?.solution || project.caseStudy.solution,
      pipelineSteps: arBlock.caseStudy?.pipelineSteps?.length
        ? arBlock.caseStudy.pipelineSteps
        : project.caseStudy.pipelineSteps,
      challengesAndLearnings:
        arBlock.caseStudy?.challengesAndLearnings ?? project.caseStudy.challengesAndLearnings,
      mySpecificContributions: arBlock.caseStudy?.mySpecificContributions?.length
        ? arBlock.caseStudy.mySpecificContributions
        : project.caseStudy.mySpecificContributions,
    },
  };
}
