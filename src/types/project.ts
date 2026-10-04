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
  links: {
    github: string;
    liveDemo: string | null;
    paperOrArticle?: string | null;
  };
  media: {
    thumbnail: string;
    architectureDiagram?: string;
    screenshots?: string[];
    demoVideo?: string | null;
  };
  techStack: TechItem[];
  metrics: MetricItem[];
  caseStudy: CaseStudy;
}
