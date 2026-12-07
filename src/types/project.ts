// Unified bilingual TypeScript schema for portfolio projects (project-data/<slug>.json).

export interface TechItem {
  name: string;
  category: string;
}

export interface MetricItem {
  label: string;
  value: string;
  context: string;
}

export interface PipelineStep {
  step: number;
  title: string;
  description: string;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  pipelineSteps?: PipelineStep[];
  challengesAndLearnings?: string;
  mySpecificContributions?: string[];
}

export interface ProjectArabicTranslation {
  title: string;
  category: string;
  status: string;
  tagline: string;
  role: string;
  timeline: string;
  metrics: MetricItem[];
  caseStudy: CaseStudy;
}

export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  category: string;
  track: 'ai' | 'automation';
  featured: boolean;
  status: string;
  tagline: string;
  role: string;
  timeline: string;
  priority?: number;
  lenses?: string[];
  links: {
    github: string;
    liveDemo: string | null;
    paperOrArticle?: string | null;
  };
  media: {
    thumbnail: string;
    architectureDiagram?: string;
    heroArchitecture?: string;
    screenshots?: string[];
    demoVideo?: string | null;
    demoVideoPoster?: string | null;
  };
  techStack: TechItem[];
  metrics: MetricItem[];
  caseStudy: CaseStudy;
  ar?: ProjectArabicTranslation;
}
