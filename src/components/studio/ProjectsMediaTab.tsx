// Tab 1: Full bilingual (EN/AR) CRUD editor and drag-and-drop asset uploader for project-data/<slug>.json.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  FilePlus2,
  FolderOpen,
  GitBranch,
  ImagePlus,
  Loader2,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ProjectData } from '../../types/project';
import { getBaseProjects } from '../../data/projects';
import { usePortfolioConfig } from '../../context/PortfolioConfigContext';
import {
  createEmptyProjectTemplate,
  deleteDiskProject,
  ensureEditableProject,
  fetchDiskProjects,
  saveDiskProject,
  uploadProjectAsset,
} from './studioApi';

const AVAILABLE_LENS_TAGS = [
  'flagship',
  'ai',
  'rag',
  'agents',
  'automation',
  'ml',
  'apps',
  'media',
  'infra',
  'data',
] as const;

const SLUG_VALID_RE = /^[a-z0-9](?:[a-z0-9-]{0,78}[a-z0-9])?$/;

interface ProjectsMediaTabProps {
  isAr: boolean;
  onProjectsChanged?: (projects: ProjectData[]) => void;
}

export const ProjectsMediaTab: React.FC<ProjectsMediaTabProps> = ({
  isAr,
  onProjectsChanged,
}) => {
  const { config, updateConfig, isLocalDiskWritable, showToast } = usePortfolioConfig();

  const [projects, setProjects] = useState<ProjectData[]>(() =>
    getBaseProjects().map((p) => ensureEditableProject(p))
  );
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string>(() => projects[0]?.slug || '');
  const [draft, setDraft] = useState<ProjectData | null>(() =>
    projects[0] ? ensureEditableProject(projects[0]) : null
  );
  const [originalSlugOnDisk, setOriginalSlugOnDisk] = useState<string | undefined>(() =>
    projects[0]?.slug
  );
  const [isNewUnsaved, setIsNewUnsaved] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);
  const [editLangView, setEditLangView] = useState<'both' | 'en' | 'ar'>('both');

  // Asset uploader state
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isUploadingAsset, setIsUploadingAsset] = useState(false);
  const [uploadSlotTarget, setUploadSlotTarget] = useState<
    'original' | 'thumb.webp' | '01-main.webp' | '02-detail.webp'
  >('original');
  const [manualScreenshotInput, setManualScreenshotInput] = useState('');
  const [assetCacheBust, setAssetCacheBust] = useState<number>(() => Date.now());
  const filePickerRef = useRef<HTMLInputElement>(null);

  // One-click public GitHub repository importer state
  const [githubImportOpen, setGithubImportOpen] = useState(false);
  const [githubImportInput, setGithubImportInput] = useState('');
  const [isImportingGithub, setIsImportingGithub] = useState(false);

  const loadFromDisk = async (keepSlug?: string) => {
    setIsLoadingList(true);
    const res = await fetchDiskProjects();
    setIsLoadingList(false);
    if (res.ok && res.projects.length > 0) {
      setProjects(res.projects);
      onProjectsChanged?.(res.projects);
      const targetSlug = keepSlug || selectedSlug || res.projects[0].slug;
      const found =
        res.projects.find((p) => p.slug === targetSlug) || res.projects[0];
      if (found) {
        setSelectedSlug(found.slug);
        setDraft(ensureEditableProject(found));
        setOriginalSlugOnDisk(found.slug);
        setIsNewUnsaved(false);
        setIsDirty(false);
      }
    }
  };

  useEffect(() => {
    if (isLocalDiskWritable) {
      loadFromDisk();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLocalDiskWritable]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.slug.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        (p.ar?.title || '').toLowerCase().includes(q) ||
        (p.lenses || []).some((l) => l.toLowerCase().includes(q))
    );
  }, [projects, searchQuery]);

  const selectProject = (proj: ProjectData) => {
    setSelectedSlug(proj.slug);
    setDraft(ensureEditableProject(proj));
    setOriginalSlugOnDisk(proj.slug);
    setIsNewUnsaved(false);
    setIsDirty(false);
    setConfirmDeleteSlug(null);
  };

  const handleCreateNew = () => {
    const nextPriority = projects.length + 1;
    const uniqueSlug = `new-system-${nextPriority}`;
    const template = createEmptyProjectTemplate(uniqueSlug, nextPriority);
    setSelectedSlug(uniqueSlug);
    setDraft(template);
    setOriginalSlugOnDisk(undefined);
    setIsNewUnsaved(true);
    setIsDirty(true);
    setConfirmDeleteSlug(null);
  };

  const handleImportGithubRepo = async () => {
    const raw = githubImportInput.trim();
    const match = raw.match(/(?:github\.com\/)?([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+?)(?:\.git|\/|$)/i);
    if (!match) {
      showToast(
        isAr
          ? 'أدخل رابط GitHub صحيح مثل: mostafaashrafhfic/my-repo'
          : 'Enter a valid GitHub URL or owner/repo (e.g. mostafaashrafhfic/my-repo)',
        'cyan'
      );
      return;
    }
    const owner = match[1];
    const repo = match[2];
    setIsImportingGithub(true);
    try {
      const resp = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!resp.ok) {
        throw new Error(`GitHub HTTP ${resp.status}`);
      }
      const data = (await resp.json()) as {
        name?: string;
        html_url?: string;
        description?: string | null;
        homepage?: string | null;
        language?: string | null;
        topics?: string[];
        stargazers_count?: number;
      };
      const cleanSlug = (data.name || repo)
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48) || `project-${projects.length + 1}`;
      const existingConflict = projects.some((p) => p.slug === cleanSlug);
      const finalSlug = existingConflict ? `${cleanSlug}-${projects.length + 1}` : cleanSlug;

      const topics = Array.isArray(data.topics) ? data.topics : [];
      const combinedText = `${data.name || ''} ${data.description || ''} ${topics.join(' ')} ${data.language || ''}`.toLowerCase();
      const inferredLenses = new Set<string>(['ai']);
      if (/\b(rag|vector|retriev|clinical|qdrant|chroma|embed)\b/.test(combinedText)) inferredLenses.add('rag');
      if (/\b(agent|langgraph|mcp|tool|orchestrat)\b/.test(combinedText)) inferredLenses.add('agents');
      if (/\b(n8n|automat|workflow|pipeline|bot)\b/.test(combinedText)) inferredLenses.add('automation');
      if (/\b(ml|pytorch|nlp|bert|eval|model|sentiment|classif|train)\b/.test(combinedText)) inferredLenses.add('ml');
      if (/\b(react|next|vite|fastapi|app|web|saas|ui)\b/.test(combinedText)) inferredLenses.add('apps');

      const base = createEmptyProjectTemplate(finalSlug, projects.length + 1);
      const prettyTitle = (data.name || repo)
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      const techStack = Array.from(
        new Map(
          [
            ...(data.language ? [{ name: data.language, category: 'Primary Language' }] : []),
            ...topics.slice(0, 6).map((t) => ({
              name: t.replace(/-/g, ' '),
              category: 'Topic / Stack',
            })),
          ].map((item) => [item.name.toLowerCase(), item])
        ).values()
      );
      if (techStack.length === 0) {
        techStack.push(
          { name: 'Python 3.11+', category: 'Language' },
          { name: 'TypeScript', category: 'Language' }
        );
      }

      const descriptionText = data.description?.trim() || base.tagline;
      const metricsEn =
        typeof data.stargazers_count === 'number' && data.stargazers_count > 0
          ? [
              { label: 'GitHub Stars', value: String(data.stargazers_count), context: 'Public repository activity' },
              ...base.metrics.slice(0, 2),
            ]
          : base.metrics;
      const metricsAr =
        typeof data.stargazers_count === 'number' && data.stargazers_count > 0
          ? [
              { label: 'نجوم GitHub', value: String(data.stargazers_count), context: 'نشاط المستودع العام' },
              ...base.ar!.metrics.slice(0, 2),
            ]
          : base.ar!.metrics;

      const importedDraft = ensureEditableProject({
        ...base,
        id: finalSlug,
        slug: finalSlug,
        title: prettyTitle,
        tagline: descriptionText,
        track: inferredLenses.has('automation') ? 'automation' : 'ai',
        lenses: Array.from(inferredLenses),
        techStack,
        links: {
          ...base.links,
          github: data.html_url || `https://github.com/${owner}/${repo}`,
          liveDemo: data.homepage && /^https?:\/\//i.test(data.homepage) ? data.homepage : null,
        },
        metrics: metricsEn,
        caseStudy: {
          ...base.caseStudy,
          problem: `${prettyTitle}: ${descriptionText}`,
        },
        ar: {
          ...base.ar!,
          title: prettyTitle,
          tagline: data.description ? `مشروع: ${descriptionText}` : base.ar!.tagline,
          metrics: metricsAr,
          caseStudy: {
            ...base.ar!.caseStudy,
            problem: data.description ? `${prettyTitle}: ${descriptionText}` : base.ar!.caseStudy.problem,
          },
        },
      });

      setSelectedSlug(finalSlug);
      setDraft(importedDraft);
      setOriginalSlugOnDisk(undefined);
      setIsNewUnsaved(true);
      setIsDirty(true);
      setConfirmDeleteSlug(null);
      setGithubImportOpen(false);
      setGithubImportInput('');
      showToast(
        isAr
          ? `تم استيراد بيانات ${owner}/${repo} — راجع الحقول ثم اضغط حفظ على القرص`
          : `Imported ${owner}/${repo} metadata — review & click Save to Disk`,
        'emerald'
      );
    } catch (err) {
      showToast(
        isAr
          ? `تعذر الاستيراد من GitHub: ${err instanceof Error ? err.message : 'تأكد أن المستودع عام'}`
          : `GitHub import failed: ${err instanceof Error ? err.message : 'Ensure repo is public'}`,
        'cyan'
      );
    } finally {
      setIsImportingGithub(false);
    }
  };

  const mutateDraft = (updater: (curr: ProjectData) => ProjectData) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const updated = ensureEditableProject(updater(prev));
      return updated;
    });
    setIsDirty(true);
  };

  const handleRevert = () => {
    if (isNewUnsaved) {
      const first = projects[0];
      if (first) selectProject(first);
      return;
    }
    const existing = projects.find((p) => p.slug === originalSlugOnDisk);
    if (existing) {
      setDraft(ensureEditableProject(existing));
      setIsDirty(false);
    }
  };

  const handleSaveProject = async () => {
    if (!draft) return;
    const cleanSlug = draft.slug.trim().toLowerCase();
    if (!SLUG_VALID_RE.test(cleanSlug)) {
      showToast(
        isAr
          ? 'معرّف المشروع (slug) يجب أن يحتوي على حروف إنجليزية صغيرة وأرقام وشرطات فقط'
          : 'Invalid slug: use lowercase letters, digits, and hyphens only',
        'cyan'
      );
      return;
    }

    const payload: ProjectData = {
      ...draft,
      id: cleanSlug,
      slug: cleanSlug,
    };

    setIsSaving(true);
    const res = await saveDiskProject(
      cleanSlug,
      payload,
      isNewUnsaved ? undefined : originalSlugOnDisk
    );
    setIsSaving(false);

    if (res.ok) {
      showToast(
        isAr
          ? `تم حفظ project-data/${cleanSlug}.json بنجاح`
          : `Saved project-data/${cleanSlug}.json to disk`,
        'emerald'
      );
      await loadFromDisk(cleanSlug);
    } else {
      showToast(
        isAr
          ? `فشل الحفظ: ${res.error || 'تأكد من تشغيل خادم Vite المحلي'}`
          : `Save failed: ${res.error || 'Ensure local Vite dev server is running'}`,
        'cyan'
      );
    }
  };

  const handleDeleteConfirmed = async (slugToDelete: string) => {
    if (isNewUnsaved) {
      handleRevert();
      setConfirmDeleteSlug(null);
      return;
    }
    setIsSaving(true);
    const res = await deleteDiskProject(slugToDelete);
    setIsSaving(false);
    setConfirmDeleteSlug(null);

    if (res.ok) {
      showToast(
        isAr
          ? `تم نقل project-data/${slugToDelete}.json إلى النسخ الاحتياطي وحذفه من العرض`
          : `Archived & removed project-data/${slugToDelete}.json`,
        'emerald'
      );
      const remaining = projects.filter((p) => p.slug !== slugToDelete);
      setProjects(remaining);
      onProjectsChanged?.(remaining);
      if (remaining[0]) {
        selectProject(remaining[0]);
      } else {
        setDraft(null);
      }
    } else {
      showToast(
        isAr ? `تعذر الحذف: ${res.error}` : `Delete failed: ${res.error}`,
        'cyan'
      );
    }
  };

  const toggleProjectVisibility = (slug: string) => {
    updateConfig((prev) => {
      const hidden = new Set(prev.hiddenProjectIds);
      if (hidden.has(slug)) {
        hidden.delete(slug);
      } else {
        hidden.add(slug);
      }
      return {
        ...prev,
        hiddenProjectIds: Array.from(hidden),
      };
    });
  };

  const handleUploadFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0 || !draft) return;
    const cleanSlug = draft.slug.trim().toLowerCase();
    if (!SLUG_VALID_RE.test(cleanSlug)) {
      showToast(
        isAr ? 'اضبط معرّف المشروع (slug) أولاً قبل رفع الصور' : 'Set a valid project slug before uploading assets',
        'cyan'
      );
      return;
    }

    setIsUploadingAsset(true);
    const uploadedUrls: string[] = [];

    for (let i = 0; i < fileList.length; i += 1) {
      const file = fileList[i];
      const overrideName =
        fileList.length === 1 && uploadSlotTarget !== 'original'
          ? uploadSlotTarget
          : undefined;
      const res = await uploadProjectAsset(cleanSlug, file, overrideName);
      if (res.ok && res.url) {
        uploadedUrls.push(res.url);
      } else {
        showToast(
          isAr
            ? `فشل رفع ${file.name}: ${res.error}`
            : `Upload failed (${file.name}): ${res.error}`,
          'cyan'
        );
      }
    }

    setIsUploadingAsset(false);
    setAssetCacheBust(Date.now());

    if (uploadedUrls.length > 0) {
      mutateDraft((curr) => {
        const existingShots = [...(curr.media.screenshots || [])];
        let nextThumb = curr.media.thumbnail;

        for (const url of uploadedUrls) {
          if (url.endsWith('/thumb.webp') || !nextThumb) {
            nextThumb = url;
          } else if (!existingShots.includes(url)) {
            existingShots.push(url);
          }
        }
        return {
          ...curr,
          media: {
            ...curr.media,
            thumbnail: nextThumb,
            screenshots: existingShots,
          },
        };
      });

      showToast(
        isAr
          ? `تم رفع ${uploadedUrls.length} ملف إلى public/assets/03_projects/${cleanSlug}/`
          : `Uploaded ${uploadedUrls.length} asset(s) to public/assets/03_projects/${cleanSlug}/`,
        'emerald'
      );
    }
  };

  const showEn = editLangView === 'both' || editLangView === 'en';
  const showAr = editLangView === 'both' || editLangView === 'ar';

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 bg-zinc-950">
      {/* Left Navigator: Project Arsenal List */}
      <aside className="w-full lg:w-80 xl:w-[344px] shrink-0 border-b lg:border-b-0 lg:border-e border-zinc-800 bg-zinc-900/50 flex flex-col max-h-72 lg:max-h-none">
        <div className="p-3.5 border-b border-zinc-800 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-zinc-100 whitespace-nowrap">
              {isAr ? `المشاريع (${projects.length})` : `Projects (${projects.length})`}
            </h2>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => loadFromDisk(selectedSlug)}
                disabled={isLoadingList}
                title={isAr ? 'تحديث من القرص' : 'Reload from disk'}
                className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-zinc-100 hover:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingList ? 'animate-spin' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => setGithubImportOpen((prev) => !prev)}
                title={isAr ? 'استيراد مشروع جديد مباشرة من رابط GitHub' : 'Import project metadata from GitHub URL'}
                className={`min-h-[34px] inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border text-xs font-mono whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 transition-colors ${
                  githubImportOpen
                    ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-zinc-100 hover:border-zinc-700'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
                <span>GitHub</span>
              </button>
              <button
                type="button"
                onClick={handleCreateNew}
                className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-zinc-950 text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 transition-colors"
              >
                <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'جديد' : 'New JSON'}</span>
              </button>
            </div>
          </div>

          {githubImportOpen && (
            <div className="p-2.5 rounded-xl bg-zinc-950/90 border border-emerald-500/35 space-y-2">
              <label className="block text-[11px] font-mono text-emerald-300">
                {isAr ? 'رابط مستودع GitHub العام (أو owner/repo):' : 'Public GitHub Repo URL or owner/repo:'}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  dir="ltr"
                  value={githubImportInput}
                  onChange={(e) => setGithubImportInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleImportGithubRepo();
                  }}
                  placeholder="mostafaashrafhfic/repo-name"
                  className="ltr-isolate flex-1 min-w-0 min-h-[34px] px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400"
                />
                <button
                  type="button"
                  onClick={handleImportGithubRepo}
                  disabled={isImportingGithub}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-zinc-950 text-xs font-semibold inline-flex items-center gap-1 shrink-0"
                >
                  {isImportingGithub ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <span>{isAr ? 'جلب' : 'Pull'}</span>
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'بحث بالاسم أو slug أو العدسة...' : 'Filter by title, slug, or lens...'}
              className="w-full min-h-[36px] ps-8 pe-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/70">
          {filteredProjects.map((proj) => {
            const isSelected = !isNewUnsaved && proj.slug === selectedSlug;
            const isHidden = config.hiddenProjectIds.includes(proj.slug);
            return (
              <div
                key={proj.slug}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 transition-colors ${
                  isSelected
                    ? 'bg-cyan-950/40 text-zinc-100'
                    : 'hover:bg-zinc-900/80 text-zinc-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectProject(proj)}
                  className="flex-1 min-w-0 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded"
                >
                  <div className="flex items-center gap-2">
                    <span
                      dir="ltr"
                      className="text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-cyan-300 shrink-0"
                    >
                      #{proj.priority ?? '—'}
                    </span>
                    <span
                      className={`text-xs font-semibold truncate ${
                        isHidden ? 'line-through text-zinc-500' : 'text-zinc-100'
                      }`}
                    >
                      {isAr ? proj.ar?.title || proj.title : proj.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span dir="ltr" className="text-[11px] font-mono text-zinc-400 truncate">
                      {proj.slug}.json
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {(proj.lenses || []).slice(0, 3).join(' · ')}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleProjectVisibility(proj.slug)}
                  title={
                    isHidden
                      ? isAr
                        ? 'إظهار في البورتفوليو'
                        : 'Show in portfolio'
                      : isAr
                      ? 'إخفاء مؤقتاً'
                      : 'Hide from public view'
                  }
                  className={`min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-lg border transition-colors ${
                    isHidden
                      ? 'border-amber-500/40 bg-amber-950/30 text-amber-300'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Right Main Editor */}
      <div className="flex-1 min-w-0 flex flex-col min-h-0">
        {!draft ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-3">
            <FolderOpen className="w-8 h-8 text-zinc-600" />
            <p className="text-sm text-zinc-300">
              {isAr ? 'اختر مشروعاً من القائمة لتحرير ملفه أو أنشئ مشروعاً جديداً.' : 'Select a project from the sidebar or create a new project JSON.'}
            </p>
          </div>
        ) : (
          <>
            {/* Sticky Project Action Bar */}
            <div className="px-5 py-3 bg-zinc-900/90 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  dir="ltr"
                  className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-cyan-300 truncate"
                >
                  project-data/{draft.slug || 'untitled'}.json
                </span>
                {isDirty && (
                  <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/40 text-[11px] text-amber-300">
                    {isAr ? 'تعديلات غير محفوظة' : 'Unsaved edits'}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Language column mode */}
                <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-xs">
                  {(
                    [
                      { id: 'both', label: isAr ? 'EN + AR معاً' : 'Split EN + AR' },
                      { id: 'en', label: 'EN' },
                      { id: 'ar', label: 'AR' },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setEditLangView(mode.id)}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                        editLangView === mode.id
                          ? 'bg-zinc-800 text-zinc-100'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                {isDirty && (
                  <button
                    type="button"
                    onClick={handleRevert}
                    className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-300 hover:text-zinc-100 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تراجع' : 'Revert'}</span>
                  </button>
                )}

                {confirmDeleteSlug === draft.slug ? (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-500/50">
                    <span className="text-xs text-rose-200">
                      {isAr ? 'تأكيد الحذف؟' : 'Confirm delete?'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteConfirmed(draft.slug)}
                      className="px-2 py-1 rounded bg-rose-500 hover:bg-rose-400 text-zinc-950 text-xs font-semibold"
                    >
                      {isAr ? 'نعم، احذف' : 'Delete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteSlug(null)}
                      className="p-1 text-zinc-300 hover:text-white"
                      aria-label="Cancel delete"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteSlug(draft.slug)}
                    className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-rose-300 hover:border-rose-500/50 hover:bg-rose-950/30 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'حذف' : 'Delete'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleSaveProject}
                  disabled={isSaving || !isLocalDiskWritable}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-zinc-950 text-xs font-semibold transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>
                    {isSaving
                      ? isAr
                        ? 'جاري الحفظ...'
                        : 'Saving...'
                      : isAr
                      ? 'حفظ ملف JSON'
                      : 'Save Project JSON'}
                  </span>
                </button>
              </div>
            </div>

            {/* Scrollable Editor Form */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* 1. Core Routing, Priority & Lens Assignment */}
              <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-4">
                <h3 className="text-sm font-semibold text-zinc-100">
                  {isAr ? 'المعرّف والأولوية والعدسات المرتبطة' : 'Slug, Priority & Lens Membership'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                  <div>
                    <label className="block text-xs text-zinc-300 mb-1.5">
                      {isAr ? 'المعرّف (Slug)' : 'Project Slug'}
                    </label>
                    <input
                      dir="ltr"
                      type="text"
                      value={draft.slug}
                      onChange={(e) =>
                        mutateDraft((c) => ({
                          ...c,
                          slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                          id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                        }))
                      }
                      className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-300 mb-1.5">
                      {isAr ? 'ترتيب الأولوية (Priority)' : 'Priority Rank'}
                    </label>
                    <input
                      dir="ltr"
                      type="number"
                      min={1}
                      max={99}
                      value={draft.priority ?? 10}
                      onChange={(e) =>
                        mutateDraft((c) => ({
                          ...c,
                          priority: Number(e.target.value) || 10,
                        }))
                      }
                      className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono tabular-nums text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-300 mb-1.5">
                      {isAr ? 'المسار الهندسي (Track)' : 'Engineering Track'}
                    </label>
                    <select
                      value={draft.track}
                      onChange={(e) =>
                        mutateDraft((c) => ({
                          ...c,
                          track: e.target.value as 'ai' | 'automation',
                        }))
                      }
                      className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                    >
                      <option value="ai">AI / RAG / ML Systems</option>
                      <option value="automation">Agents / MCP / Automation</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <label className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between cursor-pointer">
                      <span className="text-xs text-zinc-200">
                        {isAr ? 'مشروع مميز (Featured)' : 'Featured Flag'}
                      </span>
                      <input
                        type="checkbox"
                        checked={draft.featured}
                        onChange={(e) =>
                          mutateDraft((c) => ({ ...c, featured: e.target.checked }))
                        }
                        className="w-4 h-4 accent-cyan-400"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-zinc-300 mb-2">
                    {isAr ? 'العدسات المرتبطة (Lenses)' : 'Assigned URL Lenses'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_LENS_TAGS.map((lensTag) => {
                      const checked = (draft.lenses || []).includes(lensTag);
                      return (
                        <button
                          key={lensTag}
                          type="button"
                          onClick={() =>
                            mutateDraft((c) => {
                              const current = new Set(c.lenses || []);
                              if (current.has(lensTag)) current.delete(lensTag);
                              else current.add(lensTag);
                              return { ...c, lenses: Array.from(current) };
                            })
                          }
                          className={`min-h-[32px] px-3 py-1 rounded-lg border font-mono text-xs inline-flex items-center gap-1.5 transition-colors ${
                            checked
                              ? 'bg-cyan-950/60 border-cyan-400/70 text-cyan-200'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 text-cyan-400" />}
                          <span dir="ltr">/{lensTag === 'flagship' ? '' : lensTag}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* 2. Bilingual Identity (Titles, Taglines, Role, Status, Timeline) */}
              <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-4">
                <h3 className="text-sm font-semibold text-zinc-100">
                  {isAr ? 'العناوين والوصف المختصر (ثنائي اللغة EN / AR)' : 'Bilingual Titles, Role & Taglines'}
                </h3>

                <div
                  className={`grid grid-cols-1 ${
                    editLangView === 'both' ? 'lg:grid-cols-2' : ''
                  } gap-5`}
                >
                  {showEn && (
                    <div dir="ltr" className="space-y-3 text-left">
                      <div className="text-xs font-mono text-cyan-300">English (LTR)</div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Project Title (EN)</label>
                        <input
                          type="text"
                          value={draft.title}
                          onChange={(e) => mutateDraft((c) => ({ ...c, title: e.target.value }))}
                          className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">Category (EN)</label>
                          <input
                            type="text"
                            value={draft.category}
                            onChange={(e) => mutateDraft((c) => ({ ...c, category: e.target.value }))}
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">Status (EN)</label>
                          <input
                            type="text"
                            value={draft.status}
                            onChange={(e) => mutateDraft((c) => ({ ...c, status: e.target.value }))}
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">Role (EN)</label>
                          <input
                            type="text"
                            value={draft.role}
                            onChange={(e) => mutateDraft((c) => ({ ...c, role: e.target.value }))}
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">Timeline (EN)</label>
                          <input
                            type="text"
                            value={draft.timeline}
                            onChange={(e) => mutateDraft((c) => ({ ...c, timeline: e.target.value }))}
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Executive Tagline (EN)</label>
                        <textarea
                          rows={2}
                          value={draft.tagline}
                          onChange={(e) => mutateDraft((c) => ({ ...c, tagline: e.target.value }))}
                          className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>
                  )}

                  {showAr && (
                    <div dir="rtl" className="space-y-3 text-right">
                      <div className="text-xs font-mono text-emerald-300">العربية (RTL)</div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">اسم المشروع (عربي)</label>
                        <input
                          type="text"
                          value={draft.ar?.title || ''}
                          onChange={(e) =>
                            mutateDraft((c) => ({
                              ...c,
                              ar: { ...c.ar!, title: e.target.value },
                            }))
                          }
                          className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">التصنيف (عربي)</label>
                          <input
                            type="text"
                            value={draft.ar?.category || ''}
                            onChange={(e) =>
                              mutateDraft((c) => ({
                                ...c,
                                ar: { ...c.ar!, category: e.target.value },
                              }))
                            }
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">الحالة (عربي)</label>
                          <input
                            type="text"
                            value={draft.ar?.status || ''}
                            onChange={(e) =>
                              mutateDraft((c) => ({
                                ...c,
                                ar: { ...c.ar!, status: e.target.value },
                              }))
                            }
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">الدور الهندسي (عربي)</label>
                          <input
                            type="text"
                            value={draft.ar?.role || ''}
                            onChange={(e) =>
                              mutateDraft((c) => ({
                                ...c,
                                ar: { ...c.ar!, role: e.target.value },
                              }))
                            }
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">الفترة الزمنية (عربي)</label>
                          <input
                            type="text"
                            value={draft.ar?.timeline || ''}
                            onChange={(e) =>
                              mutateDraft((c) => ({
                                ...c,
                                ar: { ...c.ar!, timeline: e.target.value },
                              }))
                            }
                            className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">الوصف التنفيذي المختصر (عربي)</label>
                        <textarea
                          rows={2}
                          value={draft.ar?.tagline || ''}
                          onChange={(e) =>
                            mutateDraft((c) => ({
                              ...c,
                              ar: { ...c.ar!, tagline: e.target.value },
                            }))
                          }
                          className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* 3. Screenshots & Media Asset Uploader */}
              <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">
                      {isAr ? 'إدارة السكرينات والوسائط' : 'Screenshots & Media Assets'}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {isAr
                        ? `تُحفظ الملفات مباشرة في public/assets/03_projects/${draft.slug}/`
                        : `Uploads write directly to public/assets/03_projects/${draft.slug}/`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={uploadSlotTarget}
                      onChange={(e) =>
                        setUploadSlotTarget(
                          e.target.value as
                            | 'original'
                            | 'thumb.webp'
                            | '01-main.webp'
                            | '02-detail.webp'
                        )
                      }
                      className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 font-mono"
                    >
                      <option value="original">
                        {isAr ? 'الاحتفاظ باسم الملف' : 'Keep filename'}
                      </option>
                      <option value="thumb.webp">Save as thumb.webp</option>
                      <option value="01-main.webp">Save as 01-main.webp</option>
                      <option value="02-detail.webp">Save as 02-detail.webp</option>
                    </select>

                    <input
                      ref={filePickerRef}
                      type="file"
                      multiple
                      accept="image/webp,image/png,image/jpeg,image/avif,image/svg+xml,video/mp4,video/webm"
                      onChange={(e) => handleUploadFiles(e.target.files)}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isUploadingAsset || !isLocalDiskWritable}
                      onClick={() => filePickerRef.current?.click()}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-zinc-950 text-xs font-semibold transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {isUploadingAsset
                          ? isAr
                            ? 'جاري الرفع...'
                            : 'Uploading...'
                          : isAr
                          ? 'رفع صور / WebP'
                          : 'Upload WebP / Image'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Drag & Drop Zone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={() => setIsDraggingFile(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(false);
                    handleUploadFiles(e.dataTransfer.files);
                  }}
                  className={`p-4 rounded-xl border border-dashed text-center transition-colors ${
                    isDraggingFile
                      ? 'border-cyan-400 bg-cyan-950/30 text-cyan-200'
                      : 'border-zinc-700 bg-zinc-950/60 text-zinc-400'
                  }`}
                >
                  <ImagePlus className="w-5 h-5 mx-auto mb-1.5 text-cyan-400" />
                  <p className="text-xs">
                    {isAr
                      ? 'اسحب وأفلت ملفات السكرينات (.webp, .png, .jpg — حتى 15MB) هنا للحفظ الفوري في المشروع'
                      : 'Drag and drop screenshot files (.webp, .png, .jpg up to 15MB) here to write straight to disk'}
                  </p>
                </div>

                {/* Primary Thumbnail Path */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className="md:col-span-2 space-y-2">
                    <label className="block text-xs text-zinc-300">
                      {isAr ? 'مسار الصورة الرئيسية (Thumbnail)' : 'Primary Thumbnail URL'}
                    </label>
                    <input
                      dir="ltr"
                      type="text"
                      value={draft.media.thumbnail}
                      onChange={(e) =>
                        mutateDraft((c) => ({
                          ...c,
                          media: { ...c.media, thumbnail: e.target.value },
                        }))
                      }
                      className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="h-24 rounded-lg bg-zinc-950 border border-zinc-800 overflow-hidden flex items-center justify-center">
                    {draft.media.thumbnail ? (
                      <img
                        src={`${draft.media.thumbnail}?t=${assetCacheBust}`}
                        alt={draft.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.opacity = '0.25';
                        }}
                      />
                    ) : (
                      <span className="text-[11px] text-zinc-500">No thumbnail</span>
                    )}
                  </div>
                </div>

                {/* Ordered Screenshots List */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-300">
                      {isAr
                        ? `معرض السكرينات المرتب (${(draft.media.screenshots || []).length})`
                        : `Ordered Gallery Screenshots (${(draft.media.screenshots || []).length})`}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {(draft.media.screenshots || []).map((shotUrl, idx) => (
                      <div
                        key={`${shotUrl}-${idx}`}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-zinc-950 border border-zinc-800"
                      >
                        <img
                          src={`${shotUrl}?t=${assetCacheBust}`}
                          alt=""
                          className="w-16 h-10 object-cover rounded border border-zinc-800 bg-zinc-900 shrink-0"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.opacity = '0.25';
                          }}
                        />
                        <span
                          dir="ltr"
                          className="flex-1 min-w-0 font-mono text-xs text-zinc-300 truncate"
                        >
                          {shotUrl}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              mutateDraft((c) => ({
                                ...c,
                                media: { ...c.media, thumbnail: shotUrl },
                              }))
                            }
                            title={isAr ? 'تعيين كصورة رئيسية' : 'Set as primary thumbnail'}
                            className="p-1.5 rounded border border-zinc-800 text-zinc-400 hover:text-cyan-300 hover:border-cyan-500/40"
                          >
                            <Star className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() =>
                              mutateDraft((c) => {
                                const arr = [...(c.media.screenshots || [])];
                                [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                                return { ...c, media: { ...c.media, screenshots: arr } };
                              })
                            }
                            className="p-1.5 rounded border border-zinc-800 text-zinc-400 hover:text-zinc-100 disabled:opacity-30"
                            aria-label="Move screenshot up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === (draft.media.screenshots || []).length - 1}
                            onClick={() =>
                              mutateDraft((c) => {
                                const arr = [...(c.media.screenshots || [])];
                                [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                                return { ...c, media: { ...c.media, screenshots: arr } };
                              })
                            }
                            className="p-1.5 rounded border border-zinc-800 text-zinc-400 hover:text-zinc-100 disabled:opacity-30"
                            aria-label="Move screenshot down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              mutateDraft((c) => ({
                                ...c,
                                media: {
                                  ...c.media,
                                  screenshots: (c.media.screenshots || []).filter(
                                    (_, i) => i !== idx
                                  ),
                                },
                              }))
                            }
                            className="p-1.5 rounded border border-zinc-800 text-rose-400 hover:border-rose-500/40"
                            aria-label="Remove screenshot"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      dir="ltr"
                      type="text"
                      value={manualScreenshotInput}
                      onChange={(e) => setManualScreenshotInput(e.target.value)}
                      placeholder={`/assets/03_projects/${draft.slug}/03-extra.webp`}
                      className="flex-1 min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const v = manualScreenshotInput.trim();
                        if (!v) return;
                        mutateDraft((c) => ({
                          ...c,
                          media: {
                            ...c.media,
                            screenshots: [...(c.media.screenshots || []), v],
                          },
                        }));
                        setManualScreenshotInput('');
                      }}
                      className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-200"
                    >
                      {isAr ? '+ إضافة مسار' : '+ Add Path'}
                    </button>
                  </div>
                </div>
              </section>

              {/* 4. Bilingual Verified Metrics */}
              <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {isAr ? 'المؤشرات والأرقام الموثقة (Metrics EN / AR)' : 'Verified Engineering Metrics (EN / AR)'}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      mutateDraft((c) => ({
                        ...c,
                        metrics: [
                          ...c.metrics,
                          { label: 'Metric', value: '100%', context: 'Verified benchmark' },
                        ],
                        ar: {
                          ...c.ar!,
                          metrics: [
                            ...(c.ar?.metrics || []),
                            { label: 'المؤشر', value: '100%', context: 'نتيجة موثقة' },
                          ],
                        },
                      }))
                    }
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-200"
                  >
                    {isAr ? '+ إضافة مؤشر' : '+ Add Metric'}
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.metrics.map((m, idx) => {
                    const arM = draft.ar?.metrics?.[idx] || {
                      label: '',
                      value: m.value,
                      context: '',
                    };
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 flex-1">
                            <span className="text-xs font-mono text-zinc-400">#{idx + 1}</span>
                            <input
                              dir="ltr"
                              type="text"
                              value={m.value}
                              placeholder="Value (e.g. <4ms, 48/48)"
                              onChange={(e) => {
                                const val = e.target.value;
                                mutateDraft((c) => {
                                  const nextEn = [...c.metrics];
                                  nextEn[idx] = { ...nextEn[idx], value: val };
                                  const nextAr = [...(c.ar?.metrics || [])];
                                  if (nextAr[idx]) nextAr[idx] = { ...nextAr[idx], value: val };
                                  return {
                                    ...c,
                                    metrics: nextEn,
                                    ar: { ...c.ar!, metrics: nextAr },
                                  };
                                });
                              }}
                              className="w-44 min-h-[34px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 font-mono text-xs text-cyan-300"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              mutateDraft((c) => ({
                                ...c,
                                metrics: c.metrics.filter((_, i) => i !== idx),
                                ar: {
                                  ...c.ar!,
                                  metrics: (c.ar?.metrics || []).filter((_, i) => i !== idx),
                                },
                              }))
                            }
                            className="p-1.5 text-rose-400 hover:text-rose-300"
                            aria-label="Remove metric"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                          {showEn && (
                            <div dir="ltr" className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={m.label}
                                placeholder="Label (EN)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const next = [...c.metrics];
                                    next[idx] = { ...next[idx], label: e.target.value };
                                    return { ...c, metrics: next };
                                  })
                                }
                                className="min-h-[34px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                              />
                              <input
                                type="text"
                                value={m.context}
                                placeholder="Context (EN)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const next = [...c.metrics];
                                    next[idx] = { ...next[idx], context: e.target.value };
                                    return { ...c, metrics: next };
                                  })
                                }
                                className="min-h-[34px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
                              />
                            </div>
                          )}
                          {showAr && (
                            <div dir="rtl" className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={arM.label}
                                placeholder="العنوان (عربي)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const nextAr = [...(c.ar?.metrics || [])];
                                    while (nextAr.length <= idx) {
                                      nextAr.push({ label: '', value: m.value, context: '' });
                                    }
                                    nextAr[idx] = { ...nextAr[idx], label: e.target.value };
                                    return { ...c, ar: { ...c.ar!, metrics: nextAr } };
                                  })
                                }
                                className="min-h-[34px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                              />
                              <input
                                type="text"
                                value={arM.context}
                                placeholder="السياق (عربي)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const nextAr = [...(c.ar?.metrics || [])];
                                    while (nextAr.length <= idx) {
                                      nextAr.push({ label: '', value: m.value, context: '' });
                                    }
                                    nextAr[idx] = { ...nextAr[idx], context: e.target.value };
                                    return { ...c, ar: { ...c.ar!, metrics: nextAr } };
                                  })
                                }
                                className="min-h-[34px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 5. Tech Stack */}
              <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {isAr ? 'المكدس التقني (Tech Stack)' : 'Tech Stack'}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      mutateDraft((c) => ({
                        ...c,
                        techStack: [...c.techStack, { name: 'New Tool', category: 'Core' }],
                      }))
                    }
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-200"
                  >
                    {isAr ? '+ إضافة تقنية' : '+ Add Tech'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {draft.techStack.map((tech, idx) => (
                    <div
                      key={idx}
                      dir="ltr"
                      className="flex items-center gap-1.5 p-2 rounded-lg bg-zinc-950 border border-zinc-800"
                    >
                      <input
                        type="text"
                        value={tech.name}
                        placeholder="Technology"
                        onChange={(e) =>
                          mutateDraft((c) => {
                            const next = [...c.techStack];
                            next[idx] = { ...next[idx], name: e.target.value };
                            return { ...c, techStack: next };
                          })
                        }
                        className="flex-1 min-w-0 px-2 py-1 rounded bg-zinc-900 border border-zinc-800 font-mono text-xs text-zinc-100"
                      />
                      <input
                        type="text"
                        value={tech.category}
                        placeholder="Layer"
                        onChange={(e) =>
                          mutateDraft((c) => {
                            const next = [...c.techStack];
                            next[idx] = { ...next[idx], category: e.target.value };
                            return { ...c, techStack: next };
                          })
                        }
                        className="w-24 px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-400"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          mutateDraft((c) => ({
                            ...c,
                            techStack: c.techStack.filter((_, i) => i !== idx),
                          }))
                        }
                        className="p-1 text-zinc-500 hover:text-rose-400"
                        aria-label="Remove tech"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Case Study & 4-Step Architecture Pipeline (EN / AR) */}
              <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {isAr
                      ? 'دراسة الحالة وخطوات المعمارية (Case Study & Pipeline)'
                      : 'Case Study & Architecture Pipeline (EN / AR)'}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      mutateDraft((c) => {
                        const nextStepNum = (c.caseStudy.pipelineSteps?.length || 0) + 1;
                        return {
                          ...c,
                          caseStudy: {
                            ...c.caseStudy,
                            pipelineSteps: [
                              ...(c.caseStudy.pipelineSteps || []),
                              {
                                step: nextStepNum,
                                title: `Stage ${nextStepNum}`,
                                description: 'Architecture stage details.',
                              },
                            ],
                          },
                          ar: {
                            ...c.ar!,
                            caseStudy: {
                              ...c.ar!.caseStudy,
                              pipelineSteps: [
                                ...(c.ar?.caseStudy?.pipelineSteps || []),
                                {
                                  step: nextStepNum,
                                  title: `المرحلة ${nextStepNum}`,
                                  description: 'تفاصيل المرحلة المعمارية.',
                                },
                              ],
                            },
                          },
                        };
                      })
                    }
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-200"
                  >
                    {isAr ? '+ إضافة مرحلة' : '+ Add Pipeline Step'}
                  </button>
                </div>

                {/* Problem & Solution */}
                <div
                  className={`grid grid-cols-1 ${
                    editLangView === 'both' ? 'lg:grid-cols-2' : ''
                  } gap-4`}
                >
                  {showEn && (
                    <div dir="ltr" className="space-y-3">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          Production Problem (EN)
                        </label>
                        <textarea
                          rows={3}
                          value={draft.caseStudy.problem}
                          onChange={(e) =>
                            mutateDraft((c) => ({
                              ...c,
                              caseStudy: { ...c.caseStudy, problem: e.target.value },
                            }))
                          }
                          className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          Engineered Solution (EN)
                        </label>
                        <textarea
                          rows={3}
                          value={draft.caseStudy.solution}
                          onChange={(e) =>
                            mutateDraft((c) => ({
                              ...c,
                              caseStudy: { ...c.caseStudy, solution: e.target.value },
                            }))
                          }
                          className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                        />
                      </div>
                    </div>
                  )}

                  {showAr && (
                    <div dir="rtl" className="space-y-3">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          المشكلة الهندسية (عربي)
                        </label>
                        <textarea
                          rows={3}
                          value={draft.ar?.caseStudy.problem || ''}
                          onChange={(e) =>
                            mutateDraft((c) => ({
                              ...c,
                              ar: {
                                ...c.ar!,
                                caseStudy: { ...c.ar!.caseStudy, problem: e.target.value },
                              },
                            }))
                          }
                          className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          الحل المعماري المنفذ (عربي)
                        </label>
                        <textarea
                          rows={3}
                          value={draft.ar?.caseStudy.solution || ''}
                          onChange={(e) =>
                            mutateDraft((c) => ({
                              ...c,
                              ar: {
                                ...c.ar!,
                                caseStudy: { ...c.ar!.caseStudy, solution: e.target.value },
                              },
                            }))
                          }
                          className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Pipeline Steps */}
                <div className="space-y-3 pt-2">
                  {(draft.caseStudy.pipelineSteps || []).map((stepItem, idx) => {
                    const arStep = draft.ar?.caseStudy.pipelineSteps?.[idx] || {
                      step: idx + 1,
                      title: '',
                      description: '',
                    };
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono tabular-nums text-cyan-300">
                            Step {idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              mutateDraft((c) => ({
                                ...c,
                                caseStudy: {
                                  ...c.caseStudy,
                                  pipelineSteps: (c.caseStudy.pipelineSteps || [])
                                    .filter((_, i) => i !== idx)
                                    .map((s, i) => ({ ...s, step: i + 1 })),
                                },
                                ar: {
                                  ...c.ar!,
                                  caseStudy: {
                                    ...c.ar!.caseStudy,
                                    pipelineSteps: (c.ar?.caseStudy.pipelineSteps || [])
                                      .filter((_, i) => i !== idx)
                                      .map((s, i) => ({ ...s, step: i + 1 })),
                                  },
                                },
                              }))
                            }
                            className="p-1 text-rose-400 hover:text-rose-300"
                            aria-label="Remove step"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div
                          className={`grid grid-cols-1 ${
                            editLangView === 'both' ? 'lg:grid-cols-2' : ''
                          } gap-3`}
                        >
                          {showEn && (
                            <div dir="ltr" className="space-y-2">
                              <input
                                type="text"
                                value={stepItem.title}
                                placeholder="Step Title (EN)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const next = [...(c.caseStudy.pipelineSteps || [])];
                                    next[idx] = { ...next[idx], title: e.target.value };
                                    return {
                                      ...c,
                                      caseStudy: { ...c.caseStudy, pipelineSteps: next },
                                    };
                                  })
                                }
                                className="w-full min-h-[34px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                              />
                              <textarea
                                rows={2}
                                value={stepItem.description}
                                placeholder="Step Description (EN)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const next = [...(c.caseStudy.pipelineSteps || [])];
                                    next[idx] = { ...next[idx], description: e.target.value };
                                    return {
                                      ...c,
                                      caseStudy: { ...c.caseStudy, pipelineSteps: next },
                                    };
                                  })
                                }
                                className="w-full p-2.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
                              />
                            </div>
                          )}

                          {showAr && (
                            <div dir="rtl" className="space-y-2">
                              <input
                                type="text"
                                value={arStep.title}
                                placeholder="عنوان المرحلة (عربي)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const nextAr = [...(c.ar?.caseStudy.pipelineSteps || [])];
                                    while (nextAr.length <= idx) {
                                      nextAr.push({
                                        step: nextAr.length + 1,
                                        title: '',
                                        description: '',
                                      });
                                    }
                                    nextAr[idx] = { ...nextAr[idx], title: e.target.value };
                                    return {
                                      ...c,
                                      ar: {
                                        ...c.ar!,
                                        caseStudy: {
                                          ...c.ar!.caseStudy,
                                          pipelineSteps: nextAr,
                                        },
                                      },
                                    };
                                  })
                                }
                                className="w-full min-h-[34px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                              />
                              <textarea
                                rows={2}
                                value={arStep.description}
                                placeholder="وصف المرحلة (عربي)"
                                onChange={(e) =>
                                  mutateDraft((c) => {
                                    const nextAr = [...(c.ar?.caseStudy.pipelineSteps || [])];
                                    while (nextAr.length <= idx) {
                                      nextAr.push({
                                        step: nextAr.length + 1,
                                        title: '',
                                        description: '',
                                      });
                                    }
                                    nextAr[idx] = { ...nextAr[idx], description: e.target.value };
                                    return {
                                      ...c,
                                      ar: {
                                        ...c.ar!,
                                        caseStudy: {
                                          ...c.ar!.caseStudy,
                                          pipelineSteps: nextAr,
                                        },
                                      },
                                    };
                                  })
                                }
                                className="w-full p-2.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 7. Verification Links */}
              <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-3.5">
                <h3 className="text-sm font-semibold text-zinc-100">
                  {isAr ? 'روابط المستودع والعرض الحي' : 'Repository & Verification Links'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">GitHub URL</label>
                    <input
                      dir="ltr"
                      type="url"
                      value={draft.links.github}
                      onChange={(e) =>
                        mutateDraft((c) => ({
                          ...c,
                          links: { ...c.links, github: e.target.value },
                        }))
                      }
                      className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Live Demo URL</label>
                    <input
                      dir="ltr"
                      type="url"
                      value={draft.links.liveDemo || ''}
                      placeholder="Optional"
                      onChange={(e) =>
                        mutateDraft((c) => ({
                          ...c,
                          links: {
                            ...c.links,
                            liveDemo: e.target.value.trim() || null,
                          },
                        }))
                      }
                      className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      Paper / Technical Writeup URL
                    </label>
                    <input
                      dir="ltr"
                      type="url"
                      value={draft.links.paperOrArticle || ''}
                      placeholder="Optional"
                      onChange={(e) =>
                        mutateDraft((c) => ({
                          ...c,
                          links: {
                            ...c.links,
                            paperOrArticle: e.target.value.trim() || null,
                          },
                        }))
                      }
                      className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
                    />
                  </div>
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
