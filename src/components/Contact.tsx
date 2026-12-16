// Section 6 — Frictionless Direct Inquiry, AI Architecture Brief Generator Trigger, 1-Click Channels & Written 30-Day Warranty.

import React, { useState, useEffect } from 'react';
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
  AlertCircle,
  FileText,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioConfig } from '../context/PortfolioConfigContext';
import {
  dispatchInquiry,
  getWhatsAppUrl,
  getGmailComposeUrl,
  sendTelegramActionAlert,
  SubmissionPayload,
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

const DRAFT_STORAGE_KEY = 'mustafa_portfolio_inquiry_draft_v1';

export const Contact: React.FC<ContactProps> = ({
  onOpenBriefGenerator,
  externalMessage,
  selectedService,
}) => {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const { config, activeLens, showToast } = usePortfolioConfig();
  const { ref, isRevealed } = useIntersectionReveal();
  const [copied, setCopied] = useState(false);
  const [botTrap, setBotTrap] = useState('');

  const [clientName, setClientName] = useState(() => {
    try {
      const parsed = JSON.parse(sessionStorage.getItem(DRAFT_STORAGE_KEY) || '{}');
      return parsed.name || activeLens.clientName || '';
    } catch {
      return activeLens.clientName || '';
    }
  });
  const [clientEmail, setClientEmail] = useState(() => {
    try {
      const parsed = JSON.parse(sessionStorage.getItem(DRAFT_STORAGE_KEY) || '{}');
      return parsed.email || '';
    } catch {
      return '';
    }
  });
  const [projectType, setProjectType] = useState(
    selectedService || 'Build Custom AI / Clinical RAG System'
  );
  const [message, setMessage] = useState(() => {
    if (externalMessage) return externalMessage;
    try {
      const parsed = JSON.parse(sessionStorage.getItem(DRAFT_STORAGE_KEY) || '{}');
      return parsed.message || '';
    } catch {
      return '';
    }
  });
  const [validationError, setValidationError] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (externalMessage) {
      setMessage(externalMessage);
      setValidationError(null);
    }
  }, [externalMessage]);

  useEffect(() => {
    if (selectedService) {
      setProjectType(selectedService);
    }
  }, [selectedService]);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ name: clientName, email: clientEmail, message })
      );
    } catch {}
  }, [clientName, clientEmail, message]);

  const serviceOptions = [
    {
      value: 'Build Custom AI / Clinical RAG System',
      labelEn: 'Custom Hybrid RAG / Knowledge Retrieval System',
      labelAr: 'بناء نظام استرجاع RAG هجين أو طبي موثق',
    },
    {
      value: 'Autonomous Multi-Agent Workflow (LangGraph)',
      labelEn: 'LangGraph Multi-Agent / FastMCP Server & Gateway',
      labelAr: 'بناء وكلاء LangGraph وسيرفر MCP أو بوابة نماذج',
    },
    {
      value: 'Full-Stack / Desktop / Mobile AI Application',
      labelEn: 'Full-Stack Web, Electron Desktop, or Mobile AI App',
      labelAr: 'تطوير تطبيق ويب أو سطح مكتب (EXE) أو موبايل متكامل',
    },
    {
      value: 'Model Benchmarking & Low-Latency Deployment',
      labelEn: 'ML Pipeline, Geospatial Twin, or Sub-4ms ONNX API',
      labelAr: 'نمذجة بيانات مكانية أو تسريع استدلال عبر ONNX',
    },
    {
      value: 'Architecture Audit & PoC Sprint',
      labelEn: 'Architecture Audit & Benchmarked PoC Sprint (1–2 Wks)',
      labelAr: 'فحص معماري وبناء نموذج PoC مُقاس (1-2 أسبوع)',
    },
    {
      value: 'Hire AI / ML Engineer (Full-Time or Fractional)',
      labelEn: 'Hire AI Systems Engineer (Full-Time or Fractional)',
      labelAr: 'توظيف مهندس أنظمة ذكاء اصطناعي (دوام كامل أو جزئي)',
    },
  ];

  const activeEmail = config.contact.email || PERSONAL_INFO.email;
  const activePhone = config.contact.phone || PERSONAL_INFO.phone;
  const activeRawPhone = config.contact.rawPhone || PERSONAL_INFO.rawPhone;
  const activeLinkedin = config.contact.linkedin || PERSONAL_INFO.linkedin;
  const activeGithub = config.contact.github || PERSONAL_INFO.github;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(activeEmail);
    setCopied(true);
    showToast(
      isAr ? 'تم نسخ البريد الإلكتروني للحافظة!' : 'Email address copied to clipboard!',
      'cyan'
    );
    sendTelegramActionAlert('Copy Email', activeEmail);
    setTimeout(() => setCopied(false), 2500);
  };

  const validateFields = (): boolean => {
    if (!clientName.trim()) {
      setValidationError(
        isAr ? 'يرجى كتابة الاسم أو اسم الشركة.' : 'Please enter your name or company.'
      );
      return false;
    }
    if (!clientEmail.trim() || !clientEmail.includes('@')) {
      setValidationError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح للتواصل.'
          : 'Please enter a valid work email address.'
      );
      return false;
    }
    if (!message.trim()) {
      setValidationError(
        isAr
          ? 'يرجى كتابة نبذة مختصرة عن المشروع أو استخدام منشئ الموجز.'
          : 'Please describe your project scope or use the Architecture Brief Generator.'
      );
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botTrap.trim().length > 0) {
      setFormStatus('success');
      return;
    }
    if (!validateFields()) return;

    setFormStatus('submitting');

    const payload: SubmissionPayload = {
      name: clientName.trim(),
      email: clientEmail.trim(),
      projectType,
      message: message.trim(),
    };

    try {
      const result = await dispatchInquiry(payload, activeEmail);
      if (result.emailSuccess || result.telegramSuccess) {
        setFormStatus('success');
        try {
          sessionStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch {}
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const handleOpenInGmail = () => {
    if (!validateFields()) return;

    dispatchInquiry(
      {
        name: clientName.trim(),
        email: clientEmail.trim(),
        projectType,
        message: `${message.trim()}\n\n[Action: Dispatched via Gmail Web Compose]`,
      },
      activeEmail
    ).catch(() => {});

    const gmailUrl = getGmailComposeUrl(
      {
        name: clientName.trim(),
        email: clientEmail.trim(),
        projectType,
        message: message.trim(),
      },
      activeEmail
    );
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact-inner"
      className="py-16 sm:py-22 bg-zinc-950 border-t border-zinc-900 relative"
      ref={ref}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-root ${
          isRevealed ? 'is-revealed' : ''
        }`}
      >
        <div className="max-w-6xl mx-auto glass-panel rounded-3xl p-5 sm:p-9 border border-zinc-800 relative overflow-hidden mb-10 reveal-child">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-zinc-800/90 text-start">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-emerald-400 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span>{isAr ? config.hero.slotsBadgeAr : config.hero.slotsBadgeEn}</span>
              </div>
              <h2 className="heading-section font-bold text-zinc-100">
                {t('contact', 'title')}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed font-sans max-w-2xl">
                {t('contact', 'subtitle')}
              </p>
            </div>

            {onOpenBriefGenerator && (
              <button
                type="button"
                onClick={onOpenBriefGenerator}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-950/90 border border-cyan-700/60 text-xs font-mono font-semibold text-cyan-300 hover:text-cyan-200 transition-colors self-start sm:self-auto shrink-0"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>
                  {isAr ? 'مولّد موجز المعمارية الذكي' : 'AI Architecture Brief Generator'}
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-start">
            {/* Left: Direct Inquiry Form */}
            <form
              id="inquiry-form"
              noValidate
              onSubmit={handleSubmitForm}
              className="lg:col-span-7 space-y-4"
            >
              {/* Honeypot */}
              <div
                aria-hidden="true"
                className="w-0 h-0 overflow-hidden opacity-0 absolute top-0 left-0 pointer-events-none"
              >
                <label htmlFor="company-website-hp">Company Website</label>
                <input
                  id="company-website-hp"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botTrap}
                  onChange={(e) => setBotTrap(e.target.value)}
                />
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/50 text-xs text-red-200 flex items-center gap-2.5 animate-fadeIn"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="client-name-input"
                    className="text-xs font-mono text-zinc-300 font-semibold block"
                  >
                    {isAr ? 'الاسم / الشركة *' : 'Name / Organization *'}
                  </label>
                  <input
                    id="client-name-input"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder={isAr ? 'مثال: م. أحمد طارق' : 'e.g. Sarah Jenkins'}
                    className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-4 py-3 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 transition-colors placeholder:text-zinc-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="client-email-input"
                    className="text-xs font-mono text-zinc-300 font-semibold block"
                  >
                    {isAr ? 'بريد العمل *' : 'Work Email *'}
                  </label>
                  <input
                    id="client-email-input"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={clientEmail}
                    onChange={(e) => {
                      setClientEmail(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="name@company.com"
                    className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-4 py-3 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 transition-colors placeholder:text-zinc-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="project-type-select"
                  className="text-xs font-mono text-zinc-300 font-semibold block"
                >
                  {isAr ? 'مسار المشروع *' : 'Engineering Track *'}
                </label>
                <select
                  id="project-type-select"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-4 py-3 text-base sm:text-sm text-zinc-200 font-sans focus:outline-none focus:border-cyan-400 transition-colors"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {isAr ? opt.labelAr : opt.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="project-scope-textarea"
                  className="text-xs font-mono text-zinc-300 font-semibold block"
                >
                  {isAr ? 'المتطلبات التقنية والجدول الزمني *' : 'System Scope & Constraints *'}
                </label>
                <textarea
                  id="project-scope-textarea"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder={
                    isAr
                      ? 'صف الاختناق الحالي، طبيعة البيانات، ومتطلبات الاستضافة...'
                      : 'Describe your current bottleneck, data sources, and target deployment window...'
                  }
                  className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 transition-colors leading-relaxed placeholder:text-zinc-500"
                />
              </div>

              {formStatus === 'success' ? (
                <div
                  role="status"
                  className="space-y-3 p-4 rounded-2xl bg-emerald-950/70 border border-emerald-500/60 text-xs text-emerald-200"
                >
                  <div className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-300 block mb-1 font-mono">
                        {isAr ? 'تم إرسال استفسارك بنجاح!' : 'Inquiry Dispatched!'}
                      </strong>
                      <p className="text-zinc-200 leading-relaxed font-sans text-xs">
                        {isAr
                          ? 'وصلت تفاصيل مشروعك مباشرة، وسأرد عليك بمراجعة معمارية خلال 24 ساعة.'
                          : 'Your specs arrived directly. Expect an engineering response within 24 hours.'}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-emerald-800/60 flex flex-wrap items-center gap-2">
                    <a
                      href={getWhatsAppUrl(
                        isAr
                          ? `مرحباً مصطفى، أرسلت استفساراً من الموقع بخصوص: ${projectType} (${clientName})`
                          : `Hi Mustafa, I just sent an inquiry regarding: ${projectType} (${clientName})`,
                        activeRawPhone
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-bold text-xs transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-zinc-950" />
                      <span>{isAr ? 'متابعة فورية عبر واتساب' : 'Instant WhatsApp Ping'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setFormStatus('idle');
                        setMessage('');
                      }}
                      className="min-h-[42px] text-xs text-zinc-300 hover:text-white underline ms-auto px-2"
                    >
                      {isAr ? 'إرسال رسالة أخرى' : 'Send Another'}
                    </button>
                  </div>
                </div>
              ) : formStatus === 'error' ? (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-950/60 border border-red-500/60 text-xs text-red-200 flex flex-wrap items-center justify-between gap-3"
                >
                  <span>
                    {isAr
                      ? 'تعذر الإرسال المباشر حالياً (مسودتك محفوظة). أرسل بضغطة واحدة عبر واتساب أو Gmail:'
                      : 'Direct relay unavailable (draft saved). Send immediately via WhatsApp or Gmail:'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleOpenInGmail}
                      className="min-h-[42px] px-3.5 py-2 bg-zinc-900 text-zinc-100 border border-zinc-700 rounded-lg text-xs font-mono"
                    >
                      Gmail
                    </button>
                    <a
                      href={getWhatsAppUrl(`${projectType}\n\n${message}`.trim(), activeRawPhone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center px-3.5 py-2 bg-emerald-400 text-zinc-950 font-bold rounded-lg text-xs font-mono"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-1">
                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                    {isAr
                      ? 'تصل رسالتك مباشرة إلى مصطفى عبر بوت خاص وبريد آمن للرد فقط — يرجى عدم إدراج أي بيانات مرضى أو أسرار حساسة.'
                      : 'Delivered privately via encrypted relay & email solely to reply. 30-day warranty covers agreed specs — do not include patient/PHI secrets.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="cta-sheen min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-colors disabled:opacity-50 whitespace-nowrap"
                    >
                      {formStatus === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-zinc-950 shrink-0" />
                          <span>{isAr ? 'جاري الإرسال...' : 'Sending...'}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-zinc-950 shrink-0" />
                          <span>{isAr ? 'إرسال الاستفسار' : 'Send Inquiry'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenInGmail}
                      className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-semibold text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 transition-colors whitespace-nowrap"
                    >
                      <GmailIcon className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{isAr ? 'مراسلة عبر Gmail' : 'Email via Gmail'}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>

            {/* Right: 1-Click Schedule Call, Copy Email & Direct Channels */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>{t('contact', 'scheduleTitle')}</span>
                </div>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                  {t('contact', 'scheduleDesc')}
                </p>

                <a
                  href={getWhatsAppUrl(
                    isAr
                      ? 'مرحباً مصطفى، أود حجز مكالمة تقنية (20 دقيقة) لمناقشة مشروع ذكاء اصطناعي.'
                      : 'Hi Mustafa, I would like to schedule a 20-minute technical discovery call.',
                    activeRawPhone
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sendTelegramActionAlert('WhatsApp Click', 'Discovery Call')}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-zinc-950 shrink-0" />
                  <span>{isAr ? 'حجز سريع عبر واتساب' : 'Schedule via WhatsApp'}</span>
                </a>

                <a
                  href={getGmailComposeUrl(
                    {
                      projectType: '20-Min Architecture Discovery Call',
                      message: isAr
                        ? 'مرحباً مصطفى، أود تنسيق موعد لمكالمة استكشافية تقنية (20 دقيقة).'
                        : 'Hi Mustafa, I would like to book a 20-minute technical discovery call.',
                    },
                    activeEmail
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold text-zinc-200 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 transition-colors"
                >
                  <GmailIcon className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>{isAr ? 'حجز موعد عبر البريد' : 'Schedule via Email'}</span>
                </a>
              </div>

              {/* 1-Click Copy Email Card (Full Email Readable Without Ellipsis) */}
              <div className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                  <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-cyan-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-zinc-400 block">
                      {isAr ? 'البريد المباشر' : 'Direct Email'}
                    </span>
                    <bdi
                      dir="ltr"
                      className="ltr-isolate text-xs font-mono text-zinc-100 block break-all leading-snug"
                    >
                      {activeEmail}
                    </bdi>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={isAr ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                  className="min-h-[42px] w-full sm:w-auto px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-100 inline-flex items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">{t('contact', 'copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{t('contact', 'copyEmail')}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Phone / WhatsApp + Profiles */}
              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={getWhatsAppUrl(undefined, activeRawPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={activePhone}
                  className="min-h-[44px] px-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-emerald-500/50 transition-colors flex items-center justify-center gap-1.5 text-xs font-mono text-zinc-200"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span dir="ltr" className="ltr-isolate">
                    WhatsApp
                  </span>
                </a>

                <a
                  href={activeLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-center gap-1.5 text-xs font-mono text-zinc-200"
                >
                  <Linkedin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span dir="ltr" className="ltr-isolate">
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500 rtl:-scale-x-100 shrink-0" />
                </a>

                <a
                  href={activeGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-center gap-1.5 text-xs font-mono text-zinc-200"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span dir="ltr" className="ltr-isolate">
                    GitHub
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500 rtl:-scale-x-100 shrink-0" />
                </a>
              </div>

              {/* SLA Quick Facts */}
              <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2 text-xs text-zinc-400 font-sans">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'رد هندسي مباشر خلال 24 ساعة عمل'
                      : 'Direct technical reply within 24 business hours'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'عروض تقدم أسبوعية حية وطلبات سحب PRs نظيفة'
                      : 'Weekly live sprint walkthroughs & documented Git PRs'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Written 30-Day Production Engineering Warranty Badge */}
        <div className="max-w-6xl mx-auto p-6 sm:p-8 rounded-2xl bg-zinc-900/85 border border-cyan-500/35 text-center reveal-child">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-3">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{t('contact', 'guaranteeTag')}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-zinc-50 mb-2.5">
            {t('contact', 'guaranteeTitle')}
          </h3>
          <p className="text-zinc-300 text-xs sm:text-sm max-w-2xl mx-auto mb-5 leading-relaxed font-sans">
            {t('contact', 'guaranteeDesc')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-emerald-400">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 shrink-0" /> {t('contact', 'pytestPassed')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 shrink-0" /> {t('contact', 'dockerReady')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 shrink-0" /> {t('contact', 'warrantySla')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
