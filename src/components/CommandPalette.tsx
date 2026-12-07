// Global Ctrl+K Command Palette indexing all 11+ projects, URL lenses, sections, tools, and CRT mode toggle.

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  Layers,
  Sparkles,
  FileText,
  Mail,
  Languages,
  ArrowRight,
  Compass,
  BriefcaseBusiness,
  Check,
  Award,
  ContactRound,
  Copy,
  Sliders,
  Terminal,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { getProjects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAiAudit: () => void;
  onOpenBrief: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  subtitle: string;
  icon: React.ElementType;
  keywords: string;
  onSelect: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenAiAudit,
  onOpenBrief,
}) => {
  const { language, toggleLanguage } = useLanguage();
  const isAr = language === 'ar';
  const {
    config,
    downloadVCard,
    copyExecutiveBio,
    setIsStudioOpen,
    terminalMode,
    toggleTerminalMode,
    allLenses,
    navigateToLens,
    isLocalStudioAllowed,
  } = usePortfolioConfig();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const activeEmail = config.contact.email || PERSONAL_INFO.email;

  useModalFocusTrap(isOpen, dialogRef, onClose);

  const allProjects = useMemo(() => getProjects(language, config), [language, config]);

  const jumpTo = (targetId: string) => {
    onClose();
    if (targetId.startsWith('project-')) {
      window.location.hash = `#${targetId}`;
      const workEl = document.getElementById('work');
      if (workEl) {
        const y = workEl.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 60);
  };

  const actions: CommandAction[] = useMemo(() => {
    const projectActions: CommandAction[] = allProjects.map((p) => ({
      id: `case-${p.slug}`,
      group: isAr ? 'دراسات الحالة والمشاريع' : 'Case Studies & Systems',
      label: isAr ? `دراسة حالة: ${p.title}` : `Case Study: ${p.title}`,
      subtitle: `${p.category} • ${p.metrics?.[0]?.value || p.status}`,
      icon: Layers,
      keywords: `${p.slug} ${p.title} ${p.category} ${p.techStack.map((t) => t.name).join(' ')} ${(p.lenses || []).join(' ')}`,
      onSelect: () => jumpTo(`project-${p.slug}`),
    }));

    const lensActions: CommandAction[] = allLenses.map((lens) => ({
      id: `lens-${lens.id}`,
      group: isAr ? 'عدسات التخصص (Rule-of-3)' : 'Focus Lenses (Rule-of-3)',
      label: isAr
        ? `تفعيل عدسة: ${lens.labelAr} (${lens.path})`
        : `Switch Lens: ${lens.labelEn} (${lens.path})`,
      subtitle: isAr ? lens.heroTitleAr : lens.heroTitleEn,
      icon: Compass,
      keywords: `lens ${lens.id} ${lens.labelEn} ${lens.labelAr} ${lens.slugs.join(' ')} عدسة`,
      onSelect: () => {
        navigateToLens(lens.id);
        onClose();
      },
    }));

    const coreActions: CommandAction[] = [
      {
        id: 'ai-audit',
        group: isAr ? 'أدوات تفاعلية' : 'Interactive Tools',
        label: isAr
          ? 'تشغيل فحص جاهزية ومعمارية الذكاء الاصطناعي (60 ثانية)'
          : 'Run 60-Second AI Architecture Readiness Audit',
        subtitle: isAr
          ? 'احصل على توصية معمارية فورية لبياناتك'
          : 'Get a tailored RAG, Agent, or ONNX blueprint',
        icon: Sparkles,
        keywords: 'audit architecture rag agent quiz فحص تشخيص معمارية',
        onSelect: () => {
          onClose();
          onOpenAiAudit();
        },
      },
      {
        id: 'brief-builder',
        group: isAr ? 'أدوات تفاعلية' : 'Interactive Tools',
        label: isAr
          ? 'فتح منشئ موجز المشروع الهندسي'
          : 'Open AI Architecture Brief Generator',
        subtitle: isAr
          ? 'صياغة مواصفات مشروعك لإرسالها مباشرة'
          : 'Generate a structured technical project specification',
        icon: FileText,
        keywords: 'brief proposal scope spec موجز مواصفات مشروع',
        onSelect: () => {
          onClose();
          onOpenBrief();
        },
      },
      {
        id: 'nav-work',
        group: isAr ? 'أقسام الموقع' : 'Sections',
        label: isAr ? 'الانتقال إلى الأنظمة والترسانة الكاملة' : 'Jump to Selected Work & Full Arsenal',
        subtitle: isAr ? 'الثلاثية المختارة ودرج الأنظمة الـ 11' : 'Spotlight trio + full 11-system arsenal drawer',
        icon: Layers,
        keywords: 'work projects arsenal مشاريع اعمال ترسانة',
        onSelect: () => jumpTo('work'),
      },
      {
        id: 'nav-architecture',
        group: isAr ? 'أقسام الموقع' : 'Sections',
        label: isAr
          ? 'الانتقال إلى فاحص المعمارية والتيليمتري (3 تبويبات)'
          : 'Jump to Unified Architecture & Telemetry Inspector',
        subtitle: isAr
          ? 'مسار OncoRAG، ومخطط LangGraph، ومصفوفة 19 نموذج ONNX'
          : 'Clinical RAG flow, LangGraph DAG, and 19-model ONNX matrix',
        icon: Cpu,
        keywords: 'architecture dag rag onnx benchmark معمارية مخطط',
        onSelect: () => jumpTo('architecture'),
      },
      {
        id: 'nav-capabilities',
        group: isAr ? 'أقسام الموقع' : 'Sections',
        label: isAr
          ? 'الانتقال إلى أعطال الإنتاج والمكدس التقني الموثق'
          : 'Jump to Production Failure Modes & Verifiable Stack',
        subtitle: isAr ? 'صفر نسب مئوية وهمية • تقنيات مرتبطة بالمستودعات' : 'Zero vanity bars • 100% repo-mapped capabilities',
        icon: ShieldCheck,
        keywords: 'capabilities stack skills failure problems قدرات مهارات اعطال',
        onSelect: () => jumpTo('capabilities'),
      },
      {
        id: 'nav-engagements',
        group: isAr ? 'أقسام الموقع' : 'Sections',
        label: isAr
          ? 'الانتقال إلى التعاقد وسبرنت الـ 30 يوماً والشهادات'
          : 'Jump to Engagements, 30-Day Sprint & Credentials',
        subtitle: isAr
          ? 'مسارات التعاقد، حاسبة العائد، واعتمادات الأزهر وDEPI وNTI وITI'
          : 'Engagement tracks, ROI estimator, Al-Azhar, DEPI, NTI, ITI, HCIA-AI',
        icon: BriefcaseBusiness,
        keywords: 'services engagements about credentials roi خدمات تعاقد شهادات',
        onSelect: () => jumpTo('engagements'),
      },
      {
        id: 'nav-contact',
        group: isAr ? 'أقسام الموقع' : 'Sections',
        label: isAr
          ? 'الانتقال إلى نموذج التواصل وضمان الـ 30 يوماً'
          : 'Jump to Direct Inquiry & 30-Day Warranty',
        subtitle: activeEmail,
        icon: Mail,
        keywords: 'contact hire email whatsapp call تواصل ايميل واتساب حجز',
        onSelect: () => jumpTo('contact'),
      },
      {
        id: 'toggle-lang',
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        label: isAr ? 'Switch Interface to English (EN LTR)' : 'التحويل إلى الواجهة العربية (AR RTL)',
        subtitle: isAr
          ? 'تبديل اللغة والاتجاه مع الحفاظ على العدسة النشطة'
          : 'Switch full portfolio language & RTL layout keeping active lens',
        icon: Languages,
        keywords: 'language arabic english rtl ltr عربي انجليزي لغة',
        onSelect: () => {
          toggleLanguage();
          onClose();
        },
      },
      {
        id: 'toggle-crt',
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        label: terminalMode
          ? isAr
            ? 'إيقاف وضع شاشة الفوسفور الكلاسيكية (CRT OFF)'
            : 'Disable Retro CRT Phosphor Terminal Mode'
          : isAr
          ? 'تفعيل وضع شاشة الفوسفور الكلاسيكية (CRT Terminal)'
          : 'Toggle Retro CRT Phosphor Terminal Mode',
        subtitle: isAr
          ? 'وضع بصري كلاسيكي لعشاق الأنظمة الطرفية'
          : 'Phosphor scanline terminal theme (Ctrl+K exclusive)',
        icon: Terminal,
        keywords: 'crt terminal retro green phosphor شاشة طرفية',
        onSelect: () => {
          toggleTerminalMode();
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        label: copiedEmail
          ? isAr
            ? 'تم نسخ البريد الإلكتروني!'
            : 'Email Copied to Clipboard!'
          : isAr
          ? 'نسخ البريد الإلكتروني المباشر'
          : 'Copy Direct Email Address',
        subtitle: activeEmail,
        icon: copiedEmail ? Check : Mail,
        keywords: 'copy email نسخ بريد ايميل',
        onSelect: () => {
          navigator.clipboard.writeText(activeEmail);
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'download-cv',
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        label: isAr ? 'تحميل السيرة الذاتية (PDF)' : 'Download Resume / CV (PDF)',
        subtitle: 'Mustafa-Ashraf-Resume.pdf',
        icon: FileText,
        keywords: 'resume cv pdf download سيرة ذاتية تحميل',
        onSelect: () => {
          window.open(
            config.contact.resumeUrl || PERSONAL_INFO.resumeUrl,
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      {
        id: 'verify-certs',
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        label: isAr
          ? 'استعراض الشهادات الرسمية المعتمدة'
          : 'View Verified Certificates (DEPI, NTI, ITI, Huawei HCIA-AI)',
        subtitle: 'Google Drive Verified Folder',
        icon: Award,
        keywords: 'certificates depi nti iti creativa huawei hcia شهادات اعتمادات',
        onSelect: () => {
          window.open(
            config.contact.certificatesUrl || PERSONAL_INFO.certificatesUrl,
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
      {
        id: 'download-vcard',
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        label: isAr ? 'تحميل بطاقة الأعمال الرقمية (.vcf)' : 'Download Digital Business Card (.vcf)',
        subtitle: isAr ? 'حفظ جهة الاتصال مباشرة' : 'Save Mustafa Ashraf directly to Contacts',
        icon: ContactRound,
        keywords: 'vcard contact card بطاقة اعمال اتصال vcf',
        onSelect: () => {
          downloadVCard(language);
          onClose();
        },
      },
      {
        id: 'copy-bio',
        group: isAr ? 'إجراءات سريعة' : 'Quick Actions',
        label: isAr ? 'نسخ النبذة التعريفية الرسمية' : 'Copy Official Executive Bio',
        subtitle: isAr ? 'نبذة جاهزة للتوظيف والمؤتمرات' : 'Ready-to-paste hiring & speaker bio',
        icon: Copy,
        keywords: 'bio summary copy نبذة تعريفية نسخ',
        onSelect: () => {
          copyExecutiveBio(language);
          onClose();
        },
      },
    ];

    if (isLocalStudioAllowed) {
      coreActions.push({
        id: 'open-studio',
        group: isAr ? 'الإدارة المحلية' : 'Local Studio',
        label: isAr
          ? 'فتح استوديو إدارة البورتفوليو (/studio)'
          : 'Open Local Portfolio Studio (/studio • Ctrl+Shift+E)',
        subtitle: isAr
          ? 'إدارة المشاريع، العدسات، روابط العملاء، والنشر إلى Vercel'
          : 'Manage projects, URL lenses, Deal-Room links, and Git publish',
        icon: Sliders,
        keywords: 'studio admin dashboard edit cms لوحة تحكم تعديل داشبورد',
        onSelect: () => {
          onClose();
          setIsStudioOpen(true);
        },
      });
    }

    return [...coreActions, ...lensActions, ...projectActions];
  }, [
    allProjects,
    allLenses,
    isAr,
    language,
    copiedEmail,
    activeEmail,
    terminalMode,
    isLocalStudioAllowed,
    config.contact.resumeUrl,
    config.contact.certificatesUrl,
    onClose,
    onOpenAiAudit,
    onOpenBrief,
    toggleLanguage,
    toggleTerminalMode,
    navigateToLens,
    downloadVCard,
    copyExecutiveBio,
    setIsStudioOpen,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onSelect();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'لوحة الأوامر السريعة' : 'Quick Command Palette'}
      className="fixed inset-0 z-[100] flex items-start justify-center pt-14 sm:pt-20 px-3 sm:px-6"
    >
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[78vh] max-h-[76dvh] overscroll-contain"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800 bg-zinc-900/85">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث عن مشروع، عدسة تخصص، قسم، أو اكتب CRT...'
                : 'Search 11+ systems, URL lenses, sections, or type CRT...'
            }
            className="flex-1 bg-transparent text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 font-sans"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="p-2 overflow-y-auto space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-zinc-500 font-sans">
              {isAr ? 'لا توجد نتائج مطابقة للبحث.' : 'No matching commands found.'}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              const showGroupHeader = idx === 0 || filtered[idx - 1].group !== item.group;
              return (
                <React.Fragment key={item.id}>
                  {showGroupHeader && (
                    <div className="px-3 pt-2 pb-1 text-[10px] font-mono text-zinc-500 uppercase select-none text-start">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.onSelect}
                    className={`w-full p-2.5 sm:p-3 rounded-xl flex items-center justify-between gap-3 text-start transition-colors ${
                      isSelected
                        ? 'bg-cyan-950/55 border border-cyan-500/40 text-zinc-100'
                        : 'border border-transparent text-zinc-300 hover:bg-zinc-900/70'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-cyan-400 text-zinc-950 border-cyan-300'
                            : 'bg-zinc-900 text-cyan-400 border-zinc-800'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold truncate">{item.label}</div>
                        <div className="text-[11px] text-zinc-400 truncate">{item.subtitle}</div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 rtl:rotate-180 ${
                        isSelected ? 'text-cyan-400' : 'text-zinc-600'
                      }`}
                    />
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>

        {/* Keyboard Hint Footer */}
        <div className="px-4 py-2.5 bg-zinc-900/75 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>
            {isAr ? 'استخدم الأسهم ↑↓ و Enter للتنفيذ' : 'Use ↑↓ arrows & Enter to execute'}
          </span>
          <span dir="ltr" className="ltr-isolate">
            ESC
          </span>
        </div>
      </div>
    </div>
  );
};
