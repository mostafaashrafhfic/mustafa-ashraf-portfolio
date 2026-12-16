#!/usr/bin/env node
// Fast CLI project scaffolder matching ProjectData schema (project-data/<slug>.json)
// Usage:
//   npm run studio:add -- --repo mostafaashrafhfic/my-new-system
//   npm run studio:add -- --slug my-system --title "My AI System" --tagline "..."

import fs from 'fs';
import path from 'path';

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      out[key] = 'true';
    } else {
      out[key] = next;
      i += 1;
    }
  }
  return out;
}

function sanitizeSlug(raw) {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const projectDataDir = path.resolve(process.cwd(), 'project-data');
  fs.mkdirSync(projectDataDir, { recursive: true });

  const existingFiles = fs.readdirSync(projectDataDir).filter((f) => f.endsWith('.json'));
  const nextPriority = existingFiles.length + 1;

  let repoMeta = null;
  if (args.repo) {
    const match = String(args.repo).match(/(?:github\.com\/)?([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+?)(?:\.git|\/|$)/i);
    if (!match) {
      console.error('Invalid --repo format. Expected owner/repo or https://github.com/owner/repo');
      process.exit(1);
    }
    const [, owner, repo] = match;
    const resp = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!resp.ok) {
      console.error(`Failed to fetch public GitHub repo (${owner}/${repo}): HTTP ${resp.status}`);
      process.exit(1);
    }
    repoMeta = await resp.json();
  }

  const rawSlug = args.slug || repoMeta?.name || `new-project-${nextPriority}`;
  const slug = sanitizeSlug(rawSlug);
  if (!slug || !/^[a-z0-9](?:[a-z0-9-]{0,78}[a-z0-9])?$/.test(slug)) {
    console.error('Invalid project slug. Use lowercase alphanumeric and hyphens only.');
    process.exit(1);
  }

  const targetPath = path.join(projectDataDir, `${slug}.json`);
  if (fs.existsSync(targetPath) && args.force !== 'true') {
    console.error(`project-data/${slug}.json already exists. Pass --force to overwrite or choose another --slug.`);
    process.exit(1);
  }

  const prettyTitle =
    args.title ||
    (repoMeta?.name
      ? repoMeta.name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      : slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));

  const topics = Array.isArray(repoMeta?.topics) ? repoMeta.topics : [];
  const techStack = Array.from(
    new Map(
      [
        ...(repoMeta?.language ? [{ name: repoMeta.language, category: 'Language' }] : []),
        ...topics.slice(0, 6).map((t) => ({ name: t.replace(/-/g, ' '), category: 'Stack' })),
      ].map((item) => [item.name.toLowerCase(), item])
    ).values()
  );
  if (techStack.length === 0) {
    techStack.push(
      { name: 'Python 3.11+', category: 'Language' },
      { name: 'TypeScript', category: 'Language' }
    );
  }

  const desc =
    args.tagline ||
    repoMeta?.description ||
    'Production AI system engineered for deterministic evaluation and low-latency delivery.';

  const payload = {
    id: slug,
    slug,
    title: prettyTitle,
    category: 'AI Systems Engineering',
    track: 'ai',
    featured: true,
    status: 'Production-Ready',
    tagline: desc,
    role: 'Lead AI Systems Engineer',
    timeline: String(new Date().getFullYear()),
    priority: Number(args.priority) || nextPriority,
    lenses: ['flagship', 'ai'],
    links: {
      github: repoMeta?.html_url || args.github || '',
      liveDemo: (repoMeta?.homepage && /^https?:\/\//i.test(repoMeta.homepage) ? repoMeta.homepage : args.demo) || null,
      paperOrArticle: null,
    },
    media: {
      thumbnail: `/assets/03_projects/${slug}/thumb.webp`,
      screenshots: [],
      demoVideo: null,
    },
    techStack,
    metrics: [
      ...(typeof repoMeta?.stargazers_count === 'number' && repoMeta.stargazers_count > 0
        ? [{ label: 'GitHub Stars', value: String(repoMeta.stargazers_count), context: 'Public repository' }]
        : []),
      { label: 'Architecture', value: 'Production Ready', context: 'Modular verification' },
      { label: 'Primary Stack', value: techStack[0].name, context: 'Core implementation' },
    ],
    caseStudy: {
      problem: desc,
      solution: 'Built modular orchestration, structured validation gates, and reproducible evaluation tooling.',
      pipelineSteps: [
        { step: 1, title: 'Input Boundary', description: 'Strict typed validation and schema enforcement.' },
        { step: 2, title: 'Core Execution', description: 'Primary retrieval, inference, or workflow pipeline.' },
        { step: 3, title: 'Guardrails & Eval', description: 'Deterministic verification and measured output quality.' },
      ],
    },
    ar: {
      title: prettyTitle,
      category: 'هندسة أنظمة الذكاء الاصطناعي',
      status: 'جاهز للإنتاج',
      tagline: desc,
      role: 'مهندس أنظمة ذكاء اصطناعي رئيسي',
      timeline: String(new Date().getFullYear()),
      metrics: [
        ...(typeof repoMeta?.stargazers_count === 'number' && repoMeta.stargazers_count > 0
          ? [{ label: 'نجوم GitHub', value: String(repoMeta.stargazers_count), context: 'مستودع عام' }]
          : []),
        { label: 'المعمارية', value: 'جاهز للإنتاج', context: 'تحقق وبوابات فحص معيارية' },
        { label: 'التقنية الأساسية', value: techStack[0].name, context: 'التنفيذ البرمجي الأساسي' },
      ],
      caseStudy: {
        problem: desc,
        solution: 'معمارية معيارية مزودة ببوابات تحقق منظمة وقياسات أداء قابلة للتكرار.',
        pipelineSteps: [
          { step: 1, title: 'التحقق من المدخلات', description: 'فحص صارم للمخططات والبيانات.' },
          { step: 2, title: 'التنفيذ الأساسي', description: 'تشغيل مسار الاسترجاع أو الاستدلال أو الأتمتة.' },
          { step: 3, title: 'بوابات الأمان والتقييم', description: 'تحقق حتمي وقياس جودة المخرجات.' },
        ],
      },
    },
  };

  fs.writeFileSync(targetPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Created project-data/${slug}.json`);
  console.log('Next: Open /studio in localhost (npm run dev) to upload screenshots, refine EN/AR copy, and click Save to Disk.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
