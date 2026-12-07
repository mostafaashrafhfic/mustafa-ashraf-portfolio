// Tab 3: Global Identity, Hero Status Badges, Contact Links, and Executive Bio Editor.
import React, { useRef, useState } from 'react';
import {
  Download,
  RotateCcw,
  Save,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import {
  PortfolioStudioConfig,
  VisitorMode,
  usePortfolioConfig,
} from '../../context/PortfolioConfigContext';

interface IdentityConfigTabProps {
  isAr: boolean;
}

export const IdentityConfigTab: React.FC<IdentityConfigTabProps> = ({ isAr }) => {
  const {
    config,
    updateConfig,
    resetConfigToDefaults,
    saveConfigToRepoDisk,
    isLocalDiskWritable,
    hasUnsavedLocalDraft,
    showToast,
  } = usePortfolioConfig();

  const [isSaving, setIsSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async () => {
    setIsSaving(true);
    const res = await saveConfigToRepoDisk();
    setIsSaving(false);
    if (res.ok) {
      showToast(
        isAr
          ? 'تم حفظ الهوية وبيانات التواصل في public/portfolio-config.json'
          : 'Saved identity & contact config to public/portfolio-config.json',
        'emerald'
      );
    } else {
      showToast(
        isAr ? `تعذر الحفظ على القرص: ${res.error}` : `Disk write failed: ${res.error}`,
        'cyan'
      );
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(
      isAr ? 'تم تصدير ملف portfolio-config.json' : 'Exported portfolio-config.json',
      'cyan'
    );
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<PortfolioStudioConfig>;
        updateConfig((prev) => ({
          ...prev,
          ...parsed,
          hero: { ...prev.hero, ...(parsed.hero || {}) },
          contact: { ...prev.contact, ...(parsed.contact || {}) },
          settings: { ...prev.settings, ...(parsed.settings || {}) },
          lenses: { ...prev.lenses, ...(parsed.lenses || {}) },
        }));
        showToast(
          isAr ? 'تم استيراد الإعدادات وتطبيقها بنجاح' : 'Configuration imported and applied',
          'emerald'
        );
      } catch {
        showToast(isAr ? 'ملف JSON غير صالح' : 'Invalid JSON configuration file', 'cyan');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="h-full overflow-y-auto p-5 sm:p-6 space-y-6 bg-zinc-950">
      {/* Top Action Bar */}
      <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <UserCheck className="w-4 h-4 text-cyan-400 shrink-0" />
          <div>
            <h2 className="text-sm font-semibold text-zinc-100">
              {isAr
                ? 'الهوية العامة، شارات الـ Hero، وبيانات التواصل'
                : 'Global Identity, Hero Status & Contact Details'}
            </h2>
            <p className="text-xs text-zinc-400">
              {hasUnsavedLocalDraft
                ? isAr
                  ? 'يوجد مسودة محلية غير محفوظة في ملف المشروع بعد.'
                  : 'Local draft active — click Save to write public/portfolio-config.json.'
                : isAr
                ? 'متزامن مع ملف public/portfolio-config.json.'
                : 'Synchronized with public/portfolio-config.json.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-300 hover:text-zinc-100 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{isAr ? 'استيراد JSON' : 'Import JSON'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-300 hover:text-zinc-100 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
          </button>

          {confirmReset ? (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-950/60 border border-rose-500/50">
              <span className="text-xs text-rose-200">
                {isAr ? 'استعادة الافتراضي؟' : 'Reset all to defaults?'}
              </span>
              <button
                type="button"
                onClick={() => {
                  resetConfigToDefaults();
                  setConfirmReset(false);
                  showToast(
                    isAr ? 'تمت استعادة الإعدادات الافتراضية' : 'Reset configuration to defaults',
                    'cyan'
                  );
                }}
                className="px-2 py-1 rounded bg-rose-500 text-zinc-950 text-xs font-semibold"
              >
                {isAr ? 'تأكيد' : 'Confirm'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="p-1 text-zinc-300"
                aria-label="Cancel reset"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-400 hover:text-rose-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
            </button>
          )}

          <button
            type="button"
            disabled={isSaving || !isLocalDiskWritable}
            onClick={handleSave}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-zinc-950 text-xs font-semibold transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>
              {isSaving
                ? isAr
                  ? 'جاري الحفظ...'
                  : 'Saving...'
                : isAr
                ? 'حفظ على القرص'
                : 'Save to Repo Disk'}
            </span>
          </button>
        </div>
      </div>

      {/* Section 1: Bilingual Hero Identity & Availability */}
      <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-100">
          {isAr ? 'نصوص وشارات قسم الـ Hero (EN / AR)' : 'Hero Identity & Availability Badges'}
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* English Column */}
          <div dir="ltr" className="space-y-3.5 text-left">
            <div className="text-xs font-mono text-cyan-300">English (LTR)</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Full Name (EN)</label>
                <input
                  type="text"
                  value={config.hero.nameEn}
                  onChange={(e) =>
                    updateConfig((p) => ({ ...p, hero: { ...p.hero, nameEn: e.target.value } }))
                  }
                  className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Role Title (EN)</label>
                <input
                  type="text"
                  value={config.hero.titleEn}
                  onChange={(e) =>
                    updateConfig((p) => ({ ...p, hero: { ...p.hero, titleEn: e.target.value } }))
                  }
                  className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Default Hero Tagline (EN)</label>
              <input
                type="text"
                value={config.hero.taglineEn}
                onChange={(e) =>
                  updateConfig((p) => ({ ...p, hero: { ...p.hero, taglineEn: e.target.value } }))
                }
                className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Default Hero Subtitle (EN)</label>
              <textarea
                rows={2}
                value={config.hero.subtitleEn}
                onChange={(e) =>
                  updateConfig((p) => ({ ...p, hero: { ...p.hero, subtitleEn: e.target.value } }))
                }
                className="w-full p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
              />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Status Badge (EN)</label>
                <input
                  type="text"
                  value={config.hero.statusBadgeEn}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      hero: { ...p.hero, statusBadgeEn: e.target.value },
                    }))
                  }
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Availability (EN)</label>
                <input
                  type="text"
                  value={config.hero.availabilityEn}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      hero: { ...p.hero, availabilityEn: e.target.value },
                    }))
                  }
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Slots Badge (EN)</label>
                <input
                  type="text"
                  value={config.hero.slotsBadgeEn}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      hero: { ...p.hero, slotsBadgeEn: e.target.value },
                    }))
                  }
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
            </div>
          </div>

          {/* Arabic Column */}
          <div dir="rtl" className="space-y-3.5 text-right">
            <div className="text-xs font-mono text-emerald-300">العربية (RTL)</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">الاسم الكامل (عربي)</label>
                <input
                  type="text"
                  value={config.hero.nameAr}
                  onChange={(e) =>
                    updateConfig((p) => ({ ...p, hero: { ...p.hero, nameAr: e.target.value } }))
                  }
                  className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">المسمى الهندسي (عربي)</label>
                <input
                  type="text"
                  value={config.hero.titleAr}
                  onChange={(e) =>
                    updateConfig((p) => ({ ...p, hero: { ...p.hero, titleAr: e.target.value } }))
                  }
                  className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">العنوان الرئيسي الافتراضي (عربي)</label>
              <input
                type="text"
                value={config.hero.taglineAr}
                onChange={(e) =>
                  updateConfig((p) => ({ ...p, hero: { ...p.hero, taglineAr: e.target.value } }))
                }
                className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">الوصف الفرعي الافتراضي (عربي)</label>
              <textarea
                rows={2}
                value={config.hero.subtitleAr}
                onChange={(e) =>
                  updateConfig((p) => ({ ...p, hero: { ...p.hero, subtitleAr: e.target.value } }))
                }
                className="w-full p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
              />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">شارة الحالة (عربي)</label>
                <input
                  type="text"
                  value={config.hero.statusBadgeAr}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      hero: { ...p.hero, statusBadgeAr: e.target.value },
                    }))
                  }
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">حالة التوفر (عربي)</label>
                <input
                  type="text"
                  value={config.hero.availabilityAr}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      hero: { ...p.hero, availabilityAr: e.target.value },
                    }))
                  }
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">شارة المقاعد (عربي)</label>
                <input
                  type="text"
                  value={config.hero.slotsBadgeAr}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      hero: { ...p.hero, slotsBadgeAr: e.target.value },
                    }))
                  }
                  className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Direct Contact, Profiles & Resume */}
      <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-100">
          {isAr
            ? 'قنوات التواصل، الروابط الرسمية، والنبذة التنفيذية'
            : 'Direct Contact, Profiles, Resume & Executive Bio'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs text-zinc-400 mb-1">
              {isAr ? 'البريد الإلكتروني الرسمي' : 'Direct Email'}
            </label>
            <input
              dir="ltr"
              type="email"
              value={config.contact.email}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, email: e.target.value },
                }))
              }
              className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1">
              {isAr ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}
            </label>
            <input
              dir="ltr"
              type="text"
              value={config.contact.phone}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: {
                    ...p.contact,
                    phone: e.target.value,
                    rawPhone: e.target.value.replace(/[^0-9]/g, ''),
                  },
                }))
              }
              className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1">
              {isAr ? 'رابط السيرة الذاتية (PDF)' : 'Resume PDF Path / URL'}
            </label>
            <input
              dir="ltr"
              type="text"
              value={config.contact.resumeUrl}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, resumeUrl: e.target.value },
                }))
              }
              className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1">GitHub Profile URL</label>
            <input
              dir="ltr"
              type="url"
              value={config.contact.github}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, github: e.target.value },
                }))
              }
              className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1">LinkedIn Profile URL</label>
            <input
              dir="ltr"
              type="url"
              value={config.contact.linkedin}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, linkedin: e.target.value },
                }))
              }
              className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1">
              {isAr ? 'رابط مجلد الشهادات المعتمدة' : 'Verified Certificates Folder URL'}
            </label>
            <input
              dir="ltr"
              type="url"
              value={config.contact.certificatesUrl}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, certificatesUrl: e.target.value },
                }))
              }
              className="w-full min-h-[38px] px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
          <div dir="ltr" className="text-left">
            <label className="block text-xs text-zinc-400 mb-1">
              Executive Bio (EN — used for vCard & quick copy)
            </label>
            <textarea
              rows={3}
              value={config.contact.bioEn}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, bioEn: e.target.value },
                }))
              }
              className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
            />
          </div>

          <div dir="rtl" className="text-right">
            <label className="block text-xs text-zinc-400 mb-1">
              النبذة التنفيذية (عربي — للنسخ السريع والتعريف الرسمي)
            </label>
            <textarea
              rows={3}
              value={config.contact.bioAr}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  contact: { ...p.contact, bioAr: e.target.value },
                }))
              }
              className="w-full p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Runtime Preferences */}
      <section className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-3 cursor-pointer">
          <div>
            <div className="text-xs font-semibold text-zinc-100">
              {isAr ? 'الأنيميشن المحيطي والإضاءة التفاعلية' : 'Ambient Spotlight & Motion'}
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">
              {isAr
                ? 'يحترم تلقائياً إعداد prefers-reduced-motion لدى الزائر.'
                : 'Automatically respects visitor prefers-reduced-motion preference.'}
            </div>
          </div>
          <input
            type="checkbox"
            checked={config.settings.enableAmbientMotion}
            onChange={(e) =>
              updateConfig((p) => ({
                ...p,
                settings: { ...p.settings, enableAmbientMotion: e.target.checked },
              }))
            }
            className="w-4 h-4 accent-cyan-400"
          />
        </label>

        <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-zinc-100">
              {isAr ? 'وضع العرض الافتراضي للزائر' : 'Default Visitor Focus Mode'}
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">
              {isAr
                ? 'يحدد التركيز الأولي عند فتح الموقع.'
                : 'Initial audience mode before manual selection.'}
            </div>
          </div>
          <select
            value={config.settings.defaultVisitorMode}
            onChange={(e) =>
              updateConfig((p) => ({
                ...p,
                settings: {
                  ...p.settings,
                  defaultVisitorMode: e.target.value as VisitorMode,
                },
              }))
            }
            className="min-h-[34px] px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100"
          >
            <option value="all">Balanced (All)</option>
            <option value="recruiter">Recruiter / Hiring</option>
            <option value="client">Client / Commercial</option>
          </select>
        </div>
      </section>
    </div>
  );
};
