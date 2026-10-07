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
  FileText,
  AlertCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { useLanguage } from '../context/LanguageContext';

interface ContactProps {
  onOpenBriefGenerator?: () => void;
  externalMessage?: string;
  selectedService?: string;
}

export const Contact: React.FC<ContactProps> = ({
  onOpenBriefGenerator,
  externalMessage,
  selectedService,
}) => {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectType, setProjectType] = useState(selectedService || 'Build Custom AI / Clinical RAG System');
  const [message, setMessage] = useState(externalMessage || '');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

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
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !message) {
      alert('Please fill in your name, email, and project scope.');
      return;
    }

    setFormStatus('submitting');

    // Smooth client submission simulation with guaranteed SLA feedback
    setTimeout(() => {
      setFormStatus('success');
      // Construct fallback mailto in background
      const subject = encodeURIComponent(`[Inquiry: ${projectType}] from ${clientName}`);
      const body = encodeURIComponent(`Client Name: ${clientName}\nEmail: ${clientEmail}\nService Type: ${projectType}\n\nProject Scope:\n${message}`);
      window.open(`mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`, '_blank');
    }, 800);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 md:py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-1 rounded">
            SECTION 09
          </span>
          <span className="text-zinc-500 font-mono text-sm">// DIRECT ENGINEERING CONSULTATION</span>
        </div>

        {/* Availability & Scarcity Capsule */}
        <div className="flex justify-center mb-8 px-2">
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

        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-5 sm:p-10 border border-zinc-800/80 relative overflow-hidden mb-10 sm:mb-16">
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

          {/* Interactive Form & Discovery Call Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left mb-10">
            {/* Interactive Contact Form (7 cols) */}
            <form onSubmit={handleSubmitForm} className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-zinc-300 uppercase tracking-wider block">
                    Your Name / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Dr. Sarah Jenkins"
                    className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all placeholder:text-zinc-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-zinc-300 uppercase tracking-wider block">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="sarah@organization.com"
                    className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-zinc-300 uppercase tracking-wider block">
                  Engagement / Project Type
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                >
                  <option>Build Custom AI / Clinical RAG System</option>
                  <option>Autonomous Multi-Agent Workflow (LangGraph)</option>
                  <option>Model Benchmarking & Low-Latency Deployment</option>
                  <option>Hire AI / ML Engineer (Full-Time or Fractional)</option>
                  <option>Architecture Audit & PoC Sprint</option>
                </select>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-mono text-zinc-300 uppercase tracking-wider block">
                    Project Scope / Problem Statement
                  </label>
                  {onOpenBriefGenerator && (
                    <button
                      type="button"
                      onClick={onOpenBriefGenerator}
                      className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      <span>Use Guided Brief Builder</span>
                    </button>
                  )}
                </div>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your current bottleneck, dataset format, and target timeline..."
                  className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-100 font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all leading-relaxed placeholder:text-zinc-600"
                />
              </div>

              {formStatus === 'success' ? (
                <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/60 text-xs font-mono text-emerald-300 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Inquiry received! I will review your requirements and respond within 24 hours.</span>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20 disabled:opacity-50 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Send className="w-3.5 h-3.5 text-zinc-950" />
                  <span>{formStatus === 'submitting' ? 'Submitting Inquiry...' : 'Submit Engineering Inquiry'}</span>
                </button>
              )}
            </form>

            {/* Direct Booking & Action Cards (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Schedule Discovery Call */}
              <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>{language === 'ar' ? 'جلسة تقنية مباشرة' : 'Technical Discovery Call'}</span>
                  </div>
                  <h3 className="text-sm font-bold text-zinc-200 mb-1">
                    {language === 'ar' ? 'حجز مكالمة 20 دقيقة لاستكشاف المتطلبات' : 'Book a 20-Min AI Discovery Call'}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans mb-4 leading-relaxed">
                    {language === 'ar'
                      ? 'مراجعة مباشرة لنطاق العمل والجدول الزمني. نقاش معماري بحت بدون أي التزامات مسبقة أو حشو تسويقي.'
                      : 'Direct technical scope review. No obligation or sales fluff — pure architectural feasibility and stack alignment.'}
                  </p>
                </div>

                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Discovery%20Call%20Request%20-%20Mustafa%20Ashraf&body=Hi%20Mustafa,%0D%0A%0D%0AI'd%20like%20to%20schedule%20a%2020-minute%20technical%20discovery%20call%20regarding%20an%20AI/ML%20project.%0D%0A%0D%0AProject%20Scope%20/%20Goals:%0D%0A-%20...%0D%0A%0D%0APreferred%20Days%20and%20Time%20Windows:%0D%0A-%20...`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5 text-zinc-950" />
                  <span>{language === 'ar' ? 'مراسلة لتحديد موعد' : 'EMAIL TO SCHEDULE CALL'}</span>
                </a>
              </div>

              {/* Direct Email Card */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-zinc-800 text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-zinc-400 block">{language === 'ar' ? 'البريد المباشر' : 'Direct Email'}</span>
                    <span className="text-xs font-mono text-zinc-200 block truncate">{PERSONAL_INFO.email}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Social Channels */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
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
