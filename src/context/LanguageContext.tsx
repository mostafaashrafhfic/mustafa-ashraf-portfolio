// Bilingual EN/AR state provider synced directly with src/utils/urlLens.ts and PortfolioConfigContext.

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  PORTFOLIO_URL_LANG_EVENT,
  buildLensUrl,
  extractUrlLangFromLocation,
} from '../utils/urlLens';

export type Language = 'en' | 'ar';

export interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (section: string, key: string, fallback?: string) => string;
}

function syncUrlPrefixOnLanguageSwitch(nextLang: Language): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname.startsWith('/studio')) return;

  const currentUrlLang = extractUrlLangFromLocation(window.location.pathname);
  if (currentUrlLang !== null) {
    const hash = window.location.hash || '';
    const nextUrl = buildLensUrl(
      `${window.location.pathname}${window.location.search}`,
      nextLang
    );
    const fullNext = `${nextUrl}${hash}`;
    const fullCurrent = `${window.location.pathname}${window.location.search}${hash}`;
    if (fullNext !== fullCurrent) {
      window.history.replaceState(null, '', fullNext);
    }
  }
}

export const translations: Record<Language, Record<string, Record<string, string>>> = {
  en: {
    nav: {
      work: 'Work',
      architecture: 'Architecture',
      capabilities: 'Capabilities',
      engagements: 'Engagements',
      contact: 'Contact',
      resume: 'Resume',
      certificates: 'Certificates',
      bookCall: 'Start Project',
      startProject: 'Start a Project / Book Call',
    },
    hero: {
      statusPrefix: 'STATUS:',
      status: 'PRODUCTION SYSTEMS',
      location: 'Cairo / Global Remote',
      availability: 'Open for Select Builds',
      name: 'Mustafa Ashraf',
      title: 'Production AI & ML Systems Engineer',
      tagline: 'Production AI Systems Engineered with Strict Performance Bounds.',
      subtitle:
        'Citation-grounded Clinical RAG, multi-process LLM and MCP gateways, geospatial intelligence pipelines, and quantized ML microservices backed by automated tests.',
      ctaWork: 'Inspect Selected Systems',
      ctaProject: 'Start a Project',
    },
    projects: {
      title: 'Selected Production Systems',
      subtitle:
        'Three curated production systems matched to your active technical lens, each shipped with verifiable source code, live UI captures, and empirical metrics.',
      sourceCode: 'Repo',
      caseStudy: 'Case Study',
      arsenalTitle: 'Explore Complete Engineering Arsenal',
      arsenalSub:
        'Browse all 11 shipped systems across Clinical RAG, MCP Gateways, Geospatial ML, Desktop/Mobile Apps, and Media Automation.',
    },
    architecture: {
      title: 'Interactive Architecture & Telemetry Inspector',
      subtitle:
        'Inspect how requests move through retrieval gates, cyclical state routers, and quantized ONNX runtimes before reaching production users.',
    },
    capabilities: {
      title: 'Production Failure Modes & Verifiable Stack',
      subtitle:
        'Prototypes fail on hallucinations, latency spikes, runaway loops, and schema drift. Every tool in my stack maps directly to a shipped repository.',
    },
    engagements: {
      title: 'Engagements, 30-Day Delivery & Verified Credentials',
      subtitle:
        'Fixed-scope engineering sprints with working Day-10 MVPs, Dockerized handoff, and verified academic and national trainer fellowships.',
    },
    contact: {
      title: 'Start a Production Engineering Engagement',
      subtitle:
        'Share your architecture bottleneck, dataset constraints, or target timeline. You receive a direct technical assessment within 24 hours.',
      scheduleTitle: '20-Min Architecture Discovery Call',
      scheduleDesc: 'Direct scope, stack, and feasibility review with zero sales fluff.',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      guaranteeTag: 'WRITTEN 30-DAY PRODUCTION WARRANTY',
      guaranteeTitle: 'Dockerized, Tested, and Backed by a 30-Day Engineering Warranty.',
      guaranteeDesc:
        'For 30 days after handoff, defects failing the agreed acceptance tests are fixed at zero cost (first response within 1 business day). Excludes new feature scope or breaking third-party model/API changes.',
      pytestPassed: 'Automated CI Test Suite',
      dockerReady: 'Docker Containerized',
      warrantySla: '30-Day Written Warranty',
    },
    footer: {
      systemReady: 'VERIFIED BUILD',
      rights: '© 2026 Mustafa Ashraf',
      notice: 'Production AI & Systems Engineering • Automated CI Tests • Cairo & Global Remote',
    },
  },
  ar: {
    nav: {
      work: 'الأعمال',
      architecture: 'المعمارية',
      capabilities: 'القدرات',
      engagements: 'التعاقد والخبرة',
      contact: 'تواصل',
      resume: 'السيرة الذاتية',
      certificates: 'الشهادات',
      bookCall: 'ابدأ مشروعاً',
      startProject: 'بدء مشروع / حجز جلسة تقنية',
    },
    hero: {
      statusPrefix: 'الحالة:',
      status: 'أنظمة إنتاجية موثقة',
      location: 'القاهرة / عمل عن بُعد عالمياً',
      availability: 'متاح لمشاريع مختارة',
      name: 'مصطفى أشرف',
      title: 'مهندس أنظمة الذكاء الاصطناعي وتعلّم الآلة',
      tagline: 'هندسة أنظمة ذكاء اصطناعي إنتاجية بأداء وحسابات دقيقة.',
      subtitle:
        'أنظمة RAG سريرية موثقة بالمراجع، ووكلاء LangGraph وبوابات MCP متعددة العمليات، وتوائم رقمية مكانية، وخدمات استدلال مكممة مدعومة باختبارات آلية.',
      ctaWork: 'استعراض الأنظمة المختارة',
      ctaProject: 'ابدأ مشروعك',
    },
    projects: {
      title: 'أنظمة إنتاجية مختارة قابلة للتحقق',
      subtitle:
        'ثلاثة أنظمة منتقاة وفق العدسة التقنية النشطة، كل نظام مدعوم بشيفرة مصدرية واضحة، ولقطات حية للواجهة، وأرقام أداء مقاسة.',
      sourceCode: 'الكود',
      caseStudy: 'دراسة الحالة',
      arsenalTitle: 'استكشف الترسانة الهندسية الكاملة',
      arsenalSub:
        'تصفح جميع الأنظمة الـ 11 المنفذة في مجالات الـ RAG، وبوابات الـ MCP، والبيانات المكانية، وتطبيقات سطح المكتب والموبايل، وأتمتة الميديا.',
    },
    architecture: {
      title: 'فاحص المعمارية والتيليمتري التفاعلي',
      subtitle:
        'افحص مسار البيانات الفعلي عبر بوابات الاسترجاع الهجين، وموجهات الحالات الدورية، ومحركات الاستدلال المكممة قبل وصولها للمستخدم.',
    },
    capabilities: {
      title: 'تشخيص أعطال الإنتاج والمكدس التقني الموثق',
      subtitle:
        'النماذج التجريبية تتعطل بسبب الهلوسة وبطء الاستجابة والحلقات غير المنضبطة. كل أداة هنا مرتبطة مباشرة بمستودع برمجي حقيقي.',
    },
    engagements: {
      title: 'مسارات التعاقد، سبرنت الـ 30 يوماً، والاعتمادات الرسمية',
      subtitle:
        'سبرنتات هندسية بنطاق واضح ونموذج أولي يعمل خلال 10 أيام، وتسليم كامل بحاويات Docker، مع سجل تدريبي وأكاديمي معتمد.',
    },
    contact: {
      title: 'ابدأ مشروعاً هندسياً جاهزاً للإنتاج',
      subtitle:
        'شارك تفاصيل الاختناق التقني أو طبيعة البيانات أو الجدول الزمني المستهدف، وستصلك مراجعة معمارية مباشرة خلال 24 ساعة.',
      scheduleTitle: 'جلسة استكشافية تقنية (20 دقيقة)',
      scheduleDesc: 'مراجعة مباشرة للمعمارية والجدوى والجدول الزمني بدون مقدمات تسويقية.',
      copyEmail: 'نسخ البريد',
      copied: 'تم النسخ',
      guaranteeTag: 'ضمان هندسي مكتوب لمدة 30 يوماً',
      guaranteeTitle: 'تغليف Docker واختبارات آلية وضمان صيانة لمدة 30 يوماً.',
      guaranteeDesc:
        'لمدة 30 يوماً بعد التسليم، أي خلل يخالف اختبارات القبول المتفق عليها يُعالج مجاناً (أول استجابة خلال يوم عمل واحد). لا يشمل الميزات الجديدة أو التغييرات الجذرية من مزودي الـ API الخارجيين.',
      pytestPassed: 'اختبارات CI مؤتمتة',
      dockerReady: 'حاويات Docker جاهزة',
      warrantySla: 'ضمان مكتوب 30 يوماً',
    },
    footer: {
      systemReady: 'بناء موثق',
      rights: '© 2026 مصطفى أشرف',
      notice: 'هندسة أنظمة الذكاء الاصطناعي للإنتاج • اختبارات CI مؤتمتة • القاهرة وعن بُعد عالمياً',
    },
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const urlLang = extractUrlLangFromLocation();
    if (urlLang) {
      try {
        localStorage.setItem('portfolio_language', urlLang);
      } catch {}
      return urlLang;
    }
    try {
      const saved = localStorage.getItem('portfolio_language') as Language;
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const applyLanguage = useCallback((lang: Language, syncUrl: boolean) => {
    setLanguageState((prev) => (prev === lang ? prev : lang));
    try {
      localStorage.setItem('portfolio_language', lang);
    } catch {}
    if (syncUrl) {
      syncUrlPrefixOnLanguageSwitch(lang);
    }
  }, []);

  const setLanguage = useCallback(
    (lang: Language) => {
      applyLanguage(lang, true);
    },
    [applyLanguage]
  );

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const nextLang: Language = prev === 'en' ? 'ar' : 'en';
      try {
        localStorage.setItem('portfolio_language', nextLang);
      } catch {}
      syncUrlPrefixOnLanguageSwitch(nextLang);
      return nextLang;
    });
  }, []);

  useEffect(() => {
    const handleUrlLangEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ lang?: string } | string>).detail;
      const incoming = typeof detail === 'string' ? detail : detail?.lang;
      if (incoming === 'ar' || incoming === 'en') {
        applyLanguage(incoming, false);
      }
    };

    const handlePopState = () => {
      const urlLang = extractUrlLangFromLocation();
      if (urlLang) {
        applyLanguage(urlLang, false);
      }
    };

    window.addEventListener(PORTFOLIO_URL_LANG_EVENT, handleUrlLangEvent);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener(PORTFOLIO_URL_LANG_EVENT, handleUrlLangEvent);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [applyLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = useCallback(
    (section: string, key: string, fallback?: string): string => {
      return (
        translations[language]?.[section]?.[key] ??
        fallback ??
        translations.en?.[section]?.[key] ??
        key
      );
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
