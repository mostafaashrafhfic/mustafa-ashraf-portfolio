// Tab 2: Rule-of-3 URL Lenses Customizer and Client Deal-Room Link Generator.
import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  Link2,
  RotateCcw,
  Save,
  SlidersHorizontal,
} from 'lucide-react';
import { ProjectData } from '../../types/project';
import { getBaseProjects } from '../../data/projects';
import {
  PRESET_LENSES,
  PresetLensId,
  buildDealRoomUrl,
  buildLensUrl,
  sanitizeClientName,
} from '../../utils/urlLens';
import { usePortfolioConfig } from '../../context/PortfolioConfigContext';

interface LensesDealRoomTabProps {
  isAr: boolean;
  diskProjects: ProjectData[];
  onOpenInPreview: (relativeUrl: string, lang: 'en' | 'ar') => void;
}

export const LensesDealRoomTab: React.FC<LensesDealRoomTabProps> = ({
  isAr,
  diskProjects,
  onOpenInPreview,
}) => {
  const {
    config,
    allLenses,
    updateConfig,
    saveConfigToRepoDisk,
    isLocalDiskWritable,
    showToast,
  } = usePortfolioConfig();

  const availableProjects = useMemo(() => {
    const list = diskProjects.length > 0 ? diskProjects : getBaseProjects();
    return list;
  }, [diskProjects]);

  // Deal-Room Link Builder state
  const [dealSlugs, setDealSlugs] = useState<[string, string, string]>([
    'oncorag',
    'aistudio-gateway',
    'urbanmind-ai',
  ]);
  const [clientInput, setClientInput] = useState('');
  const [dealLang, setDealLang] = useState<'en' | 'ar'>('en');
  const [copiedTarget, setCopiedTarget] = useState<'prod' | 'local' | null>(null);

  // Preset Lens Editor state
  const [selectedLensId, setSelectedLensId] = useState<PresetLensId>('flagship');
  const [isSavingConfig, setIsSavingConfig] = useState(false);

  const selectedLens = useMemo(
    () => allLenses.find((l) => l.id === selectedLensId) || allLenses[0],
    [allLenses, selectedLensId]
  );

  const sanitizedClient = useMemo(() => sanitizeClientName(clientInput), [clientInput]);

  const productionDealUrl = useMemo(
    () =>
      buildDealRoomUrl(dealSlugs, {
        forClient: sanitizedClient,
        lang: dealLang,
      }),
    [dealSlugs, sanitizedClient, dealLang]
  );

  const relativeDealUrl = useMemo(
    () =>
      buildLensUrl('/', dealLang, {
        slugs: dealSlugs,
        forClient: sanitizedClient,
        preservePreviewParam: false,
      }),
    [dealSlugs, sanitizedClient, dealLang]
  );

  const localOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const localDealUrl = `${localOrigin}${relativeDealUrl}`;

  const copyText = (text: string, target: 'prod' | 'local') => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedTarget(target);
    setTimeout(() => setCopiedTarget(null), 1800);
    showToast(
      isAr ? 'تم نسخ الرابط المخصص للحافظة' : 'Deal-Room link copied to clipboard',
      'emerald'
    );
  };

  const updateDealSlot = (slotIdx: 0 | 1 | 2, newSlug: string) => {
    setDealSlugs((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string];
      next[slotIdx] = newSlug;
      return next;
    });
  };

  const updatePresetLensField = (
    lensId: PresetLensId,
    patch: Partial<{
      labelEn: string;
      labelAr: string;
      slugs: string[];
      heroTitleEn: string;
      heroTitleAr: string;
      heroSubtitleEn: string;
      heroSubtitleAr: string;
      ctaEn: string;
      ctaAr: string;
    }>
  ) => {
    updateConfig((prev) => ({
      ...prev,
      lenses: {
        ...prev.lenses,
        [lensId]: {
          ...(prev.lenses?.[lensId] || {}),
          ...patch,
        },
      },
    }));
  };

  const resetSingleLens = (lensId: PresetLensId) => {
    const def = PRESET_LENSES.find((p) => p.id === lensId);
    if (!def) return;
    updateConfig((prev) => {
      const nextLenses = { ...(prev.lenses || {}) };
      delete nextLenses[lensId];
      return {
        ...prev,
        lenses: nextLenses,
      };
    });
    showToast(
      isAr ? `تمت استعادة الإعداد الافتراضي لعدسة ${def.path}` : `Reset ${def.path} lens to defaults`,
      'cyan'
    );
  };

  const handleSaveLensConfig = async () => {
    setIsSavingConfig(true);
    const res = await saveConfigToRepoDisk();
    setIsSavingConfig(false);
    if (res.ok) {
      showToast(
        isAr
          ? 'تم حفظ إعدادات العدسات في public/portfolio-config.json'
          : 'Saved lens configurations to public/portfolio-config.json',
        'emerald'
      );
    } else {
      showToast(
        isAr ? `تعذر الحفظ على القرص: ${res.error}` : `Disk write failed: ${res.error}`,
        'cyan'
      );
    }
  };

  return (
    <div className="h-full overflow-y-auto p-5 sm:p-6 space-y-6 bg-zinc-950">
      {/* Panel 1: 3-Project Client Deal-Room Link Generator */}
      <section className="p-5 sm:p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
              <Link2 className="w-4 h-4 text-cyan-400" />
              <span>
                {isAr
                  ? 'مُولّد روابط التوليفة الحرة للعملاء (3-Project Deal-Room Link Builder)'
                  : '3-Project Client Deal-Room Link Generator'}
              </span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {isAr
                ? 'اختر أي 3 مشاريع بالترتيب مع اسم العميل واللغة لإنشاء رابط عرض مخصص فوري بدون تعديل الموقع العام.'
                : 'Select any 3 projects in exact spotlight order, attach an optional client briefing name, and copy the shareable URL.'}
            </p>
          </div>

          {/* Language Toggle for Generated Link */}
          <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setDealLang('en')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                dealLang === 'en'
                  ? 'bg-cyan-400 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              English (/s/...)
            </button>
            <button
              type="button"
              onClick={() => setDealLang('ar')}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                dealLang === 'ar'
                  ? 'bg-cyan-400 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              العربية (/ar/s/...)
            </button>
          </div>
        </div>

        {/* 3 Project Slots + Client Name */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
          {([0, 1, 2] as const).map((slotIdx) => (
            <div key={slotIdx}>
              <label className="block text-xs text-zinc-300 mb-1.5">
                {isAr ? `المشروع رقم ${slotIdx + 1}` : `Spotlight Slot #${slotIdx + 1}`}
              </label>
              <select
                value={dealSlugs[slotIdx]}
                onChange={(e) => updateDealSlot(slotIdx, e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
              >
                {availableProjects.map((proj) => (
                  <option key={proj.slug} value={proj.slug}>
                    {isAr ? proj.ar?.title || proj.title : proj.title} ({proj.slug})
                  </option>
                ))}
              </select>
            </div>
          ))}

          <div>
            <label className="block text-xs text-zinc-300 mb-1.5">
              {isAr ? 'اسم العميل أو الشركة (?for=)' : 'Client / Company Name (?for=)'}
            </label>
            <input
              type="text"
              maxLength={60}
              value={clientInput}
              onChange={(e) => setClientInput(e.target.value)}
              placeholder={isAr ? 'مثال: شركة الرواد الطبية' : 'e.g. Acme Health'}
              className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Live Sanitized Greeting Preview + Copyable Production URL */}
        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
          {sanitizedClient && (
            <div className="flex items-center justify-between gap-2 text-xs text-emerald-300 pb-2 border-b border-zinc-800/80">
              <span>
                {dealLang === 'ar'
                  ? `معاينة شارة الترحيب: ملف أعمال هندسي مخصص لـ ${sanitizedClient}`
                  : `Greeting badge preview: CURATED TECHNICAL BRIEFING FOR ${sanitizedClient.toUpperCase()}`}
              </span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-zinc-400 mb-1">
                {isAr ? 'رابط الإنتاج المباشر (Vercel)' : 'Live Production Link (Vercel)'}
              </div>
              <div
                dir="ltr"
                className="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-xs text-cyan-300 break-all"
              >
                {productionDealUrl}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copyText(productionDealUrl, 'prod')}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-zinc-950 text-xs font-semibold transition-colors"
              >
                {copiedTarget === 'prod' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{isAr ? 'نسخ رابط الإنتاج' : 'Copy Live URL'}</span>
              </button>

              <button
                type="button"
                onClick={() => copyText(localDealUrl, 'local')}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs transition-colors"
              >
                {copiedTarget === 'local' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{isAr ? 'نسخ المحلي' : 'Copy Local'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenInPreview(relativeDealUrl, dealLang)}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-500/40 bg-emerald-950/30 hover:bg-emerald-950/50 text-emerald-300 text-xs font-medium transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{isAr ? 'معاينة حية' : 'Split Preview'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 2: Preset URL Lenses Configuration */}
      <section className="p-5 sm:p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              <span>
                {isAr
                  ? 'تخصيص عدسات المسارات الثمانية (Preset URL Lenses)'
                  : 'Preset URL Lenses Configuration (8 Routes)'}
              </span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {isAr
                ? 'اضبط المشاريع الثلاثة وعنوان الـ Hero والـ CTA لكل مسار واحفظها في public/portfolio-config.json.'
                : 'Customize the 3 curated projects, bilingual Hero headlines, and CTA for each preset URL route.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onOpenInPreview(
                  buildLensUrl(selectedLens.id, isAr ? 'ar' : 'en', {
                    preservePreviewParam: false,
                  }),
                  isAr ? 'ar' : 'en'
                )
              }
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-950 text-xs text-zinc-200 hover:border-cyan-400/60 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isAr ? 'معاينة هذه العدسة' : 'Preview Lens'}</span>
            </button>

            <button
              type="button"
              onClick={() => resetSingleLens(selectedLens.id)}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'استعادة الافتراضي' : 'Reset Lens'}</span>
            </button>

            <button
              type="button"
              disabled={isSavingConfig || !isLocalDiskWritable}
              onClick={handleSaveLensConfig}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-zinc-950 text-xs font-semibold transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>
                {isSavingConfig
                  ? isAr
                    ? 'جاري الحفظ...'
                    : 'Saving...'
                  : isAr
                  ? 'حفظ إعدادات العدسات'
                  : 'Save Lenses to Disk'}
              </span>
            </button>
          </div>
        </div>

        {/* 8 Preset Lens Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {allLenses.map((lens) => {
            const active = lens.id === selectedLens.id;
            const hasOverride = Boolean(config.lenses?.[lens.id]);
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setSelectedLensId(lens.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg border text-xs flex items-center gap-2 transition-colors ${
                  active
                    ? 'bg-cyan-950/60 border-cyan-400 text-cyan-200 font-semibold'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <span dir="ltr" className="font-mono text-cyan-400">
                  {lens.path}
                </span>
                <span>{isAr ? lens.labelAr : lens.labelEn}</span>
                {hasOverride && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Customized" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Lens Editor Fields */}
        <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-5">
          {/* 3 Projects for this Preset Lens */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {([0, 1, 2] as const).map((slotIdx) => (
              <div key={slotIdx}>
                <label className="block text-xs text-zinc-300 mb-1.5">
                  {isAr
                    ? `مشروع العدسة #${slotIdx + 1}`
                    : `Curated Project #${slotIdx + 1} (${selectedLens.path})`}
                </label>
                <select
                  value={selectedLens.slugs[slotIdx] || ''}
                  onChange={(e) => {
                    const nextSlugs = [...selectedLens.slugs];
                    nextSlugs[slotIdx] = e.target.value;
                    updatePresetLensField(selectedLens.id, { slugs: nextSlugs });
                  }}
                  className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
                >
                  {availableProjects.map((proj) => (
                    <option key={proj.slug} value={proj.slug}>
                      {isAr ? proj.ar?.title || proj.title : proj.title} ({proj.slug})
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Bilingual Lens Labels, Hero Headlines, Subtitles & CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div dir="ltr" className="space-y-3 text-left">
              <div className="text-xs font-mono text-cyan-300">
                English Copy ({selectedLens.path})
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Switcher Pill Label (EN)</label>
                  <input
                    type="text"
                    value={selectedLens.labelEn}
                    onChange={(e) =>
                      updatePresetLensField(selectedLens.id, { labelEn: e.target.value })
                    }
                    className="w-full min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Primary CTA Button (EN)</label>
                  <input
                    type="text"
                    value={selectedLens.ctaEn}
                    onChange={(e) =>
                      updatePresetLensField(selectedLens.id, { ctaEn: e.target.value })
                    }
                    className="w-full min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Hero Headline Hook (EN)</label>
                <input
                  type="text"
                  value={selectedLens.heroTitleEn}
                  onChange={(e) =>
                    updatePresetLensField(selectedLens.id, { heroTitleEn: e.target.value })
                  }
                  className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Hero Subtitle (EN)</label>
                <textarea
                  rows={2}
                  value={selectedLens.heroSubtitleEn}
                  onChange={(e) =>
                    updatePresetLensField(selectedLens.id, { heroSubtitleEn: e.target.value })
                  }
                  className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
            </div>

            <div dir="rtl" className="space-y-3 text-right">
              <div className="text-xs font-mono text-emerald-300">
                النصوص العربية (/ar{selectedLens.path === '/' ? '' : selectedLens.path})
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">اسم العدسة (عربي)</label>
                  <input
                    type="text"
                    value={selectedLens.labelAr}
                    onChange={(e) =>
                      updatePresetLensField(selectedLens.id, { labelAr: e.target.value })
                    }
                    className="w-full min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">زر الإجراء الرئيسي (عربي)</label>
                  <input
                    type="text"
                    value={selectedLens.ctaAr}
                    onChange={(e) =>
                      updatePresetLensField(selectedLens.id, { ctaAr: e.target.value })
                    }
                    className="w-full min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">عنوان الـ Hero المخصص (عربي)</label>
                <input
                  type="text"
                  value={selectedLens.heroTitleAr}
                  onChange={(e) =>
                    updatePresetLensField(selectedLens.id, { heroTitleAr: e.target.value })
                  }
                  className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">الوصف الفرعي للـ Hero (عربي)</label>
                <textarea
                  rows={2}
                  value={selectedLens.heroSubtitleAr}
                  onChange={(e) =>
                    updatePresetLensField(selectedLens.id, { heroSubtitleAr: e.target.value })
                  }
                  className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
