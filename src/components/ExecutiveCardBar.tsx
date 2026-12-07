import React from 'react';
import { BriefcaseBusiness, UserCheck, Layers, ContactRound, Copy, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig, VisitorMode } from '../context/PortfolioConfigContext';

export const VisitorModeSwitcher: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { visitorMode, setVisitorMode, showToast } = usePortfolioConfig();

  const modes: { id: VisitorMode; labelEn: string; labelAr: string; icon: React.ElementType }[] = [
    { id: 'all', labelEn: 'Full View', labelAr: 'العرض الشامل', icon: Layers },
    { id: 'recruiter', labelEn: 'Recruiter / Hiring', labelAr: 'مسؤول توظيف', icon: UserCheck },
    { id: 'client', labelEn: 'Client / Project', labelAr: 'عميل / صاحب مشروع', icon: BriefcaseBusiness },
  ];

  const handleSelect = (id: VisitorMode) => {
    setVisitorMode(id);
    if (id === 'recruiter') {
      showToast(
        isAr
          ? 'تم تفعيل وضع التوظيف: إبراز السيرة الذاتية، الشهادات، والاختبارات الهندسية'
          : 'Recruiter Mode active: highlighting CV, credentials & verified test suites',
        'cyan'
      );
    } else if (id === 'client') {
      showToast(
        isAr
          ? 'تم تفعيل وضع العملاء: إبراز الحلول، حاسبة العائد ROI، وسبرنت الـ 30 يوماً'
          : 'Client Mode active: highlighting business ROI, sprints & delivery warranty',
        'emerald'
      );
    }
  };

  return (
    <div
      role="group"
      aria-label={isAr ? 'تخصيص العرض حسب نوع الزائر' : 'Tailor view by visitor role'}
      className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-2xl bg-zinc-900/90 border border-zinc-800/90 backdrop-blur-md shadow-inner mb-5"
    >
      <span className="text-[10px] font-mono text-zinc-400 px-2.5 hidden sm:inline">
        {isAr ? 'تخصيص العرض:' : 'VIEW AS:'}
      </span>
      {modes.map((m) => {
        const Icon = m.icon;
        const active = visitorMode === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => handleSelect(m.id)}
            aria-pressed={active}
            className={`min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
              active
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? m.labelAr : m.labelEn}</span>
          </button>
        );
      })}
    </div>
  );
};

export const DigitalBusinessCardActions: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { downloadVCard, copyExecutiveBio } = usePortfolioConfig();

  return (
    <div
      className={`p-4 rounded-2xl bg-zinc-900/65 border border-zinc-800/90 flex flex-col ${
        compact ? 'gap-2.5' : 'sm:flex-row sm:items-center justify-between gap-3.5'
      } text-start`}
    >
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 shrink-0">
          <ContactRound className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-xs font-mono font-bold text-zinc-100">
            {isAr ? 'بطاقة الأعمال الرقمية والنبذة الرسمية' : 'Digital Business Card & Executive Bio'}
          </h4>
          <p className="text-[11px] text-zinc-400 font-sans">
            {isAr
              ? 'احفظ جهات الاتصال مباشرة على هاتفك أو انسخ النبذة التعريفية بضغطة واحدة.'
              : 'Save contact details straight to your phone/CRM or copy the official bio.'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => downloadVCard(language)}
          className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-sm"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'بطاقة الأعمال (.vcf)' : 'Save vCard (.vcf)'}</span>
        </button>

        <button
          type="button"
          onClick={() => copyExecutiveBio(language)}
          className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-zinc-200 hover:text-white bg-zinc-800/90 hover:bg-zinc-700 border border-zinc-700 transition-colors"
        >
          <Copy className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>{isAr ? 'نسخ النبذة الرسمية' : 'Copy Bio'}</span>
        </button>
      </div>
    </div>
  );
};
