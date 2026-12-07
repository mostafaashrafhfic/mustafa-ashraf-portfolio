// Standalone local-only Portfolio Engineering Studio (/studio) orchestrating 5 Operate-mode workspaces.
import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Columns2,
  FolderKanban,
  GitBranch,
  HardDrive,
  Languages,
  Link2,
  Save,
  Sliders,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { getBaseProjects } from '../data/projects';
import { ProjectData } from '../types/project';
import { isLocalStudioEnvironment } from '../utils/urlLens';
import { ensureEditableProject, fetchDiskProjects } from './studio/studioApi';
import { ProjectsMediaTab } from './studio/ProjectsMediaTab';
import { LensesDealRoomTab } from './studio/LensesDealRoomTab';
import { IdentityConfigTab } from './studio/IdentityConfigTab';
import { LiveSplitPreviewTab } from './studio/LiveSplitPreviewTab';
import { GitPublishTab } from './studio/GitPublishTab';

type StudioTabId = 'projects' | 'lenses' | 'identity' | 'preview' | 'publish';

export const PortfolioStudioDashboard: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const isAr = language === 'ar';
  const {
    isStudioOpen,
    isStudioRoute,
    isLocalStudioAllowed,
    setIsStudioOpen,
    isLocalDiskWritable,
    hasUnsavedLocalDraft,
    saveConfigToRepoDisk,
    showToast,
  } = usePortfolioConfig();

  const [activeTab, setActiveTab] = useState<StudioTabId>('projects');
  const [diskProjects, setDiskProjects] = useState<ProjectData[]>(() =>
    getBaseProjects().map((p) => ensureEditableProject(p))
  );
  const [previewRoute, setPreviewRoute] = useState<string>('flagship');
  const [previewLang, setPreviewLang] = useState<'en' | 'ar'>(language);
  const [isSavingGlobal, setIsSavingGlobal] = useState(false);

  const isVisible =
    isLocalStudioAllowed &&
    isLocalStudioEnvironment() &&
    (isStudioOpen || isStudioRoute);

  useEffect(() => {
    if (!isVisible || !isLocalDiskWritable) return;
    fetchDiskProjects().then((res) => {
      if (res.ok && res.projects.length > 0) {
        setDiskProjects(res.projects);
      }
    });
  }, [isVisible, isLocalDiskWritable]);

  // Alt+1..Alt+5 quick keyboard tab switching
  useEffect(() => {
    if (!isVisible) return;
    const order: StudioTabId[] = ['projects', 'lenses', 'identity', 'preview', 'publish'];
    const handleKey = (e: KeyboardEvent) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < order.length) {
          e.preventDefault();
          setActiveTab(order[idx]);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isVisible]);

  // Strict production security gate: render nothing outside localhost/dev
  if (!isVisible) {
    return null;
  }

  const handleGlobalSaveConfig = async () => {
    setIsSavingGlobal(true);
    const res = await saveConfigToRepoDisk();
    setIsSavingGlobal(false);
    showToast(
      res.ok
        ? isAr
          ? 'تم حفظ public/portfolio-config.json بنجاح'
          : 'Saved public/portfolio-config.json to disk'
        : isAr
        ? `فشل الحفظ: ${res.error}`
        : `Save failed: ${res.error}`,
      res.ok ? 'emerald' : 'cyan'
    );
  };

  const tabs: {
    id: StudioTabId;
    icon: React.ElementType;
    labelEn: string;
    labelAr: string;
  }[] = [
    {
      id: 'projects',
      icon: FolderKanban,
      labelEn: 'Projects & Media',
      labelAr: 'المشاريع والوسائط',
    },
    {
      id: 'lenses',
      icon: Link2,
      labelEn: 'URL Lenses & Deal-Room',
      labelAr: 'عدسات الروابط والعملاء',
    },
    {
      id: 'identity',
      icon: UserCheck,
      labelEn: 'Identity & Contact',
      labelAr: 'الهوية والتواصل',
    },
    {
      id: 'preview',
      icon: Columns2,
      labelEn: 'Live Split Preview',
      labelAr: 'المعاينة الحية المزدوجة',
    },
    {
      id: 'publish',
      icon: GitBranch,
      labelEn: 'Git & Vercel Publish',
      labelAr: 'النشر إلى Git وVercel',
    },
  ];

  return (
    <div
      role="region"
      aria-label={isAr ? 'استوديو إدارة البورتفوليو المحلي' : 'Local Portfolio Engineering Studio'}
      className="fixed inset-0 z-[120] bg-zinc-950 text-zinc-100 flex flex-col overflow-hidden selection:bg-cyan-500/25 selection:text-cyan-200"
    >
      {/* Top Studio Cockpit Header */}
      <header className="px-4 sm:px-6 py-3 bg-zinc-900 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-zinc-950 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shrink-0">
            <Sliders className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-sm sm:text-base font-semibold text-zinc-100 truncate">
                {isAr ? 'استوديو إدارة البورتفوليو المحلي' : 'Portfolio Engineering Studio'}
              </h1>
              <span
                dir="ltr"
                className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-cyan-300"
              >
                /studio
              </span>
              {isLocalDiskWritable ? (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-[11px] text-emerald-300">
                  <HardDrive className="w-3 h-3" />
                  <span>{isAr ? 'متصل بملفات القرص' : 'Disk Read/Write Active'}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-950 border border-zinc-700 text-[11px] text-zinc-400">
                  <span>{isAr ? 'وضع المعاينة فقط' : 'Preview Mode'}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasUnsavedLocalDraft && isLocalDiskWritable && (
            <button
              type="button"
              disabled={isSavingGlobal}
              onClick={handleGlobalSaveConfig}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 text-xs font-semibold transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>
                {isSavingGlobal
                  ? isAr
                    ? 'جاري الحفظ...'
                    : 'Saving...'
                  : isAr
                  ? 'حفظ الإعدادات'
                  : 'Save Config'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleLanguage}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-xs text-zinc-200 transition-colors"
          >
            <Languages className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono">{isAr ? 'EN' : 'AR'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsStudioOpen(false)}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-950 hover:bg-zinc-800 text-xs font-medium text-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{isAr ? 'العودة إلى البورتفوليو' : 'Return to Portfolio'}</span>
          </button>
        </div>
      </header>

      {/* 5-Tab Workspace Navigation */}
      <nav
        aria-label={isAr ? 'أقسام الاستوديو' : 'Studio sections'}
        className="px-4 sm:px-6 bg-zinc-900/60 border-b border-zinc-800 flex items-center gap-1.5 overflow-x-auto shrink-0"
      >
        {tabs.map((tab, idx) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[42px] px-3.5 py-2 border-b-2 text-xs font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                active
                  ? 'border-cyan-400 text-cyan-300 bg-zinc-950/50'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              <span
                dir="ltr"
                className="hidden sm:inline text-[10px] font-mono tabular-nums text-zinc-500"
              >
                Alt+{idx + 1}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Active Workspace Tab Body */}
      <main className="flex-1 min-h-0 overflow-hidden">
        {activeTab === 'projects' && (
          <ProjectsMediaTab
            isAr={isAr}
            onProjectsChanged={(updated) => setDiskProjects(updated)}
          />
        )}

        {activeTab === 'lenses' && (
          <LensesDealRoomTab
            isAr={isAr}
            diskProjects={diskProjects}
            onOpenInPreview={(relativeUrl, lang) => {
              setPreviewRoute(relativeUrl);
              setPreviewLang(lang);
              setActiveTab('preview');
            }}
          />
        )}

        {activeTab === 'identity' && <IdentityConfigTab isAr={isAr} />}

        {activeTab === 'preview' && (
          <LiveSplitPreviewTab
            isAr={isAr}
            initialPreviewPath={previewRoute}
            initialPreviewLang={previewLang}
          />
        )}

        {activeTab === 'publish' && <GitPublishTab isAr={isAr} />}
      </main>
    </div>
  );
};
