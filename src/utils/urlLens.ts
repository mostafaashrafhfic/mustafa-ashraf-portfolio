// Client-side Rule-of-3 URL lens router, language prefix synchronizer, and Deal-Room link builder.

export type PresetLensId =
  | 'flagship'
  | 'ai'
  | 'rag'
  | 'agents'
  | 'automation'
  | 'ml'
  | 'apps'
  | 'media';

export interface PresetLensDefinition {
  id: PresetLensId;
  path: string;
  labelEn: string;
  labelAr: string;
  slugs: string[];
  heroTitleEn: string;
  heroTitleAr: string;
  heroSubtitleEn: string;
  heroSubtitleAr: string;
  ctaEn: string;
  ctaAr: string;
}

export type LensConfigOverride = Partial<Omit<PresetLensDefinition, 'id' | 'path'>>;

export interface ActiveLens {
  id: string;
  path: string;
  labelEn: string;
  labelAr: string;
  slugs: string[];
  clientName: string | null;
  isCustomDealRoom: boolean;
  heroTitleEn?: string;
  heroTitleAr?: string;
  heroSubtitleEn?: string;
  heroSubtitleAr?: string;
  ctaEn?: string;
  ctaAr?: string;
}

export interface ParsedUrlState {
  urlLang: 'en' | 'ar' | null;
  isStudioRoute: boolean;
  activeLens: ActiveLens;
  rawPathname: string;
  rawSearch: string;
}

export const PORTFOLIO_URL_LANG_EVENT = 'portfolio-url-lang';
export const PRODUCTION_ORIGIN = 'https://mustafa-ashraf.com';

export const KNOWN_SHOWCASE_SLUGS: readonly string[] = [
  'oncorag',
  'aistudio-gateway',
  'urbanmind-ai',
  'desktop-pilot',
  'chef-ai-pro',
  'smart-ledger-v6',
  'careerpilot-ai',
  'fillbridge',
  'momation-studio',
  'sentiment-onnx',
  'sawt-studio',
] as const;

const LEGACY_SLUG_ALIASES: Record<string, string> = {
  chef_ai: 'chef-ai-pro',
  'chef-ai': 'chef-ai-pro',
  womens_clothing_sentiment: 'sentiment-onnx',
  'womens-clothing-sentiment': 'sentiment-onnx',
};

const SAFE_SLUG_REGEX = /^[a-z0-9-]+$/;
const STUDIO_HASHES = new Set(['#studio', '#admin', '#dashboard']);

export const PRESET_LENSES: PresetLensDefinition[] = [
  {
    id: 'flagship',
    path: '/',
    labelEn: 'Flagship Trio',
    labelAr: 'الثلاثية الرئيسية',
    slugs: ['oncorag', 'aistudio-gateway', 'urbanmind-ai'],
    heroTitleEn: 'Production AI Systems Engineered with Strict Performance Bounds',
    heroTitleAr: 'هندسة أنظمة ذكاء اصطناعي إنتاجية بأداء وحسابات دقيقة',
    heroSubtitleEn:
      'Citation-grounded Clinical RAG, multi-process LLM gateways, and spatial ML decision twins — backed by automated tests and measured latency.',
    heroSubtitleAr:
      'أنظمة Clinical RAG موثقة بالمراجع، وبوابات نماذج متعددة العمليات، وتوائم رقمية مكانية، مدعومة باختبارات آلية وزمن استجابة مُقاس.',
    ctaEn: 'Inspect Flagship Systems',
    ctaAr: 'استعراض الأنظمة الرئيسية',
  },
  {
    id: 'ai',
    path: '/ai',
    labelEn: 'AI Engineering',
    labelAr: 'هندسة الذكاء الاصطناعي',
    slugs: ['oncorag', 'aistudio-gateway', 'chef-ai-pro'],
    heroTitleEn: 'High-Throughput Local LLM Gateways & Multimodal Engines',
    heroTitleAr: 'بوابات نماذج لغوية عالية الإنتاجية ومحركات متعددة الوسائط',
    heroSubtitleEn:
      'End-to-end LLM orchestration, hybrid vector retrieval, quota-aware model routing, and runtime safety guardrails.',
    heroSubtitleAr:
      'تنسيق متكامل للنماذج اللغوية، واسترجاع متجهات هجين، وتوجيه ذكي للحصص، وحواجز أمان وقت التشغيل.',
    ctaEn: 'Inspect AI Systems',
    ctaAr: 'فحص أنظمة الذكاء الاصطناعي',
  },
  {
    id: 'rag',
    path: '/rag',
    labelEn: 'Hybrid RAG',
    labelAr: 'أنظمة RAG الهجينة',
    slugs: ['oncorag', 'urbanmind-ai', 'careerpilot-ai'],
    heroTitleEn: 'Deterministic Retrieval & Clinical-Grade Hybrid Indexing',
    heroTitleAr: 'استرجاع دقيق وفهرسة هجينة للمجالات الحساسة والطبية',
    heroSubtitleEn:
      'Layout-aware document indexing, dense-sparse hybrid search, deterministic clinical scoring, and line-level source attribution.',
    heroSubtitleAr:
      'فهرسة واعية ببنية المستندات، وبحث هجين متجهي ونصي، وتقييم سريري حتمي، وإسناد دقيق للمصادر.',
    ctaEn: 'Explore RAG Architectures',
    ctaAr: 'استكشاف معماريات الـ RAG',
  },
  {
    id: 'agents',
    path: '/agents',
    labelEn: 'Agents & MCP',
    labelAr: 'الوكلاء وبروتوكول MCP',
    slugs: ['aistudio-gateway', 'desktop-pilot', 'chef-ai-pro'],
    heroTitleEn: 'Cyclical State Machines & Resilient Agentic Workflows',
    heroTitleAr: 'وكلاء ذاتيو التحكم وآلات حالة دائرية للمهام المعقدة',
    heroSubtitleEn:
      'Cyclic LangGraph state machines (48/48 CI tests), multi-account gateway routing, and OS-level perception under <250ms.',
    heroSubtitleAr:
      'آلات حالة دورية عبر LangGraph (48/48 اختبار CI)، وتوجيه متعدد الحسابات، وإدراك لنظام التشغيل في أقل من 250ms.',
    ctaEn: 'Inspect Agent Systems',
    ctaAr: 'فحص أنظمة الوكلاء',
  },
  {
    id: 'automation',
    path: '/automation',
    labelEn: 'Automation',
    labelAr: 'الأتمتة الذكية',
    slugs: ['desktop-pilot', 'fillbridge', 'momation-studio'],
    heroTitleEn: 'Consent-First OS & Remote Desktop Protocol Automation',
    heroTitleAr: 'أتمتة آمنة لأنظمة التشغيل والتحكم عن بعد بإذن مسبق',
    heroSubtitleEn:
      'Windows UIA & bilingual OCR agents, privacy-strict Manifest V3 extensions, and zero-browser social publishing pipelines.',
    heroSubtitleAr:
      'وكلاء Windows UIA مع OCR ثنائي اللغة، وإضافات متصفح MV3 صارمة الخصوصية، وخطوط نشر مباشر عبر الـ API.',
    ctaEn: 'View Automation Work',
    ctaAr: 'عرض مشاريع الأتمتة',
  },
  {
    id: 'ml',
    path: '/ml',
    labelEn: 'ML & Spatial Data',
    labelAr: 'تعلّم الآلة والبيانات المكانية',
    slugs: ['urbanmind-ai', 'sentiment-onnx', 'oncorag'],
    heroTitleEn: 'Optimized Inference, Spatial Modeling & Statistical Counterfactuals',
    heroTitleAr: 'استدلال مخفف، ونمذجة مكانية ومحاكاة إحصائية',
    heroSubtitleEn:
      '19-architecture empirical benchmarks, INT8 CPU quantization, and GeoTIFF/Parquet geospatial risk pipelines.',
    heroSubtitleAr:
      'مقارنات تجريبية لـ 19 معمارية، وتكميم INT8 على المعالج، وخطوط تحليل مكاني بـ GeoTIFF وParquet.',
    ctaEn: 'Review ML Benchmarks',
    ctaAr: 'مراجعة معايير تعلّم الآلة',
  },
  {
    id: 'apps',
    path: '/apps',
    labelEn: 'Full-Stack Apps',
    labelAr: 'التطبيقات المتكاملة',
    slugs: ['smart-ledger-v6', 'careerpilot-ai', 'fillbridge'],
    heroTitleEn: 'Local-First Web, Desktop & Mobile Software Architecture',
    heroTitleAr: 'تطبيقات سطح مكتب ومحمول تعمل محلياً دون اعتمادية سحابية',
    heroSubtitleEn:
      'Offline-first financial ledgers with WebCrypto signing and national-ID OCR, full-stack career platforms, and browser tools.',
    heroSubtitleAr:
      'أنظمة مالية Offline-First بتوقيع تشفيري WebCrypto وOCR لبطاقات الهوية، ومنصات ويب متكاملة، وأدوات متصفح.',
    ctaEn: 'Explore Shipped Apps',
    ctaAr: 'استعراض التطبيقات المنشورة',
  },
  {
    id: 'media',
    path: '/media',
    labelEn: 'AI Media & Studio',
    labelAr: 'الميديا الذكية والاستوديو',
    slugs: ['momation-studio', 'aistudio-gateway', 'desktop-pilot'],
    heroTitleEn: 'Distributed Audio Graph Pipelines & Automated Visual Production',
    heroTitleAr: 'محركات صوتية رسومية ومسارات إنتاج مرئي مؤتمتة',
    heroSubtitleEn:
      'Whisper word-level sync, multi-modal generation gateways, and automated YouTube, Meta v21, and TikTok v2 distribution.',
    heroSubtitleAr:
      'مزامنة صوتية دقيقة عبر Whisper، وبوابات توليد متعددة الوسائط، ونشر آلي مباشر على YouTube وMeta v21 وTikTok v2.',
    ctaEn: 'Inspect Media Engines',
    ctaAr: 'فحص محركات الميديا',
  },
];

// Latch ?preview=1 or ?simulate_prod=1 at initial page entry before replaceState strips /studio
const INITIAL_STUDIO_SUPPRESSED = (() => {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('preview') === '1' || params.get('simulate_prod') === '1';
  } catch {
    return false;
  }
})();

/**
 * Returns true strictly on local dev/localhost environments (and false inside `?preview=1` iframes, `?simulate_prod=1` sessions, or production domains).
 */
export function isLocalStudioEnvironment(): boolean {
  if (typeof window === 'undefined') {
    return Boolean(import.meta.env.DEV);
  }
  if (INITIAL_STUDIO_SUPPRESSED) {
    return false;
  }
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === '1' || params.get('simulate_prod') === '1') {
      return false;
    }
  } catch {}
  const host = window.location.hostname.toLowerCase();
  const isLocalHost =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '[::1]';
  return Boolean(import.meta.env.DEV) || isLocalHost;
}

/**
 * Sanitizes `?for=<ClientName>` into a plain XSS-safe display string (max 60 chars, underscores converted to spaces).
 */
export function sanitizeClientName(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    decoded = raw;
  }
  const cleaned = decoded
    .replace(/[_+]+/g, ' ')
    .replace(/[<>"'`\\/;\x00-\x1F\x7F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)
    .trim();
  return cleaned.length > 0 ? cleaned : null;
}

export function normalizeProjectSlug(raw: string, validSet?: Set<string>): string | null {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return null;
  const aliased = LEGACY_SLUG_ALIASES[trimmed] || trimmed;
  if (!SAFE_SLUG_REGEX.test(aliased)) return null;
  if (validSet && validSet.size > 0 && !validSet.has(aliased)) {
    return null;
  }
  return aliased;
}

export function padToThreeSlugs(slugs: string[], fallbackTrio: string[]): string[] {
  const unique: string[] = [];
  for (const s of slugs) {
    if (s && !unique.includes(s)) {
      unique.push(s);
    }
    if (unique.length === 3) return unique;
  }
  for (const fb of fallbackTrio) {
    if (fb && !unique.includes(fb)) {
      unique.push(fb);
    }
    if (unique.length === 3) return unique;
  }
  for (const kn of KNOWN_SHOWCASE_SLUGS) {
    if (!unique.includes(kn)) {
      unique.push(kn);
    }
    if (unique.length === 3) return unique;
  }
  return unique.slice(0, 3);
}

export function resolvePresetLenses(
  lensOverrides?: Record<string, LensConfigOverride>
): PresetLensDefinition[] {
  const flagshipOverrideSlugs = lensOverrides?.flagship?.slugs?.filter((s) =>
    SAFE_SLUG_REGEX.test(s)
  );
  const flagshipFallback =
    flagshipOverrideSlugs && flagshipOverrideSlugs.length > 0
      ? padToThreeSlugs(flagshipOverrideSlugs, PRESET_LENSES[0].slugs)
      : PRESET_LENSES[0].slugs;

  return PRESET_LENSES.map((preset) => {
    const ov = lensOverrides?.[preset.id];
    if (!ov) return preset;
    const rawSlugs = Array.isArray(ov.slugs)
      ? ov.slugs.map((s) => s.trim().toLowerCase()).filter((s) => SAFE_SLUG_REGEX.test(s))
      : preset.slugs;
    return {
      ...preset,
      labelEn: ov.labelEn?.trim() || preset.labelEn,
      labelAr: ov.labelAr?.trim() || preset.labelAr,
      slugs: padToThreeSlugs(rawSlugs.length > 0 ? rawSlugs : preset.slugs, flagshipFallback),
      heroTitleEn: ov.heroTitleEn?.trim() || preset.heroTitleEn,
      heroTitleAr: ov.heroTitleAr?.trim() || preset.heroTitleAr,
      heroSubtitleEn: ov.heroSubtitleEn?.trim() || preset.heroSubtitleEn,
      heroSubtitleAr: ov.heroSubtitleAr?.trim() || preset.heroSubtitleAr,
      ctaEn: ov.ctaEn?.trim() || preset.ctaEn,
      ctaAr: ov.ctaAr?.trim() || preset.ctaAr,
    };
  });
}

function splitPathSegments(pathname: string): {
  urlLang: 'en' | 'ar' | null;
  segments: string[];
} {
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0];
  const parts = cleanPath
    .split('/')
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts[0]?.toLowerCase() === 'ar') {
    return { urlLang: 'ar', segments: parts.slice(1) };
  }
  if (parts[0]?.toLowerCase() === 'en') {
    return { urlLang: 'en', segments: parts.slice(1) };
  }
  return { urlLang: null, segments: parts };
}

export function extractUrlLangFromLocation(pathname?: string): 'en' | 'ar' | null {
  const targetPath =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  return splitPathSegments(targetPath).urlLang;
}

export function dispatchUrlLanguageSync(lang: 'en' | 'ar'): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('portfolio_language', lang);
  } catch {}
  try {
    window.dispatchEvent(
      new CustomEvent(PORTFOLIO_URL_LANG_EVENT, {
        detail: { lang },
      })
    );
  } catch {}
}

export function parsePortfolioUrl(
  pathname?: string,
  search?: string,
  options?: {
    lensOverrides?: Record<string, LensConfigOverride>;
    extraValidSlugs?: string[];
    allowStudio?: boolean;
  }
): ParsedUrlState {
  const rawPathname =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const rawSearch =
    search ?? (typeof window !== 'undefined' ? window.location.search : '');

  const allowStudio = options?.allowStudio ?? isLocalStudioEnvironment();
  const presets = resolvePresetLenses(options?.lensOverrides);
  const flagship = presets[0];

  const { urlLang, segments } = splitPathSegments(rawPathname);
  const params = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch : `?${rawSearch}`);
  const clientName = sanitizeClientName(params.get('for'));

  const firstSeg = segments[0]?.toLowerCase() || '';

  // Handle /studio route with strict production security gate
  if (firstSeg === 'studio') {
    if (allowStudio) {
      return {
        urlLang,
        isStudioRoute: true,
        activeLens: {
          ...flagship,
          clientName: null,
          isCustomDealRoom: false,
        },
        rawPathname,
        rawSearch,
      };
    }
    // On production, /studio falls back silently to flagship
    return {
      urlLang,
      isStudioRoute: false,
      activeLens: {
        ...flagship,
        clientName,
        isCustomDealRoom: false,
      },
      rawPathname: '/',
      rawSearch: '',
    };
  }

  // Handle Custom Deal-Room / Free 3-Project Combo Links: /s/<slug1>+<slug2>+<slug3>?for=<Client>
  if (firstSeg === 's' && segments.length >= 2) {
    const rawCombo = segments.slice(1).join('+');
    let decodedCombo = rawCombo;
    try {
      decodedCombo = decodeURIComponent(rawCombo);
    } catch {
      decodedCombo = rawCombo;
    }

    const validSet = new Set<string>([
      ...KNOWN_SHOWCASE_SLUGS,
      ...(options?.extraValidSlugs || []).map((s) => s.toLowerCase()),
    ]);

    const parsedSlugs = decodedCombo
      .replace(/%2b/gi, '+')
      .replace(/%2c/gi, ',')
      .split(/[+,]+/)
      .map((token) => normalizeProjectSlug(token, validSet))
      .filter((s): s is string => Boolean(s));

    const resolvedSlugs = padToThreeSlugs(parsedSlugs, flagship.slugs);
    const dealRoomPath = `/s/${resolvedSlugs.join('+')}`;

    return {
      urlLang,
      isStudioRoute: false,
      activeLens: {
        id: 'deal-room',
        path: dealRoomPath,
        labelEn: clientName ? `Briefing for ${clientName}` : 'Curated Selection',
        labelAr: clientName ? `ملف مخصص لـ ${clientName}` : 'توليفة مختارة',
        slugs: resolvedSlugs,
        clientName,
        isCustomDealRoom: true,
        heroTitleEn: clientName
          ? `Production AI architectures selected for ${clientName}.`
          : flagship.heroTitleEn,
        heroTitleAr: clientName
          ? `أنظمة ومعماريات ذكاء اصطناعي مختارة خصيصاً لـ ${clientName}.`
          : flagship.heroTitleAr,
        heroSubtitleEn: flagship.heroSubtitleEn,
        heroSubtitleAr: flagship.heroSubtitleAr,
        ctaEn: 'Inspect Selected Systems',
        ctaAr: 'استعراض الأنظمة المختارة',
      },
      rawPathname,
      rawSearch,
    };
  }

  // Handle Preset Lens Routes (/ai, /rag, /agents, /automation, /ml, /apps, /media, or /)
  const matchedPreset =
    (firstSeg ? presets.find((p) => p.id === firstSeg) : presets[0]) || flagship;

  return {
    urlLang,
    isStudioRoute: false,
    activeLens: {
      ...matchedPreset,
      clientName,
      isCustomDealRoom: false,
    },
    rawPathname,
    rawSearch,
  };
}

/**
 * Builds a clean SPA URL preserving active lens, language prefix (`/ar` or `/en`), and `?for=<ClientName>`.
 * Accepts either a preset lens ID (`'agents'`, `'flagship'`) or a full relative path (`'/ar/automation?for=Acme'`).
 */
export function buildLensUrl(
  lensOrPath: string,
  lang?: 'en' | 'ar' | null,
  options?: {
    forClient?: string | null;
    slugs?: string[];
    explicitEnPrefix?: boolean;
    preservePreviewParam?: boolean;
  }
): string {
  const input = (lensOrPath || '/').trim();
  const hasQueryInInput = input.includes('?');
  const [inputPathPart, inputQueryPart] = hasQueryInInput ? input.split('?', 2) : [input, ''];

  const currentSearch =
    typeof window !== 'undefined' ? window.location.search : '';
  const sourceQuery = hasQueryInInput ? `?${inputQueryPart}` : currentSearch;
  const sourceParams = new URLSearchParams(sourceQuery);

  // Determine target language prefix
  let targetPrefix = '';
  const existingUrlLang = input.startsWith('/')
    ? splitPathSegments(inputPathPart).urlLang
    : extractUrlLangFromLocation();

  if (lang === 'ar') {
    targetPrefix = '/ar';
  } else if (lang === 'en') {
    targetPrefix = options?.explicitEnPrefix ? '/en' : '';
  } else if (lang === null) {
    targetPrefix = '';
  } else if (existingUrlLang === 'ar') {
    targetPrefix = '/ar';
  } else if (existingUrlLang === 'en') {
    targetPrefix = '/en';
  }

  // Determine core subpath (without language prefix)
  let coreSubpath = '/';
  if (options?.slugs && options.slugs.length > 0) {
    const cleanSlugs = padToThreeSlugs(
      options.slugs
        .map((s) => s.trim().toLowerCase())
        .filter((s) => SAFE_SLUG_REGEX.test(s)),
      PRESET_LENSES[0].slugs
    );
    coreSubpath = `/s/${cleanSlugs.join('+')}`;
  } else if (!inputPathPart.startsWith('/')) {
    const normalizedId = inputPathPart.toLowerCase();
    if (normalizedId === 'studio') {
      coreSubpath = '/studio';
    } else {
      const preset = PRESET_LENSES.find((p) => p.id === normalizedId);
      coreSubpath = preset ? preset.path : '/';
    }
  } else {
    const { segments } = splitPathSegments(inputPathPart);
    if (segments.length === 0) {
      coreSubpath = '/';
    } else if (segments[0].toLowerCase() === 's' && segments.length >= 2) {
      coreSubpath = `/s/${segments.slice(1).join('+')}`;
    } else if (segments[0].toLowerCase() === 'studio') {
      coreSubpath = '/studio';
    } else {
      const preset = PRESET_LENSES.find((p) => p.id === segments[0].toLowerCase());
      coreSubpath = preset ? preset.path : '/';
    }
  }

  // Build final pathname
  const finalPathname =
    coreSubpath === '/'
      ? targetPrefix || '/'
      : `${targetPrefix}${coreSubpath}`;

  // Build query parameters (?for=... & optional ?preview=1)
  const outParams = new URLSearchParams();
  const resolvedClient =
    options && 'forClient' in options
      ? sanitizeClientName(options.forClient)
      : sanitizeClientName(sourceParams.get('for'));

  if (resolvedClient) {
    outParams.set('for', resolvedClient.replace(/\s+/g, '_'));
  }

  const keepPreview = options?.preservePreviewParam ?? true;
  if (keepPreview && sourceParams.get('preview') === '1') {
    outParams.set('preview', '1');
  }

  const qs = outParams.toString();
  // Unescape `+` in query only where appropriate; URLSearchParams encodes `_` cleanly
  return qs ? `${finalPathname}?${qs}` : finalPathname;
}

/**
 * Builds a shareable 3-Project Deal-Room URL (defaults to `https://mustafa-ashraf.com`).
 */
export function buildDealRoomUrl(
  slugs: string[],
  options?: {
    forClient?: string | null;
    lang?: 'en' | 'ar';
    baseOrigin?: string;
  }
): string {
  const relative = buildLensUrl('/', options?.lang ?? 'en', {
    slugs,
    forClient: options?.forClient ?? null,
    explicitEnPrefix: false,
    preservePreviewParam: false,
  });
  const origin =
    options?.baseOrigin !== undefined ? options.baseOrigin.replace(/\/$/, '') : PRODUCTION_ORIGIN;
  return `${origin}${relative}`;
}

// Synchronous browser bootstrap: apply URL language immediately before React renders & guard production /studio
if (typeof window !== 'undefined') {
  const allowStudioNow = isLocalStudioEnvironment();
  const currentPath = window.location.pathname;
  const currentHash = window.location.hash.toLowerCase();
  const { urlLang, segments } = splitPathSegments(currentPath);

  if (!allowStudioNow) {
    if (segments[0]?.toLowerCase() === 'studio' || STUDIO_HASHES.has(currentHash)) {
      const fallbackPath = urlLang === 'ar' ? '/ar' : '/';
      window.history.replaceState(null, '', fallbackPath);
    }
  }

  if (urlLang === 'ar' || urlLang === 'en') {
    try {
      localStorage.setItem('portfolio_language', urlLang);
    } catch {}
  }
}
