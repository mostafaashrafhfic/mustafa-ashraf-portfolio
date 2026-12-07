// Typed client for local-only Vite /__studio/* endpoints and bilingual ProjectData normalization.
import { CaseStudy, MetricItem, PipelineStep, ProjectData, TechItem } from '../../types/project';

const STUDIO_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  'X-Portfolio-Studio': '1',
};

export interface StudioExecStep {
  step: string;
  command: string;
  ok: boolean;
  exitCode: number | null;
  durationMs: number;
  stdout: string;
  stderr: string;
}

export interface GitChangedFile {
  code: string;
  rawCode: string;
  path: string;
  untracked: boolean;
  staged: boolean;
}

export interface GitStatusResponse {
  ok: boolean;
  branch: string;
  lastCommit: string;
  remotes: { name: string; url: string }[];
  files: GitChangedFile[];
  clean: boolean;
  error?: string;
}

export async function fetchDiskProjects(): Promise<{
  ok: boolean;
  projects: ProjectData[];
  error?: string;
}> {
  try {
    const res = await fetch('/__studio/projects', {
      method: 'GET',
      headers: STUDIO_HEADERS,
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      return { ok: false, projects: [], error: data?.error || `HTTP ${res.status}` };
    }
    return {
      ok: true,
      projects: Array.isArray(data.projects)
        ? data.projects.map((p: ProjectData) => ensureEditableProject(p))
        : [],
    };
  } catch (err) {
    return { ok: false, projects: [], error: String(err) };
  }
}

export async function saveDiskProject(
  slug: string,
  project: ProjectData,
  previousSlug?: string
): Promise<{ ok: boolean; savedPath?: string; error?: string }> {
  try {
    const res = await fetch('/__studio/projects/save', {
      method: 'POST',
      headers: STUDIO_HEADERS,
      body: JSON.stringify({ slug, previousSlug, project }),
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      return { ok: false, error: data?.error || `HTTP ${res.status}` };
    }
    return { ok: true, savedPath: data.savedPath };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function deleteDiskProject(
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/__studio/projects/delete', {
      method: 'POST',
      headers: STUDIO_HEADERS,
      body: JSON.stringify({ slug }),
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      return { ok: false, error: data?.error || `HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export async function uploadProjectAsset(
  slug: string,
  file: File,
  overrideFilename?: string
): Promise<{ ok: boolean; url?: string; bytes?: number; error?: string }> {
  try {
    const dataUrl = await readFileAsDataUrl(file);
    const filename = (overrideFilename || file.name).trim().replace(/\s+/g, '-');
    const res = await fetch('/__studio/upload-asset', {
      method: 'POST',
      headers: STUDIO_HEADERS,
      body: JSON.stringify({ slug, filename, dataUrl }),
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      return { ok: false, error: data?.error || `HTTP ${res.status}` };
    }
    return { ok: true, url: data.url, bytes: data.bytes };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function fetchGitStatus(): Promise<GitStatusResponse> {
  try {
    const res = await fetch('/__studio/git-status', {
      method: 'GET',
      headers: STUDIO_HEADERS,
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        branch: 'main',
        lastCommit: '',
        remotes: [],
        files: [],
        clean: true,
        error: data?.error || `HTTP ${res.status}`,
      };
    }
    return data as GitStatusResponse;
  } catch (err) {
    return {
      ok: false,
      branch: 'main',
      lastCommit: '',
      remotes: [],
      files: [],
      clean: true,
      error: String(err),
    };
  }
}

export async function runVerifyBuild(): Promise<{
  ok: boolean;
  steps: StudioExecStep[];
  error?: string;
}> {
  try {
    const res = await fetch('/__studio/verify-build', {
      method: 'POST',
      headers: STUDIO_HEADERS,
      body: JSON.stringify({}),
    });
    const data = await res.json();
    return {
      ok: Boolean(res.ok && data?.ok),
      steps: Array.isArray(data?.steps) ? data.steps : [],
      error: data?.error,
    };
  } catch (err) {
    return { ok: false, steps: [], error: String(err) };
  }
}

export async function runGitPublish(
  commitMessage: string,
  pushOrigin = true
): Promise<{
  ok: boolean;
  steps: StudioExecStep[];
  error?: string;
}> {
  try {
    const res = await fetch('/__studio/git-publish', {
      method: 'POST',
      headers: STUDIO_HEADERS,
      body: JSON.stringify({ commitMessage, pushOrigin }),
    });
    const data = await res.json();
    return {
      ok: Boolean(res.ok && data?.ok),
      steps: Array.isArray(data?.steps) ? data.steps : [],
      error: data?.error,
    };
  } catch (err) {
    return { ok: false, steps: [], error: String(err) };
  }
}

function normalizeSteps(steps?: PipelineStep[]): PipelineStep[] {
  if (Array.isArray(steps) && steps.length > 0) {
    return steps.map((s, idx) => ({
      step: typeof s.step === 'number' ? s.step : idx + 1,
      title: s.title || '',
      description: s.description || '',
    }));
  }
  return [
    { step: 1, title: 'Ingestion & Schema Validation', description: 'Typed boundary input checks.' },
    { step: 2, title: 'Core Retrieval & Orchestration', description: 'Deterministic execution graph.' },
    { step: 3, title: 'Guardrails & Verification', description: 'Runtime assertions and fallback control.' },
    { step: 4, title: 'Delivery & Telemetry', description: 'Structured output and latency metrics.' },
  ];
}

function normalizeMetrics(metrics?: MetricItem[], fallback?: MetricItem[]): MetricItem[] {
  if (Array.isArray(metrics) && metrics.length > 0) {
    return metrics.map((m) => ({
      label: m.label || '',
      value: m.value || '',
      context: m.context || '',
    }));
  }
  if (fallback && fallback.length > 0) {
    return fallback.map((m) => ({ ...m }));
  }
  return [
    { label: 'Verification', value: '100% Tested', context: 'Automated CI suite' },
    { label: 'Latency', value: '<50ms', context: 'Measured p95 response' },
    { label: 'Deployment', value: 'Docker Ready', context: 'Reproducible runtime' },
  ];
}

export function ensureEditableProject(raw: ProjectData): ProjectData {
  const slug = (raw.slug || raw.id || 'new-project').trim().toLowerCase();
  const enMetrics = normalizeMetrics(raw.metrics);
  const enSteps = normalizeSteps(raw.caseStudy?.pipelineSteps);
  const enCaseStudy: CaseStudy = {
    problem: raw.caseStudy?.problem || '',
    solution: raw.caseStudy?.solution || '',
    pipelineSteps: enSteps,
    challengesAndLearnings: raw.caseStudy?.challengesAndLearnings,
    mySpecificContributions: raw.caseStudy?.mySpecificContributions,
  };

  const arBlock = raw.ar;
  const arMetrics = normalizeMetrics(arBlock?.metrics, enMetrics);
  const arSteps = normalizeSteps(arBlock?.caseStudy?.pipelineSteps ?? enSteps);

  const techStack: TechItem[] =
    Array.isArray(raw.techStack) && raw.techStack.length > 0
      ? raw.techStack.map((t) => ({ name: t.name || '', category: t.category || 'Core' }))
      : [{ name: 'Python 3.11+', category: 'Language' }];

  return {
    ...raw,
    id: slug,
    slug,
    title: raw.title || '',
    category: raw.category || 'AI Systems Engineering',
    track: raw.track === 'automation' ? 'automation' : 'ai',
    featured: Boolean(raw.featured),
    status: raw.status || 'Production-Ready',
    tagline: raw.tagline || '',
    role: raw.role || 'Lead AI Systems Engineer',
    timeline: raw.timeline || '2026',
    priority: typeof raw.priority === 'number' ? raw.priority : 10,
    lenses: Array.isArray(raw.lenses) ? raw.lenses : ['ai'],
    links: {
      github: raw.links?.github || '',
      liveDemo: raw.links?.liveDemo ?? null,
      paperOrArticle: raw.links?.paperOrArticle ?? null,
    },
    media: {
      ...raw.media,
      thumbnail: raw.media?.thumbnail || `/assets/03_projects/${slug}/thumb.webp`,
      screenshots: Array.isArray(raw.media?.screenshots) ? raw.media.screenshots : [],
      demoVideo: raw.media?.demoVideo ?? null,
    },
    techStack,
    metrics: enMetrics,
    caseStudy: enCaseStudy,
    ar: {
      title: arBlock?.title || raw.title || '',
      category: arBlock?.category || raw.category || 'هندسة أنظمة الذكاء الاصطناعي',
      status: arBlock?.status || 'جاهز للإنتاج',
      tagline: arBlock?.tagline || raw.tagline || '',
      role: arBlock?.role || 'مهندس أنظمة ذكاء اصطناعي رئيسي',
      timeline: arBlock?.timeline || raw.timeline || '2026',
      metrics: arMetrics,
      caseStudy: {
        problem: arBlock?.caseStudy?.problem || enCaseStudy.problem,
        solution: arBlock?.caseStudy?.solution || enCaseStudy.solution,
        pipelineSteps: arSteps,
        challengesAndLearnings: arBlock?.caseStudy?.challengesAndLearnings,
        mySpecificContributions: arBlock?.caseStudy?.mySpecificContributions,
      },
    },
  };
}

export function createEmptyProjectTemplate(slug = 'new-ai-system', priority = 12): ProjectData {
  return ensureEditableProject({
    id: slug,
    slug,
    title: 'New Production AI System',
    category: 'AI Systems Engineering',
    track: 'ai',
    featured: true,
    status: 'Production-Ready',
    tagline: 'Deterministic AI microservice backed by automated tests and measured latency.',
    role: 'Lead AI Systems Engineer',
    timeline: '2026',
    priority,
    lenses: ['ai'],
    links: {
      github: 'https://github.com/mostafaashrafhfic',
      liveDemo: null,
      paperOrArticle: null,
    },
    media: {
      thumbnail: `/assets/03_projects/${slug}/thumb.webp`,
      screenshots: [
        `/assets/03_projects/${slug}/01-main.webp`,
        `/assets/03_projects/${slug}/02-detail.webp`,
      ],
      demoVideo: null,
    },
    techStack: [
      { name: 'Python 3.11+', category: 'Language' },
      { name: 'FastAPI', category: 'Backend' },
      { name: 'Docker', category: 'Deployment' },
    ],
    metrics: [
      { label: 'Test Suite', value: '100% Pass', context: 'Automated integration coverage' },
      { label: 'Latency', value: '<25ms', context: 'Measured p95 response' },
      { label: 'Runtime', value: 'Dockerized', context: 'Zero external state leak' },
    ],
    caseStudy: {
      problem: 'Describe the real production bottleneck, failure mode, or latency constraint.',
      solution: 'Describe the architecture, verification harness, and measurable engineering outcome.',
      pipelineSteps: [
        { step: 1, title: 'Boundary Validation', description: 'Strict typed schema enforcement.' },
        { step: 2, title: 'Core Engine', description: 'Hybrid retrieval or stateful graph execution.' },
        { step: 3, title: 'Safety Guardrails', description: 'Deterministic verification and fallback.' },
        { step: 4, title: 'Telemetry & Delivery', description: 'Auditable output with structured citations.' },
      ],
    },
    ar: {
      title: 'نظام ذكاء اصطناعي إنتاجي جديد',
      category: 'هندسة أنظمة الذكاء الاصطناعي',
      status: 'جاهز للإنتاج',
      tagline: 'خدمة ذكاء اصطناعي حتمية مدعومة باختبارات آلية وزمن استجابة مُقاس.',
      role: 'مهندس أنظمة ذكاء اصطناعي رئيسي',
      timeline: '2026',
      metrics: [
        { label: 'منظومة الاختبار', value: '100% Pass', context: 'تغطية اختبارات تكاملية مؤتمتة' },
        { label: 'زمن الاستجابة', value: '<25ms', context: 'قياس فعلي عند p95' },
        { label: 'بيئة التشغيل', value: 'Dockerized', context: 'حاويات معزولة وجاهزة للنشر' },
      ],
      caseStudy: {
        problem: 'وصّف المشكلة الهندسية الفعلية أو عنق الزجاجة في بيئة الإنتاج.',
        solution: 'وصّف المعمارية البرمجية، ومنظومة التحقق، والنتائج الرقمية المقاسة.',
        pipelineSteps: [
          { step: 1, title: 'التحقق من المدخلات', description: 'فحص صارم للمخططات والبيانات.' },
          { step: 2, title: 'المحرك الأساسي', description: 'تنفيذ الاسترجاع الهجين أو مخطط الحالة.' },
          { step: 3, title: 'حواجز الأمان', description: 'تحقق حتمي وخطط تراجع آمنة.' },
          { step: 4, title: 'التيليمتري والتسليم', description: 'مخرجات موثقة قابلة للتدقيق.' },
        ],
      },
    },
  });
}
