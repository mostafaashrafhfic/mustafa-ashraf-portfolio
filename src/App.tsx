import React, { Suspense, useEffect, useRef, useState } from 'react';

import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { CredentialsBlock } from './components/CredentialsBlock';
import { DeferredSection } from './components/DeferredSection';
import { ExpandableMobileSection } from './components/ExpandableMobileSection';
import { MobileExperience } from './components/MobileExperience';
import type { MobileSectionId } from './components/MobileExperience';

const DesktopNavbar = React.lazy(() => import('./components/Navbar'));
const AiAuditModal = React.lazy(() =>
  import('./components/AiAuditModal').then((module) => ({ default: module.AiAuditModal }))
);
const BriefGeneratorModal = React.lazy(() =>
  import('./components/BriefGeneratorModal').then((module) => ({ default: module.BriefGeneratorModal }))
);

const loadProblems = () =>
  import('./components/ProblemsSolved').then((module) => ({ default: module.ProblemsSolved }));
const loadProjects = () => import('./components/Projects');
const loadAgentic = () => import('./components/AgenticTrack');
const loadServices = () => import('./components/Services');
const loadProcess = () =>
  import('./components/ProcessTimeline').then((module) => ({ default: module.ProcessTimeline }));
const loadProof = () =>
  import('./components/MetricsBanner').then((module) => ({ default: module.MetricsBanner }));
const loadSkills = () => import('./components/SkillsMatrix').then((module) => ({ default: module.SkillsMatrix }));
const loadTechRadar = () => import('./components/TechRadar').then((module) => ({ default: module.TechRadar }));
  import('./components/SkillsMatrix').then((module) => ({ default: module.SkillsMatrix }));
const loadAbout = () => import('./components/About').then((module) => ({ default: module.About }));
const loadContact = () => import('./components/Contact').then((module) => ({ default: module.Contact }));

const MOBILE_BREAKPOINT = '(max-width: 767px)';

export const AppContent: React.FC = () => {
  const { language, t } = useLanguage();
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_BREAKPOINT).matches
  );
  const [isAiAuditOpen, setIsAiAuditOpen] = useState(false);
  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [contactInitialMessage, setContactInitialMessage] = useState('');
  const [selectedService, setSelectedService] = useState('Build Custom AI / Clinical RAG System');
  const [mobileSectionRequest, setMobileSectionRequest] = useState<MobileSectionId | null>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT);
    const updateDeviceMode = () => setIsMobile(mediaQuery.matches);
    updateDeviceMode();
    mediaQuery.addEventListener?.('change', updateDeviceMode);
    return () => mediaQuery.removeEventListener?.('change', updateDeviceMode);
  }, []);

  useEffect(() => {
    let totalScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const refreshTotalScroll = () => {
      totalScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };

    const updateProgress = () => {
      const clamped = totalScroll > 0
        ? Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100))
        : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${clamped / 100})`;
        progressRef.current.setAttribute('aria-valuenow', String(Math.round(clamped)));
      }
    };

    const handleResize = () => {
      refreshTotalScroll();
      updateProgress();
    };

    refreshTotalScroll();
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      refreshTotalScroll();
      updateProgress();
    });
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;

    let frame = 0;
    const handleMouseMove = (event: MouseEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.background =
            `radial-gradient(650px circle at ${event.clientX}px ${event.clientY}px, rgba(6, 182, 212, 0.05), transparent 80%)`;
        }
        frame = 0;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isMobile]);

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    if (isMobile) {
      setMobileSectionRequest('contact');
      return;
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-cyan-500 via-cyan-400 to-emerald-400 z-[60] pointer-events-none"
        role="progressbar"
        aria-valuenow={0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={language === 'ar' ? 'تقدم التصفح' : 'Reading progress'}
      />

      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
        aria-hidden="true"
      />

      {!isMobile && (
        <Suspense fallback={null}>
          <DesktopNavbar onOpenAiAudit={() => setIsAiAuditOpen(true)} />
        </Suspense>
      )}

      <main className="flex-1 w-full">
        {/* 1. Hero */}
        <Hero
          onMobileOpenSection={(section) => {
            const el = document.getElementById(section);
            if (el) {
              const y = el.getBoundingClientRect().top + window.scrollY - 80;
              window.scrollTo({ top: y, behavior: 'smooth' });
            }
          }}
        />

        {/* 2. Mobile Command Center (Compact Overview Navigation) */}
        <div id="mobile-modules" className="md:hidden">
          {isMobile && (
            <MobileExperience
              requestedSection={mobileSectionRequest}
              onRequestHandled={() => setMobileSectionRequest(null)}
              onOpenAiAudit={() => setIsAiAuditOpen(true)}
              onOpenBrief={() => setIsBriefOpen(true)}
              selectedService={selectedService}
              contactInitialMessage={contactInitialMessage}
              onSelectService={handleSelectService}
            />
          )}
        </div>

        {/* 3. Selected Projects / Production Work */}
        <div id="projects-section-wrapper" className="w-full">
          <div className="md:hidden w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-2">
            <h2 className="text-xl font-bold text-zinc-100">{language === 'ar' ? 'المشاريع الهندسية' : 'Featured Projects'}</h2>
            <p className="text-sm text-zinc-400 mt-1">{language === 'ar' ? 'أنظمة الذكاء الاصطناعي التي بنيتها، المشاكل التي تحلها، وكيف تعمل.' : 'AI systems I\'ve built, the problems they solve, and how they work.'}</p>
          </div>
          <DeferredSection id="projects" load={loadProjects} minHeight={980} />
        </div>

        {/* 4. Skills & Technical Capabilities */}
        <div id="skills-section-wrapper" className="w-full">
          <DeferredSection id="radar" load={loadSkills} minHeight={850} />
          <div className="md:hidden w-full">
            <ExpandableMobileSection 
              id="credentials-mobile" 
              targetId="credentials" 
              title={language === 'ar' ? 'الشهادات والتدريب التقني' : 'Certifications & Training'} 
              description={language === 'ar' ? 'استكشف شهاداتي وتدريبي التقني المعتمد.' : 'Explore verified certificates and technical training credentials.'}
            >
              <div className="px-4 sm:px-6 w-full max-w-7xl mx-auto mb-8"><CredentialsBlock /></div>
            </ExpandableMobileSection>
          </div>
        </div>

        {/* 5. Verified Evidence / Metrics Banner */}
        <DeferredSection id="proof" load={loadProof} minHeight={320} />

        {/* 6. How I Work & Engineering Methodologies */}
        <div id="how-i-work-section-wrapper" className="w-full">
          <div className="md:hidden w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-2">
            <h2 className="text-xl font-bold text-zinc-100">{language === 'ar' ? 'منهجية العمل والخدمات' : 'How I Work & Services'}</h2>
            <p className="text-sm text-zinc-400 mt-1">{language === 'ar' ? 'تعرف على خدماتي، العملية الهندسية، ونهجي في حل مشاكل الإنتاج.' : 'See my services, engineering process, and approach to solving production problems.'}</p>
          </div>

          <ExpandableMobileSection 
            id="services-mobile" 
            targetId="services" 
            title={language === 'ar' ? 'الخدمات الهندسية' : 'Engineering Services'} 
            description={language === 'ar' ? 'شاهد ما يمكنني بناؤه أو تدقيقه لمشروعك.' : 'See what I can build or audit for your project.'}
          >
            <DeferredSection
              id="services"
              load={loadServices}
              minHeight={950}
              componentProps={{ onSelectService: handleSelectService }}
            />
          </ExpandableMobileSection>

          <ExpandableMobileSection 
            id="process-mobile" 
            targetId="process" 
            title={language === 'ar' ? 'العملية ومراحل التسليم' : 'Engineering Process'} 
            description={language === 'ar' ? 'اكتشف كيف أنقل النظام من مرحلة المراجعة إلى النشر.' : 'Follow how I take a system from review to deployment.'}
          >
            <DeferredSection id="process" load={loadProcess} minHeight={720} />
          </ExpandableMobileSection>

          <ExpandableMobileSection 
            id="agentic-mobile" 
            targetId="agentic" 
            title={language === 'ar' ? 'سير عمل الوكيل (LangGraph)' : 'Live Agent Workflow'} 
            description={language === 'ar' ? 'استكشف كيف ينفذ الوكيل المهام ويدير حالتها وحواجز الأمان.' : 'Explore how the agent executes tasks and manages state.'}
          >
            <DeferredSection id="agentic" load={loadAgentic} minHeight={850} />
          </ExpandableMobileSection>

          <ExpandableMobileSection 
            id="problems-mobile" 
            targetId="problems" 
            title={language === 'ar' ? 'حلول مشاكل الإنتاج' : 'Production Problems Solved'} 
            description={language === 'ar' ? 'اطلع على كيفية تشخيص وإصلاح المشاكل الهندسية في بيئات التشغيل.' : 'See how engineering issues are diagnosed and fixed in production.'}
          >
            <DeferredSection id="problems" load={loadProblems} minHeight={620} />
          </ExpandableMobileSection>

          <div className="md:hidden w-full">
            <ExpandableMobileSection 
              id="techradar-mobile" 
              targetId="techradar" 
              title={language === 'ar' ? 'رادار التقنيات' : 'Tech Radar'} 
              description={language === 'ar' ? 'استكشف الأدوات وأطر العمل وراء مشاريعي.' : 'Explore the tools and frameworks behind my work.'}
            >
              <DeferredSection id="techradar" load={loadTechRadar} minHeight={480} />
            </ExpandableMobileSection>
          </div>
        </div>

        {/* 7. About The Engineer */}
        <div id="about-section-wrapper" className="w-full">
          <ExpandableMobileSection 
            id="about-mobile" 
            targetId="about"
            title={language === 'ar' ? 'نبذة عن المهندس' : 'About the Engineer'} 
            description={language === 'ar' ? 'تعرف على خلفيتي المهنية والأكاديمية وكيف أقارب الهندسة.' : 'Learn about my background, methodology, and engineering ethos.'}
            actionText={language === 'ar' ? 'اقرأ القصة كاملة' : 'Read the Full Story'}
          >
            <DeferredSection id="about" load={loadAbout} minHeight={950} />
          </ExpandableMobileSection>
        </div>

        {/* 8. Contact / Start a Project */}
        <div id="contact-section-wrapper" className="w-full">
          <ExpandableMobileSection 
            id="contact-mobile" 
            targetId="contact"
            title={language === 'ar' ? 'تواصل معي وبدء مشروع' : 'Start a Project / Contact'} 
            description={language === 'ar' ? 'أخبرني عن مشروعك أو المشكلة التي تحتاج إلى حلها.' : 'Tell me about your project or the problem you need to solve.'}
            actionText={language === 'ar' ? 'أخبرني عن مشروعك' : 'Tell Me About Your Project'}
            initiallyExpanded={true}
          >
            <DeferredSection
              id="contact"
              load={loadContact}
              minHeight={880}
              componentProps={{
                onOpenBriefGenerator: () => setIsBriefOpen(true),
                externalMessage: contactInitialMessage,
                selectedService,
              }}
            />
          </ExpandableMobileSection>
        </div>
      </main>

      <Footer />

      {isAiAuditOpen && (
        <Suspense fallback={null}>
          <AiAuditModal
            isOpen
            onClose={() => setIsAiAuditOpen(false)}
            onApplyAuditToContact={(auditSummary) => {
              setContactInitialMessage(auditSummary);
              if (isMobile) setMobileSectionRequest('contact');
            }}
          />
        </Suspense>
      )}

      {isBriefOpen && (
        <Suspense fallback={null}>
          <BriefGeneratorModal
            isOpen
            onClose={() => setIsBriefOpen(false)}
            onApplyBriefToContact={(briefText) => {
              setContactInitialMessage(briefText);
              if (isMobile) setMobileSectionRequest('contact');
            }}
          />
        </Suspense>
      )}
    </div>
  );
};

export const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;
