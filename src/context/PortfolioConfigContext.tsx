// Global portfolio configuration, Rule-of-3 URL lens state, and production-gated Studio provider.
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from 'react';
import { PERSONAL_INFO } from '../data/personal';
import { ProjectData } from '../types/project';
import {
  ActiveLens,
  LensConfigOverride,
  PresetLensDefinition,
  PresetLensId,
  buildLensUrl,
  dispatchUrlLanguageSync,
  isLocalStudioEnvironment,
  parsePortfolioUrl,
  resolvePresetLenses,
} from '../utils/urlLens';

export type { ActiveLens, LensConfigOverride, PresetLensDefinition, PresetLensId };
export type VisitorMode = 'all' | 'recruiter' | 'client';

export interface ProjectStudioOverride {
  titleEn?: string;
  titleAr?: string;
  categoryEn?: string;
  categoryAr?: string;
  statusEn?: string;
  statusAr?: string;
  taglineEn?: string;
  taglineAr?: string;
  github?: string;
  liveDemo?: string;
  thumbnail?: string;
}

export interface CustomStudioProject extends ProjectData {
  titleAr?: string;
  categoryAr?: string;
  statusAr?: string;
  taglineAr?: string;
  problemAr?: string;
  solutionAr?: string;
}

export interface PortfolioStudioConfig {
  version: number;
  updatedAt: string;
  hero: {
    nameEn: string;
    nameAr: string;
    titleEn: string;
    titleAr: string;
    taglineEn: string;
    taglineAr: string;
    subtitleEn: string;
    subtitleAr: string;
    statusBadgeEn: string;
    statusBadgeAr: string;
    availabilityEn: string;
    availabilityAr: string;
    slotsBadgeEn: string;
    slotsBadgeAr: string;
  };
  contact: {
    email: string;
    phone: string;
    rawPhone: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    certificatesUrl: string;
    bioEn: string;
    bioAr: string;
  };
  settings: {
    enableAmbientMotion: boolean;
    defaultVisitorMode: VisitorMode;
  };
  lenses: Record<string, LensConfigOverride>;
  projectOverrides: Record<string, ProjectStudioOverride>;
  customProjects: CustomStudioProject[];
  hiddenProjectIds: string[];
}

export const DEFAULT_STUDIO_CONFIG: PortfolioStudioConfig = {
  version: 2,
  updatedAt: new Date().toISOString(),
  hero: {
    nameEn: PERSONAL_INFO.name,
    nameAr: PERSONAL_INFO.arabicName,
    titleEn: PERSONAL_INFO.title,
    titleAr: 'مهندس أنظمة الذكاء الاصطناعي وتعلّم الآلة',
    taglineEn: PERSONAL_INFO.tagline,
    taglineAr: 'أبني أنظمة ذكاء اصطناعي تصمد في بيئات الإنتاج الفعلي.',
    subtitleEn: PERSONAL_INFO.subtitle,
    subtitleAr:
      'أنظمة Clinical RAG بإسناد دقيق للمصادر، وAgent Workflows بحواجز أمان، وواجهات ML APIs مدعومة باختبارات وأداء مُقاس.',
    statusBadgeEn: 'PRODUCTION READY',
    statusBadgeAr: 'جاهز للإنتاج الفعلي',
    availabilityEn: 'Open for Select Engagements',
    availabilityAr: 'متاح للمشاريع الجديدة',
    slotsBadgeEn: '2 ENGAGEMENT SLOTS OPEN',
    slotsBadgeAr: 'متاح لاستقبال مشروعين جديدين',
  },
  contact: {
    email: PERSONAL_INFO.email,
    phone: PERSONAL_INFO.phone,
    rawPhone: PERSONAL_INFO.rawPhone,
    github: PERSONAL_INFO.github,
    linkedin: PERSONAL_INFO.linkedin,
    resumeUrl: PERSONAL_INFO.resumeUrl,
    certificatesUrl: PERSONAL_INFO.certificatesUrl,
    bioEn:
      'Mustafa Ashraf — Production AI & ML Systems Engineer and Technical Trainer (DEPI, NTI, CREATIVA) specializing in citation-grounded Clinical RAG, stateful LangGraph multi-agent workflows (48/48 CI tests), and sub-4ms quantized ML microservices.',
    bioAr:
      'مصطفى أشرف، مهندس أنظمة ذكاء اصطناعي وتعلّم آلة للإنتاج ومدرب تقني معتمد (DEPI, NTI, CREATIVA)، متخصص في بناء أنظمة Clinical RAG الموثقة بالمراجع، والوكلاء متعددي الحالات بـ LangGraph، وخدمات الاستدلال فائقة السرعة (<4ms).',
  },
  settings: {
    enableAmbientMotion: true,
    defaultVisitorMode: 'all',
  },
  lenses: {},
  projectOverrides: {},
  customProjects: [],
  hiddenProjectIds: [],
};

export const LOCAL_STORAGE_KEY = 'mustafa_portfolio_studio_config_v1';
const VISITOR_MODE_KEY = 'mustafa_portfolio_visitor_mode_v1';

interface ToastItem {
  id: number;
  message: string;
  tone?: 'cyan' | 'emerald';
}

export interface NavigateLensQuery {
  forClient?: string | null;
  slugs?: string[];
  lang?: 'en' | 'ar' | null;
}

export interface PortfolioConfigContextValue {
  config: PortfolioStudioConfig;
  visitorMode: VisitorMode;
  setVisitorMode: (mode: VisitorMode) => void;
  updateConfig: (updater: (prev: PortfolioStudioConfig) => PortfolioStudioConfig) => void;
  resetConfigToDefaults: () => void;
  saveConfigToRepoDisk: () => Promise<{ ok: boolean; error?: string }>;
  isLocalDiskWritable: boolean;
  hasUnsavedLocalDraft: boolean;
  downloadVCard: (lang: 'en' | 'ar') => void;
  copyExecutiveBio: (lang: 'en' | 'ar') => void;
  showToast: (message: string, tone?: 'cyan' | 'emerald') => void;
  isStudioOpen: boolean;
  setIsStudioOpen: (open: boolean) => void;
  terminalMode: boolean;
  toggleTerminalMode: () => void;
  activeLens: ActiveLens;
  allLenses: PresetLensDefinition[];
  navigateToLens: (lensIdOrPath: string, customQuery?: NavigateLensQuery) => void;
  isStudioRoute: boolean;
  isLocalStudioAllowed: boolean;
}

const PortfolioConfigContext = createContext<PortfolioConfigContextValue | undefined>(undefined);

function mergeConfig(
  base: PortfolioStudioConfig,
  partial?: Partial<PortfolioStudioConfig> | null
): PortfolioStudioConfig {
  if (!partial) return base;
  return {
    ...base,
    ...partial,
    hero: { ...base.hero, ...(partial.hero || {}) },
    contact: { ...base.contact, ...(partial.contact || {}) },
    settings: { ...base.settings, ...(partial.settings || {}) },
    lenses: { ...base.lenses, ...(partial.lenses || {}) },
    projectOverrides: { ...base.projectOverrides, ...(partial.projectOverrides || {}) },
    customProjects: Array.isArray(partial.customProjects)
      ? partial.customProjects
      : base.customProjects,
    hiddenProjectIds: Array.isArray(partial.hiddenProjectIds)
      ? partial.hiddenProjectIds
      : base.hiddenProjectIds,
  };
}

export const PortfolioConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isLocalStudioAllowed = useMemo(() => isLocalStudioEnvironment(), []);

  const [config, setConfig] = useState<PortfolioStudioConfig>(() => {
    try {
      const localDraft = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (localDraft) {
        return mergeConfig(DEFAULT_STUDIO_CONFIG, JSON.parse(localDraft));
      }
    } catch {}
    return DEFAULT_STUDIO_CONFIG;
  });

  const [hasUnsavedLocalDraft, setHasUnsavedLocalDraft] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(LOCAL_STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const [visitorMode, setVisitorModeState] = useState<VisitorMode>(() => {
    try {
      const saved = sessionStorage.getItem(VISITOR_MODE_KEY) as VisitorMode | null;
      if (saved === 'all' || saved === 'recruiter' || saved === 'client') return saved;
    } catch {}
    return 'all';
  });

  const [urlState, setUrlState] = useState<{ pathname: string; search: string }>(() => ({
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    search: typeof window !== 'undefined' ? window.location.search : '',
  }));

  const lastPublicUrlRef = useRef<string>('/');

  const parsedRoute = useMemo(
    () =>
      parsePortfolioUrl(urlState.pathname, urlState.search, {
        lensOverrides: config.lenses,
        extraValidSlugs: config.customProjects.map((p) => p.slug),
        allowStudio: isLocalStudioAllowed,
      }),
    [urlState.pathname, urlState.search, config.lenses, config.customProjects, isLocalStudioAllowed]
  );

  const allLenses = useMemo(() => resolvePresetLenses(config.lenses), [config.lenses]);

  const [isLocalDiskWritable, setIsLocalDiskWritable] = useState(false);
  const [isStudioOpen, setIsStudioOpenState] = useState<boolean>(
    () => isLocalStudioAllowed && parsedRoute.isStudioRoute
  );
  const [terminalMode, setTerminalMode] = useState(false);
  const [toast, setToast] = useState<ToastItem | null>(null);

  // Track last non-studio public URL so closing /studio returns to the exact active lens
  useEffect(() => {
    if (!parsedRoute.isStudioRoute) {
      lastPublicUrlRef.current = `${urlState.pathname}${urlState.search}` || '/';
    }
  }, [parsedRoute.isStudioRoute, urlState.pathname, urlState.search]);

  // Synchronize URL language prefix (/ar or /en) and enforce production /studio security gate
  useEffect(() => {
    if (parsedRoute.urlLang === 'ar' || parsedRoute.urlLang === 'en') {
      dispatchUrlLanguageSync(parsedRoute.urlLang);
    }

    if (!isLocalStudioAllowed) {
      const segs = urlState.pathname.split('/').filter(Boolean);
      const isRawStudio =
        segs[0]?.toLowerCase() === 'studio' ||
        ((segs[0]?.toLowerCase() === 'ar' || segs[0]?.toLowerCase() === 'en') &&
          segs[1]?.toLowerCase() === 'studio');
      if (isRawStudio) {
        const cleanTarget = parsedRoute.urlLang === 'ar' ? '/ar' : '/';
        window.history.replaceState(null, '', cleanTarget);
        setUrlState({ pathname: cleanTarget, search: '' });
      }
      if (isStudioOpen) {
        setIsStudioOpenState(false);
      }
      return;
    }

    if (parsedRoute.isStudioRoute && !isStudioOpen) {
      setIsStudioOpenState(true);
    }
  }, [
    parsedRoute.urlLang,
    parsedRoute.isStudioRoute,
    isLocalStudioAllowed,
    urlState.pathname,
    isStudioOpen,
  ]);

  // Listen for browser back/forward navigation (popstate) and cross-tab/iframe config updates
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      const nextSearch = window.location.search;
      setUrlState({ pathname: nextPath, search: nextSearch });
      const nextParsed = parsePortfolioUrl(nextPath, nextSearch, {
        lensOverrides: config.lenses,
        allowStudio: isLocalStudioAllowed,
      });
      if (isLocalStudioAllowed) {
        setIsStudioOpenState(nextParsed.isStudioRoute);
      } else {
        setIsStudioOpenState(false);
      }
      if (nextParsed.urlLang) {
        dispatchUrlLanguageSync(nextParsed.urlLang);
      }
    };

    const handleStorageSync = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY) {
        if (e.newValue) {
          try {
            setConfig(mergeConfig(DEFAULT_STUDIO_CONFIG, JSON.parse(e.newValue)));
            setHasUnsavedLocalDraft(true);
          } catch {}
        } else {
          fetch('/portfolio-config.json', { cache: 'no-cache' })
            .then((r) => (r.ok ? r.json() : null))
            .then((remoteJson) => {
              setConfig(mergeConfig(DEFAULT_STUDIO_CONFIG, remoteJson));
              setHasUnsavedLocalDraft(false);
            })
            .catch(() => {});
        }
      }
    };

    const handlePreviewMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'PORTFOLIO_STUDIO_CONFIG_SYNC' && e.data?.config) {
        setConfig(mergeConfig(DEFAULT_STUDIO_CONFIG, e.data.config));
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('storage', handleStorageSync);
    window.addEventListener('message', handlePreviewMessage);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('storage', handleStorageSync);
      window.removeEventListener('message', handlePreviewMessage);
    };
  }, [config.lenses, isLocalStudioAllowed]);

  const toggleTerminalMode = useCallback(() => {
    setTerminalMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('theme-crt-terminal');
      } else {
        document.documentElement.classList.remove('theme-crt-terminal');
      }
      return next;
    });
  }, []);

  const showToast = useCallback((message: string, tone: 'cyan' | 'emerald' = 'emerald') => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3000);
  }, []);

  // Load published /portfolio-config.json on mount (unless overridden by an active local Studio draft)
  useEffect(() => {
    fetch('/portfolio-config.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((remoteJson) => {
        if (!remoteJson) return;
        let hasDraft = false;
        try {
          hasDraft = Boolean(localStorage.getItem(LOCAL_STORAGE_KEY));
        } catch {}
        if (!hasDraft) {
          const merged = mergeConfig(DEFAULT_STUDIO_CONFIG, remoteJson);
          setConfig(merged);
          try {
            if (!sessionStorage.getItem(VISITOR_MODE_KEY) && merged.settings.defaultVisitorMode) {
              setVisitorModeState(merged.settings.defaultVisitorMode);
            }
          } catch {}
        }
      })
      .catch(() => {});

    // Check if Vite local disk-write plugin is active (only true in local `npm run dev`)
    if (import.meta.env.DEV && isLocalStudioAllowed) {
      fetch('/__studio/ping')
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.writable) setIsLocalDiskWritable(true);
        })
        .catch(() => {});
    }
  }, [isLocalStudioAllowed]);

  // Local-only Studio triggers: URL hash (#studio) or Ctrl+Shift+E. Completely inert on production!
  useEffect(() => {
    if (!isLocalStudioAllowed) return;

    const checkHash = () => {
      const h = window.location.hash.toLowerCase();
      if (h === '#studio' || h === '#admin' || h === '#dashboard') {
        window.history.replaceState(null, '', '/studio');
        setUrlState({ pathname: '/studio', search: '' });
        setIsStudioOpenState(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);

    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setIsStudioOpenState((prev) => {
          const next = !prev;
          if (next) {
            if (window.location.pathname !== '/studio') {
              lastPublicUrlRef.current = `${window.location.pathname}${window.location.search}` || '/';
              window.history.pushState(null, '', '/studio');
              setUrlState({ pathname: '/studio', search: '' });
            }
          } else {
            const backTarget =
              lastPublicUrlRef.current && !lastPublicUrlRef.current.startsWith('/studio')
                ? lastPublicUrlRef.current
                : '/';
            window.history.pushState(null, '', backTarget);
            const [p, q] = backTarget.split('?', 2);
            setUrlState({ pathname: p || '/', search: q ? `?${q}` : '' });
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleShortcut);

    return () => {
      window.removeEventListener('hashchange', checkHash);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, [isLocalStudioAllowed]);

  const navigateToLens = useCallback(
    (lensIdOrPath: string, customQuery?: NavigateLensQuery) => {
      const nextUrl = buildLensUrl(lensIdOrPath, customQuery?.lang, {
        forClient: customQuery && 'forClient' in customQuery ? customQuery.forClient : undefined,
        slugs: customQuery?.slugs,
      });

      const currentFull = `${window.location.pathname}${window.location.search}`;
      if (nextUrl !== currentFull) {
        window.history.pushState(null, '', nextUrl);
      }

      const [nextPathname, nextQuery] = nextUrl.split('?', 2);
      setUrlState({
        pathname: nextPathname || '/',
        search: nextQuery ? `?${nextQuery}` : '',
      });

      const nextParsed = parsePortfolioUrl(
        nextPathname || '/',
        nextQuery ? `?${nextQuery}` : '',
        {
          lensOverrides: config.lenses,
          allowStudio: isLocalStudioAllowed,
        }
      );

      if (nextParsed.urlLang) {
        dispatchUrlLanguageSync(nextParsed.urlLang);
      }
      if (isLocalStudioAllowed) {
        setIsStudioOpenState(nextParsed.isStudioRoute);
      }
    },
    [config.lenses, isLocalStudioAllowed]
  );

  const setVisitorMode = useCallback((mode: VisitorMode) => {
    setVisitorModeState(mode);
    try {
      sessionStorage.setItem(VISITOR_MODE_KEY, mode);
    } catch {}
  }, []);

  const updateConfig = useCallback(
    (updater: (prev: PortfolioStudioConfig) => PortfolioStudioConfig) => {
      setConfig((prev) => {
        const next = {
          ...updater(prev),
          updatedAt: new Date().toISOString(),
        };
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
          setHasUnsavedLocalDraft(true);
        } catch {}
        return next;
      });
    },
    []
  );

  const resetConfigToDefaults = useCallback(() => {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch {}
    setHasUnsavedLocalDraft(false);
    setConfig(DEFAULT_STUDIO_CONFIG);
  }, []);

  const saveConfigToRepoDisk = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/__studio/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Portfolio-Studio': '1',
        },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        try {
          localStorage.removeItem(LOCAL_STORAGE_KEY);
        } catch {}
        setHasUnsavedLocalDraft(false);
        return { ok: true };
      }
      return { ok: false, error: data?.error || 'Save failed' };
    } catch (err) {
      return { ok: false, error: String(err) };
    }
  }, [config]);

  const downloadVCard = useCallback(
    (lang: 'en' | 'ar') => {
      const vcardLines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${config.hero.nameEn}`,
        `N:Ashraf;Mustafa;;;`,
        `NICKNAME:${config.hero.nameAr}`,
        `TITLE:${config.hero.titleEn}`,
        `ORG:Mustafa.AI Systems Engineering`,
        `EMAIL;TYPE=INTERNET,WORK:${config.contact.email}`,
        `TEL;TYPE=CELL,VOICE:${config.contact.phone}`,
        `URL:https://mustafa-ashraf.com/`,
        `X-SOCIALPROFILE;TYPE=github:${config.contact.github}`,
        `X-SOCIALPROFILE;TYPE=linkedin:${config.contact.linkedin}`,
        `NOTE:${config.contact.bioEn.replace(/\n/g, ' ')}`,
        'END:VCARD',
      ].join('\r\n');

      const blob = new Blob([vcardLines], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Mustafa-Ashraf-AI-Engineer.vcf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast(
        lang === 'ar'
          ? 'تم تحميل بطاقة الأعمال الرقمية (vCard) بنجاح!'
          : 'Digital Business Card (.vcf) downloaded!',
        'cyan'
      );
    },
    [config.hero, config.contact, showToast]
  );

  const fallbackCopyText = (text: string) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {}
  };

  const copyTextSafe = (text: string) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {
        fallbackCopyText(text);
      });
      return;
    }
    fallbackCopyText(text);
  };

  const copyExecutiveBio = useCallback(
    (lang: 'en' | 'ar') => {
      const bioText = lang === 'ar' ? config.contact.bioAr : config.contact.bioEn;
      copyTextSafe(bioText);
      showToast(
        lang === 'ar'
          ? 'تم نسخ النبذة التعريفية الرسمية للحافظة!'
          : 'Executive bio copied to clipboard!',
        'emerald'
      );
    },
    [config.contact.bioAr, config.contact.bioEn, showToast]
  );

  const handleSetStudioOpen = useCallback(
    (open: boolean) => {
      if (!isLocalStudioAllowed) {
        setIsStudioOpenState(false);
        return;
      }
      setIsStudioOpenState(open);
      if (open) {
        if (!window.location.pathname.startsWith('/studio')) {
          lastPublicUrlRef.current = `${window.location.pathname}${window.location.search}` || '/';
          window.history.pushState(null, '', '/studio');
          setUrlState({ pathname: '/studio', search: '' });
        }
      } else {
        const backTarget =
          lastPublicUrlRef.current && !lastPublicUrlRef.current.startsWith('/studio')
            ? lastPublicUrlRef.current
            : '/';
        window.history.pushState(null, '', backTarget);
        const [p, q] = backTarget.split('?', 2);
        setUrlState({ pathname: p || '/', search: q ? `?${q}` : '' });
      }
    },
    [isLocalStudioAllowed]
  );

  return (
    <PortfolioConfigContext.Provider
      value={{
        config,
        visitorMode,
        setVisitorMode,
        updateConfig,
        resetConfigToDefaults,
        saveConfigToRepoDisk,
        isLocalDiskWritable,
        hasUnsavedLocalDraft,
        downloadVCard,
        copyExecutiveBio,
        showToast,
        isStudioOpen: isLocalStudioAllowed && (isStudioOpen || parsedRoute.isStudioRoute),
        setIsStudioOpen: handleSetStudioOpen,
        terminalMode,
        toggleTerminalMode,
        activeLens: parsedRoute.activeLens,
        allLenses,
        navigateToLens,
        isStudioRoute: isLocalStudioAllowed && parsedRoute.isStudioRoute,
        isLocalStudioAllowed,
      }}
    >
      {children}

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 inset-x-0 z-[140] flex justify-center px-4 pointer-events-none toast-container-print"
        >
          <div className="px-4 py-2.5 rounded-full bg-zinc-900/95 backdrop-blur-md border border-cyan-500/50 shadow-2xl shadow-cyan-950/50 flex items-center gap-2.5 text-xs font-mono text-zinc-100 toast-slide-up max-w-[92vw]">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                toast.tone === 'cyan' ? 'bg-cyan-400' : 'bg-emerald-400'
              }`}
            />
            <span className="truncate">{toast.message}</span>
          </div>
        </div>
      )}
    </PortfolioConfigContext.Provider>
  );
};

export const usePortfolioConfig = (): PortfolioConfigContextValue => {
  const ctx = useContext(PortfolioConfigContext);
  if (!ctx) {
    throw new Error('usePortfolioConfig must be used inside PortfolioConfigProvider');
  }
  return ctx;
};
