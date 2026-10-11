import React, { useState, useEffect } from 'react';
import { X, FileText, Copy, Check, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BriefGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBriefToContact?: (briefText: string) => void;
}

export const BriefGeneratorModal: React.FC<BriefGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyBriefToContact,
}) => {
  const { language } = useLanguage();
  const [problemStatement, setProblemStatement] = useState('');
  const [dataType, setDataType] = useState('Documents & Text / Not sure yet');
  const [interfaceType, setInterfaceType] = useState('Web Interface or API / Open to recommendation');
  const [deploymentTarget, setDeploymentTarget] = useState('Cloud VPS or Server / Discuss during discovery');
  const [timeline, setTimeline] = useState('Flexible / Depends on project scope');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const generateMarkdownBrief = (): string => {
    return `# AI SYSTEM SPECIFICATION BRIEF
Target Engineer: Mustafa Ashraf (AI / ML Systems Engineer)
Generated: ${new Date().toLocaleDateString()}

## 1. Problem Statement
${problemStatement || (language === 'ar' ? 'يحتاج إلى جلسة استكشافية لتحديد المعمارية.' : 'To be determined during technical discovery session.')}

## 2. Ingestion & Data Constraints
- Data Format: ${dataType}

## 3. Delivery Interface
- Expected Delivery: ${interfaceType}

## 4. Infrastructure & Hosting
- Preferred Environment: ${deploymentTarget}

## 5. Target Timeline
- Expected Delivery Window: ${timeline}
`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateMarkdownBrief());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendToContact = () => {
    const brief = generateMarkdownBrief();
    if (onApplyBriefToContact) {
      onApplyBriefToContact(brief);
    }
    onClose();

    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-generator-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <h2 id="brief-generator-title" className="text-xs font-mono text-zinc-300 font-semibold">
              {language === 'ar' ? 'منشئ موجز المشروع الهندسي' : 'Interactive Project Brief Generator'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
            {language === 'ar'
              ? 'هل تحتاج إلى بناء نظام ذكاء اصطناعي؟ املأ هذه الخيارات السريعة لصياغة موجز أولي يساعدنا في تحديد المعمارية المناسبة.'
              : 'Need an AI system built? Fill in these quick preferences to formulate a clear brief ready for architectural discovery.'}
          </p>

          {/* Field 1: Problem */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
              {language === 'ar' ? '1. ما هي المشكلة أو سير العمل المطلوب أتمتته؟' : '1. What core problem or workflow needs automation / AI?'}
            </label>
            <textarea
              rows={3}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              placeholder={
                language === 'ar'
                  ? 'مثال: نحتاج للبحث في آلاف المستندات والتقارير بدقة عالية مع استخراج البيانات وتلخيص النتائج...'
                  : 'e.g. We need sub-second search with exact citations across internal documents and automated synthesis...'
              }
              className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3.5 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          {/* Field 2 & 3 in grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                {language === 'ar' ? '2. صيغة البيانات المتوفرة' : '2. Data Format'}
              </label>
              <select
                value={dataType}
                onChange={(e) => setDataType(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option value="Documents & Text / Not sure yet">General Documents / Not sure yet</option>
                <option value="Unstructured PDFs / Clinical Documents">PDFs / Text Documents</option>
                <option value="Relational SQL Database / Data Warehouse">SQL Database / Warehouse</option>
                <option value="Multimodal Photos / Scans / OCR">Photos / Scans / Multimodal OCR</option>
                <option value="Real-Time Text / Live API Streams">Real-Time Streams / API data</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                {language === 'ar' ? '3. الواجهة أو طريقة الاستخدام' : '3. Delivery Interface'}
              </label>
              <select
                value={interfaceType}
                onChange={(e) => setInterfaceType(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option value="Web Interface or API / Open to recommendation">Open to recommendation</option>
                <option value="FastAPI Microservice / REST API">REST API / Microservice</option>
                <option value="Internal Web Dashboard / Chat UI">Web Dashboard / Chat UI</option>
                <option value="Background Automated Worker / ETL">Background ETL / Agent Worker</option>
              </select>
            </div>
          </div>

          {/* Field 4 & 5 in grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                {language === 'ar' ? '4. البيئة المستهدفة' : '4. Infrastructure & Hosting'}
              </label>
              <select
                value={deploymentTarget}
                onChange={(e) => setDeploymentTarget(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option value="Cloud VPS or Server / Discuss during discovery">Cloud Server / Discuss in discovery</option>
                <option value="Strict On-Premise Air-Gapped Hardware">Strict On-Premise Hardware</option>
                <option value="AWS / GCP Managed Kubernetes">AWS / GCP Cloud</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider block">
                {language === 'ar' ? '5. الجدول الزمني التقديري' : '5. Target Timeline'}
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option value="Flexible / Depends on project scope">Flexible / Scope-dependent</option>
                <option value="Immediate / Next 2-3 Weeks (PoC)">Next 2-3 Weeks (PoC Sprint)</option>
                <option value="4 - 6 Weeks (Production Turnkey)">4 - 6 Weeks (Full Turnkey)</option>
                <option value="Ongoing Engineering Retainer">Ongoing Engineering Retainer</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={handleSendToContact}
              className="w-full sm:flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تضمين هذا الموجز في رسالتي' : 'Use this brief in the message'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-mono text-xs text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">{language === 'ar' ? 'تم النسخ!' : 'Brief Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{language === 'ar' ? 'نسخ نص الموجز' : 'Copy Markdown Brief'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
