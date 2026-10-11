import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  CircleGauge,
  ContactRound,
  FileText,
  Layers,
  Mail,
  Radar,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { sendTelegramActionAlert } from '../utils/submissionService';

export type MobileSectionId =
  | 'problems'
  | 'projects'
  | 'agentic'
  | 'services'
  | 'process'
  | 'proof'
  | 'skills'
  | 'about'
  | 'contact';

interface MobileExperienceProps {
  requestedSection?: MobileSectionId | null;
  onRequestHandled?: () => void;
  onOpenAiAudit: () => void;
  onOpenBrief: () => void;
  selectedService?: string;
  contactInitialMessage?: string;
  onSelectService?: (service: string) => void;
}

interface MobileCard {
  id: MobileSectionId;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  icon: React.ElementType;
}

const MOBILE_CARDS: MobileCard[] = [
  {
    id: 'projects',
    titleEn: 'Selected Work',
    titleAr: 'أعمال مختارة',
    descriptionEn: 'Production systems & architectures',
    descriptionAr: 'أنظمة وبنى تحتية للإنتاج',
    icon: Layers,
  },
  {
    id: 'skills',
    titleEn: 'Engineering Capabilities',
    titleAr: 'القدرات الهندسية',
    descriptionEn: 'AI, ML, Backend & Cloud',
    descriptionAr: 'ذكاء اصطناعي، تعلم آلي، واجهات خلفية وسحابة',
    icon: Radar,
  },
  {
    id: 'services',
    titleEn: 'Services & Process',
    titleAr: 'الخدمات ومنهجية العمل',
    descriptionEn: 'How I build and deliver',
    descriptionAr: 'كيف أبني وأسلم المشاريع',
    icon: BriefcaseBusiness,
  },
  {
    id: 'problems',
    titleEn: 'Production Problems',
    titleAr: 'حلول مشاكل الإنتاج',
    descriptionEn: 'Real failure modes & fixes',
    descriptionAr: 'تشخيص وإصلاح الأخطاء الحقيقية',
    icon: Workflow,
  },
  {
    id: 'about',
    titleEn: 'About & Credentials',
    titleAr: 'نبذة والشهادات',
    descriptionEn: 'Engineering background',
    descriptionAr: 'خلفية هندسية',
    icon: ContactRound,
  },
  {
    id: 'contact',
    titleEn: 'Start a Project',
    titleAr: 'ابدأ مشروعاً',
    descriptionEn: 'Book a technical call',
    descriptionAr: 'احجز مكالمة تقنية',
    icon: Mail,
  },
];

export const MobileExperience: React.FC<MobileExperienceProps> = ({
  onOpenAiAudit,
}) => {
  const { language, t, toggleLanguage } = useLanguage();
  const [showFixedCta, setShowFixedCta] = useState(false);

  useEffect(() => {
    const updateCtaVisibility = () => {
      const hero = document.getElementById('hero');
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 300;
      const scrolledPastHero = heroBottom <= 40;

      const contact = document.getElementById('contact');
      let nearContact = false;
      if (contact) {
        const contactTop = contact.getBoundingClientRect().top;
        if (contactTop <= window.innerHeight - 80) {
          nearContact = true;
        }
      }

      const hasModal =
        document.querySelector('[role="dialog"]') !== null ||
        document.body.style.overflow === 'hidden';

      setShowFixedCta(scrolledPastHero && !nearContact && !hasModal);
    };

    window.addEventListener('scroll', updateCtaVisibility, { passive: true });
    window.addEventListener('resize', updateCtaVisibility, { passive: true });

    const observer = new MutationObserver(updateCtaVisibility);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class'],
    });

    updateCtaVisibility();

    return () => {
      window.removeEventListener('scroll', updateCtaVisibility);
      window.removeEventListener('resize', updateCtaVisibility);
      observer.disconnect();
    };
  }, []);

  const handleAudit = () => {
    sendTelegramActionAlert('إجراء فحص ذكاء اصطناعي من شريط الهاتف', 'Mobile top bar');
    onOpenAiAudit();
  };

  return (
    <div className="mobile-experience md:hidden">
      <div className="mobile-topbar">
        <a href="#hero" className="mobile-brand" aria-label="Mustafa Ashraf Home">
          <span className="mobile-brand-mark">M</span>
          <span>
            <strong>MUSTAFA.AI</strong>
            <small>SYSTEMS ENG</small>
          </span>
        </a>

        <div className="mobile-top-actions">
          <button type="button" onClick={toggleLanguage} className="mobile-top-button" aria-label="Toggle Language">
            {language === 'en' ? 'AR' : 'EN'}
          </button>
          <button type="button" onClick={handleAudit} className="mobile-top-button mobile-audit-button">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI AUDIT</span>
          </button>
        </div>
      </div>

      <div className="mobile-module-header">
        <div>
          <span className="mobile-eyebrow">{language === 'ar' ? '// مركز التحكم' : '// MOBILE COMMAND CENTER'}</span>
          <h2>{language === 'ar' ? 'اختر ما تريد استكشافه' : 'Choose what you want to inspect'}</h2>
        </div>
        <a
          href={PERSONAL_INFO.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          download="Mustafa-Ashraf-Resume.pdf"
          className="mobile-resume-link"
          onClick={() => sendTelegramActionAlert('تحميل السيرة الذاتية من شريط الهاتف', PERSONAL_INFO.resumeUrl)}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>{t('nav', 'resume', 'Resume')}</span>
        </a>
      </div>

      <div className="mobile-module-grid" aria-label={language === 'ar' ? 'أقسام ملف الأعمال' : 'Portfolio sections'}>
        {MOBILE_CARDS.map((card, index) => {
          const Icon = card.icon;
          const title = language === 'ar' ? card.titleAr : card.titleEn;
          const description = language === 'ar' ? card.descriptionAr : card.descriptionEn;
          return (
            <a key={card.id} href={`#${card.id === "skills" ? "radar" : card.id}`} className="mobile-module-card" aria-label={title}>
              <span className="mobile-card-index">0{index + 1}</span>
              <span className="mobile-card-icon">
                <Icon className="h-4 w-4" />
              </span>
              <span className="mobile-card-copy">
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
              <ChevronRight className="mobile-card-arrow h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          );
        })}
      </div>

      <a href="#hero" className="mobile-down-cue" aria-label={language === 'ar' ? 'العودة للأعلى' : 'Back to top'}>
        <ArrowDown className="h-4 w-4" />
        <span>{language === 'ar' ? 'اضغط لفتح القسم' : 'Tap a module to open'}</span>
      </a>

      {showFixedCta && (
        <div className="mobile-fixed-cta animate-fadeIn">
          <div>
            <span className="mobile-live-dot" aria-hidden="true" />
            <span>{language === 'ar' ? 'متاح لمشاريع الذكاء الاصطناعي' : 'Available for AI / ML projects'}</span>
          </div>
          <a href="#contact" className="mobile-fixed-cta-button">
            {t('nav', 'startProject', 'Start a Project / Book Call')}
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </a>
        </div>
      )}
    </div>
  );
};
