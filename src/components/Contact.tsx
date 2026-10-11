import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  Calendar,
  ShieldCheck,
  Clock,
  Sparkles,
  Loader2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import {
  dispatchInquiry,
  getWhatsAppUrl,
  getGmailComposeUrl,
  sendTelegramActionAlert,
  SubmissionPayload,
  SubmissionResult,
} from '../utils/submissionService';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

interface ContactProps {
  onOpenBriefGenerator?: () => void;
  externalMessage?: string;
  selectedService?: string;
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

export const GmailIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.272H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.491l8.073-5.998C21.691 2.28 24 3.434 24 5.457z" />
  </svg>
);

export const Contact: React.FC<ContactProps> = ({
  onOpenBriefGenerator,
  externalMessage,
  selectedService,
}) => {
  const { language, t } = useLanguage();
  const { ref, isRevealed } = useIntersectionReveal();
  const [copied, setCopied] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectType, setProjectType] = useState(selectedService || 'Build Custom AI / Clinical RAG System');
  const [message, setMessage] = useState(externalMessage || '');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submissionFeedback, setSubmissionFeedback] = useState<SubmissionResult | null>(null);

  React.useEffect(() => {
    if (externalMessage) {
      setMessage(externalMessage);
    }
  }, [externalMessage]);

  React.useEffect(() => {
    if (selectedService) {
      setProjectType(selectedService);
    }
  }, [selectedService]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    sendTelegramActionAlert('نسخ البريد الإلكتروني (Copy Email)', PERSONAL_INFO.email);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePreFillDiscoveryCall = () => {
    sendTelegramActionAlert('طلب ملء بيانات الموعد بالنموذج', 'Discovery Call Pre-fill');
    setProjectType('Architecture Audit & PoC Sprint');
    const scheduleTemplate =
      language === 'ar'
        ? `أود حجز جلسة استكشافية تقنية (20 دقيقة) لمناقشة المتطلبات.\n\nالمواعيد المفضلة: الأيام القادمة، فترة مسائية\nالهدف الأساسي: مراجعة المعمارية والجدول الزمني.`
        : `I would like to schedule a 20-minute technical discovery call.\n\nPreferred Windows: Next available weekdays\nPrimary Focus: System architecture review & timeline feasibility.`;
    setMessage(scheduleTemplate);
    const formElem = document.getElementById('inquiry-form');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || !message.trim()) {
      alert(language === 'ar' ? 'يرجى كتابة الاسم، البريد الإلكتروني، وتفاصيل المشروع.' : 'Please fill in your name, email, and project scope.');
      return;
    }

    setFormStatus('submitting');

    const payload: SubmissionPayload = {
      name: clientName.trim(),
      email: clientEmail.trim(),
      projectType,
      message: message.trim(),
    };

    try {
      // Dispatches asynchronously to FormSubmit (Email) and Telegram Bot (silent webhook to Mustafa)
      const result = await dispatchInquiry(payload);
      setSubmissionFeedback(result);
      setFormStatus('success');
    } catch (err) {
      console.error('Submission failed:', err);
      setFormStatus('error');
    }
  };

  const handleOpenInGmail = () => {
    if (!clientName.trim() || !clientEmail.trim() || !message.trim()) {
      alert(
        language === 'ar'
          ? 'يرجى ملء الاسم، الإيميل، وتفاصيل المشروع أولاً ليتم تضمينها بالكامل في Gmail.'
          : 'Please fill in your name, email, and project scope first so they are fully included in Gmail.'
      );
      return;
    }

    // Also trigger silent background alert to Telegram so no lead is missed
    dispatchInquiry({
      name: clientName.trim(),
      email: clientEmail.trim(),
      projectType,
      message: `${message.trim()}\n\n[Action: Dispatched via Gmail Web Compose]`,
    }).catch(() => {});

    // Open Gmail web compose in a new tab with the entire form specifications
    const gmailUrl = getGmailComposeUrl({
      name: clientName.trim(),
      email: clientEmail.trim(),
      projectType,
      message: message.trim(),
    });
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative" ref={ref}>
      <div className={`journey-connector ${isRevealed ? 'is-revealed' : ''}`} />
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${isRevealed ? 'is-revealed' : ''}`}>
        {/* Section Header */}
        <div className="flex items-center justify-center gap-3 mb-4 reveal-child">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            09
          </span>
          <span className="text-zinc-500 font-mono text-sm">// DIRECT ENGINEERING CONSULTATION</span>
        </div>

        {/* Availability & Scarcity Capsule */}
        <div className="flex justify-center mb-8 px-2 reveal-child">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-4 py-2 rounded-2xl sm:rounded-full bg-zinc-900/90 border border-cyan-500/40 text-[10px] sm:text-xs font-mono shadow-lg shadow-cyan-950/40 max-w-full text-center">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-zinc-400">{language === 'ar' ? 'التوفر:' : 'AVAILABILITY:'}</span>
              <span className="text-emerald-400 font-bold">{language === 'ar' ? 'متاح لمشروعين فقط في Q4' : '2 SLOTS OPEN FOR Q4'}</span>
            </span>
            <span className="text-zinc-600 hidden sm:inline">|</span>
            <span className="text-cyan-300">{language === 'ar' ? 'رد هندسي واستجابة خلال 24 ساعة' : '24H ARCHITECTURE RESPONSE SLA'}</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-5 sm:p-10 border border-zinc-800/80 relative overflow-hidden mb-10 sm:mb-16 reveal-child">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight mb-3">
              {t('contact', 'title', "Let's Build Something Production-Grade.")}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
              {t('contact', 'subtitle', 'Have a clinical RAG challenge, an agent orchestration bottleneck, or need an AI architecture audit? Reach out directly.')}
            </p>
          </div>

          {/* Interactive Form & Direct Channels Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left mb-10 reveal-child">
            {/* Interactive Contact Form (7 cols) */}
            <form id="inquiry-form" onSubmit={handleSubmitForm} className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="client-name-input" className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                    {language === 'ar' ? 'الاسم / المؤسسة *' : 'Your Name / Organization *'}
                  </label>
                  <input
                    id="client-name-input"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={language === 'ar' ? 'د. سارة جينكنز' : 'e.g. Dr. Sarah Jenkins'}
                    className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-4 py-3 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all placeholder:text-zinc-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="client-email-input" className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                    {language === 'ar' ? 'البريد الإلكتروني *' : 'Work Email *'}
                  </label>
                  <input
                    id="client-email-input"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="sarah@organization.com"
                    className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-4 py-3 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="project-type-select" className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                  {language === 'ar' ? 'نوع المشروع أو التعاقد *' : 'Engagement / Project Type *'}
                </label>
                <select
                  id="project-type-select"
                  name="projectType"
                  aria-label={language === 'ar' ? 'نوع المشروع أو التعاقد' : 'Engagement / Project Type'}
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-4 py-3 text-base sm:text-sm text-zinc-200 font-mono focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                >
                  <option>Build Custom AI / Clinical RAG System</option>
                  <option>Autonomous Multi-Agent Workflow (LangGraph)</option>
                  <option>Model Benchmarking & Low-Latency Deployment</option>
                  <option>Hire AI / ML Engineer (Full-Time or Fractional)</option>
                  <option>Architecture Audit & PoC Sprint</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="project-scope-textarea" className="text-xs font-mono text-zinc-300 uppercase tracking-wider block">
                    {language === 'ar' ? 'نطاق المشروع / المشكلة التقنية *' : 'Project Scope / Problem Statement *'}
                  </label>
                  {onOpenBriefGenerator && (
                    <button
                      type="button"
                      onClick={() => onOpenBriefGenerator()}
                      className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors min-h-[36px]"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{language === 'ar' ? 'إنشاء موجز مخصص' : 'Use Guided Brief Builder'}</span>
                    </button>
                  )}
                </div>
                <textarea
                  id="project-scope-textarea"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    language === 'ar'
                      ? 'اكتب وصفاً للاختناق الحالي، صيغة البيانات، والجدول الزمني المستهدف...'
                      : 'Describe your current bottleneck, dataset format, and target timeline...'
                  }
                  className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all leading-relaxed placeholder:text-zinc-600"
                />
                <p className="text-[11px] text-zinc-500 font-sans">
                  {language === 'ar'
                    ? '🔒 بيانات الاتصال تُستخدم حصرياً للرد الفني على استفسارك ولا يتم مشاركتها إطلاقاً.'
                    : '🔒 Inquiries are securely transmitted for direct technical review and never shared.'}
                </p>
              </div>

              {/* Status & Feedback */}
              {formStatus === 'success' ? (
                <div className="space-y-3 p-4 rounded-2xl bg-emerald-950/70 border border-emerald-500/60 text-xs font-mono text-emerald-200">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-300 block mb-1">
                        {language === 'ar' ? 'تم استلام طلبك بنجاح!' : 'Inquiry Successfully Dispatched!'}
                      </strong>
                      <p className="text-zinc-300 leading-relaxed font-sans text-xs">
                        {language === 'ar'
                          ? 'تم إرسال تفاصيل طلبك مباشرة. سأقوم بمراجعة المتطلبات والتواصل معك خلال 24 ساعة.'
                          : 'Your requirements have been securely delivered. I will review the architecture and follow up within 24 hours.'}
                      </p>
                    </div>
                  </div>

                  {/* Quick Direct Actions on WhatsApp & Gmail */}
                  <div className="pt-2 border-t border-emerald-800/60 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] text-zinc-400 block w-full sm:w-auto">
                      {language === 'ar' ? 'تأكيد إضافي فوري:' : 'Instant Actions:'}
                    </span>
                    <a
                      href={getWhatsAppUrl(
                        language === 'ar'
                          ? `مرحباً مصطفى، أرسلت للتو استفساراً من الموقع بخصوص: ${projectType} (الاسم: ${clientName})`
                          : `Hi Mustafa, I just submitted an inquiry regarding: ${projectType} (Name: ${clientName})`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-[11px] transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-zinc-950" />
                      <span>{language === 'ar' ? 'تأكيد عبر واتساب' : 'WhatsApp'}</span>
                    </a>

                    <a
                      href={getGmailComposeUrl({
                        name: clientName,
                        email: clientEmail,
                        projectType,
                        message,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold text-[11px] transition-colors"
                    >
                      <GmailIcon className="w-3.5 h-3.5 text-red-400" />
                      <span>{language === 'ar' ? 'فتح نسخة في Gmail' : 'Open in Gmail'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setFormStatus('idle');
                        setMessage('');
                      }}
                      className="text-[11px] text-zinc-400 hover:text-white underline ml-auto py-1"
                    >
                      {language === 'ar' ? 'إرسال استفسار جديد' : 'Send Another Inquiry'}
                    </button>
                  </div>
                </div>
              ) : formStatus === 'error' ? (
                <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/60 text-xs font-mono text-red-300 flex items-center justify-between">
                  <span>
                    {language === 'ar'
                      ? 'حدث خطأ في الإرسال. يمكنك المراسلة عبر واتساب أو Gmail مباشرة.'
                      : 'Submission failed. Please reach out via WhatsApp or Gmail directly.'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleOpenInGmail}
                      className="px-2.5 py-1 bg-zinc-900 text-zinc-200 border border-zinc-700 rounded text-[10px]"
                    >
                      Gmail
                    </button>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 bg-emerald-500 text-zinc-950 font-bold rounded text-[10px]"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                /* Dual Action Buttons: Submit On Site + Open In Gmail With Full Form */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {/* Primary Button: Dispatches silently to Telegram & FormSubmit */}
                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20 disabled:opacity-50 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-950" />
                        <span>{language === 'ar' ? 'جاري إرسال الاستفسار...' : 'Submitting Inquiry...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-zinc-950" />
                        <span>{language === 'ar' ? 'إرسال الاستفسار الهندسي' : 'Submit Engineering Inquiry'}</span>
                      </>
                    )}
                  </button>

                  {/* Secondary Button: Redirects directly to Gmail with full form prefilled */}
                  <button
                    type="button"
                    onClick={handleOpenInGmail}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-mono text-xs font-bold text-zinc-100 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/90 hover:border-red-500/60 transition-all hover:-translate-y-0.5 active:translate-y-0 group shadow-sm"
                    title={
                      language === 'ar'
                        ? 'توجيه مباشر لـ Gmail مع تضمين كافة البيانات المدخلة'
                        : 'Open Gmail web compose with the full form specifications prefilled'
                    }
                  >
                    <GmailIcon className="w-4 h-4 text-red-400 group-hover:scale-110 transition-transform" />
                    <span>{language === 'ar' ? 'توجيه لـ Gmail بالفورم كامل' : 'Open In Gmail With Form'}</span>
                  </button>
                </div>
              )}
            </form>

            {/* Direct Booking & Channels (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Technical Discovery Call Card */}
              <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>{language === 'ar' ? 'جلسة تقنية مباشرة' : 'Technical Discovery Call'}</span>
                  </div>
                  <h3 className="text-sm font-bold text-zinc-200 mb-1">
                    {language === 'ar' ? 'حجز مكالمة 20 دقيقة لاستكشاف المتطلبات' : 'Book a 20-Min AI Discovery Call'}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans mb-4 leading-relaxed">
                    {language === 'ar'
                      ? 'مراجعة هندسية لنطاق العمل والجدول الزمني. نقاش معماري بحت بدون أي التزامات مسبقة أو حشو تسويقي.'
                      : 'Direct technical scope review. No obligation or sales fluff — pure architectural feasibility and stack alignment.'}
                  </p>
                </div>

                {/* Direct Booking Actions */}
                <div className="space-y-2.5">
                  {/* WhatsApp Direct Booking Button */}
                  <a
                    href={getWhatsAppUrl(
                      language === 'ar'
                        ? 'مرحباً مصطفى، أود حجز جلسة استكشافية تقنية (20 دقيقة) لمناقشة مشروع ذكاء اصطناعي.'
                        : 'Hi Mustafa, I would like to schedule a 20-minute technical AI discovery call.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      sendTelegramActionAlert(
                        'ضغط على حجز موعد عبر واتساب (WhatsApp Booking)',
                        'جلسة تقنية 20 دقيقة'
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 transition-all shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-zinc-950" />
                    <span>{language === 'ar' ? 'حجز موعد عبر واتساب (فوري)' : 'BOOK VIA WHATSAPP (INSTANT)'}</span>
                  </a>

                  {/* Gmail Direct Discovery Booking Button */}
                  <a
                    href={getGmailComposeUrl({
                      projectType: '20-Min AI Discovery Call',
                      message:
                        language === 'ar'
                          ? 'مرحباً مصطفى، أود حجز جلسة استكشافية تقنية (20 دقيقة) لمراجعة المعمارية والجدول الزمني لمشروع ذكاء اصطناعي.\n\nالمواعيد المفضلة: ...\nنطاق العمل: ...'
                          : 'Hi Mustafa, I would like to schedule a 20-minute technical discovery call regarding system architecture and feasibility.\n\nPreferred Windows: ...\nScope: ...',
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      sendTelegramActionAlert(
                        'ضغط على حجز موعد عبر Gmail (Gmail Booking)',
                        'جلسة تقنية 20 دقيقة'
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold text-zinc-200 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 hover:border-red-500/50 transition-all group"
                  >
                    <GmailIcon className="w-3.5 h-3.5 text-red-400 group-hover:scale-110 transition-transform" />
                    <span>{language === 'ar' ? 'حجز موعد عبر Gmail' : 'SCHEDULE VIA GMAIL WEB'}</span>
                  </a>

                  {/* Pre-fill Form / Email Options */}
                  <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-zinc-400">
                    <button
                      type="button"
                      onClick={handlePreFillDiscoveryCall}
                      className="hover:text-cyan-300 transition-colors underline"
                    >
                      {language === 'ar' ? 'ملء بيانات الموعد بالنموذج' : 'Fill details in form'}
                    </button>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=Discovery%20Call%20Request%20-%20Mustafa%20Ashraf&body=Hi%20Mustafa,%0D%0A%0D%0AI'd%20like%20to%20schedule%20a%2020-minute%20technical%20discovery%20call%20regarding%20an%20AI/ML%20project.%0D%0A%0D%0AProject%20Scope%20/%20Goals:%0D%0A-%20...%0D%0A%0D%0APreferred%20Days%20and%20Time%20Windows:%0D%0A-%20...`}
                      onClick={() =>
                        sendTelegramActionAlert(
                          'ضغط على مراسلة بريدية (Native mail app)',
                          'Discovery Call mailto'
                        )
                      }
                      className="hover:text-zinc-200 transition-colors flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3 text-zinc-400" />
                      <span>{language === 'ar' ? 'برنامج الإيميل الافتراضي' : 'Native mail app'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Channel Card */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  sendTelegramActionAlert(
                    'ضغط على كارت واتساب المباشر',
                    PERSONAL_INFO.phone
                  )
                }
                className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-950/20 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">
                    <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-zinc-400 block">
                      {language === 'ar' ? 'واتساب مباشر' : 'Direct WhatsApp'}
                    </span>
                    <span className="text-xs font-mono font-bold text-zinc-200 block truncate">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* Direct Email Card */}
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 rounded-lg bg-zinc-800 text-cyan-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-zinc-400 block">{language === 'ar' ? 'البريد المباشر' : 'Direct Email'}</span>
                    <span className="text-xs font-mono text-zinc-200 block truncate">{PERSONAL_INFO.email}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors shrink-0 ml-2"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Social Channels: LinkedIn & GitHub */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    sendTelegramActionAlert(
                      'زيارة بروفايل LinkedIn',
                      PERSONAL_INFO.linkedin
                    )
                  }
                  className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-center gap-2 text-xs font-mono text-zinc-300"
                >
                  <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    sendTelegramActionAlert(
                      'زيارة بروفايل GitHub',
                      PERSONAL_INFO.github
                    )
                  }
                  className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-center gap-2 text-xs font-mono text-zinc-300"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-400" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Async-First Collaboration & SLA Statement — hidden on mobile */}
          <div className="hidden sm:grid pt-6 border-t border-zinc-800 grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs font-mono text-zinc-400">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block">Async-First Workflow</strong>
                <span>Documented in shared specs, Loom walkthroughs, and GitHub PRs.</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block">24h Turnaround SLA</strong>
                <span>Initial architecture feedback delivered within 1 business day.</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block">Weekly Live Demos</strong>
                <span>Friday live preview walkthroughs of sprint deliverables.</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Engineering Guarantee */}
        <div className="max-w-4xl mx-auto p-5 sm:p-8 rounded-2xl bg-zinc-900/90 border border-cyan-500/30 shadow-2xl shadow-cyan-950/20 text-center relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-4">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>{t('contact', 'guaranteeTag', 'PRODUCTION ENGINEERING GUARANTEE')}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {t('contact', 'guaranteeTitle', 'Built For Production, Guaranteed In Writing.')}
          </h3>
          <p className="text-zinc-300 text-xs sm:text-sm max-w-2xl mx-auto mb-6 leading-relaxed font-sans">
            {t('contact', 'guaranteeDesc', 'Every engagement includes 100% automated test coverage, complete Dockerization, zero cloud data leak architecture, and a 14-to-30 day post-delivery warranty window. If a pipeline fails my agreed specifications, I fix it at zero extra charge.')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-zinc-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Check className="w-3.5 h-3.5" /> {t('contact', 'pytestPassed', '100% PyTest Passing Rate')}
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Check className="w-3.5 h-3.5" /> {t('contact', 'dockerReady', 'Docker Containerized')}
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Check className="w-3.5 h-3.5" /> {t('contact', 'warrantySla', '30-Day Warranty SLA')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
