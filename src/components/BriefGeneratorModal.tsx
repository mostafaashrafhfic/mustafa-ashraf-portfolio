import React, { useState, useRef } from 'react';
import { X, FileText, Copy, Check, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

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
  const isAr = language === 'ar';
  const [problemStatement, setProblemStatement] = useState('');
  const [dataType, setDataType] = useState('Documents & Text / Not sure yet');
  const [interfaceType, setInterfaceType] = useState('Web Interface or API / Open to recommendation');
  const [deploymentTarget, setDeploymentTarget] = useState('Cloud VPS or Server / Discuss during discovery');
  const [timeline, setTimeline] = useState('Flexible / Depends on project scope');
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(isOpen, dialogRef, onClose);

  if (!isOpen) return null;

  const generateMarkdownBrief = (): string => {
    if (isAr) {
      return `# موجز مواصفات مشروع الذكاء الاصطناعي
المهندس المستهدف: مصطفى أشرف (AI / ML Systems Engineer)
تاريخ الإنشاء: ${new Date().toLocaleDateString('ar-EG')}

## 1. المشكلة أو المسار المطلوب أتمتته
${problemStatement || 'سيتم تحديد التفاصيل خلال الجلسة الاستكشافية التقنية.'}

## 2. صيغة البيانات المتوفرة
- النوع: ${dataType}

## 3. واجهة التسليم المفضلة
- الواجهة: ${interfaceType}

## 4. بيئة الاستضافة والتشغيل
- البيئة: ${deploymentTarget}

## 5. الجدول الزمني التقديري
- الإطار الزمني: ${timeline}
`;
    }
    return `# AI SYSTEM SPECIFICATION BRIEF
Target Engineer: Mustafa Ashraf (AI / ML Systems Engineer)
Generated: ${new Date().toLocaleDateString()}

## 1. Problem Statement
${problemStatement || 'To be determined during technical discovery session.'}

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
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] max-h-[88dvh] overflow-y-auto flex flex-col my-4 text-start overscroll-contain"
      >
        <div className="px-5 sm:px-6 py-4 bg-zinc-900/95 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
            <h2 id="brief-generator-title" className="text-xs sm:text-sm font-mono text-zinc-200 font-semibold">
              {isAr ? 'منشئ موجز المشروع الهندسي' : 'Interactive Project Brief Generator'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-5">
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
            {isAr
              ? 'اختر التفضيلات السريعة أدناه لصياغة موجز هندسي واضح جاهز للمراجعة وتحديد المعمارية.'
              : 'Select quick preferences below to formulate a clear specification brief ready for architectural discovery.'}
          </p>

          <div className="space-y-1.5">
            <label htmlFor="brief-problem" className="text-xs font-mono text-zinc-300 font-semibold block">
              {isAr ? '1. ما هي المشكلة أو سير العمل المطلوب أتمتته؟' : '1. What core problem or workflow needs AI / automation?'}
            </label>
            <textarea
              id="brief-problem"
              rows={3}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              placeholder={
                isAr
                  ? 'مثال: نحتاج للبحث في آلاف المستندات والتقارير بدقة عالية مع توثيق المصادر...'
                  : 'e.g. We need sub-second search with exact citations across internal documents...'
              }
              className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3.5 text-base sm:text-sm text-zinc-100 font-sans focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="brief-data" className="text-xs font-mono text-zinc-300 font-semibold block">
                {isAr ? '2. صيغة البيانات المتوفرة' : '2. Data Format'}
              </label>
              <select
                id="brief-data"
                value={dataType}
                onChange={(e) => setDataType(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-sans focus:outline-none focus:border-cyan-500"
              >
                <option value="Documents & Text / Not sure yet">
                  {isAr ? 'مستندات ونصوص / غير متأكد بعد' : 'General Documents / Not sure yet'}
                </option>
                <option value="Unstructured PDFs / Clinical Documents">
                  {isAr ? 'ملفات PDF وتقارير تخصصية' : 'PDFs / Domain Documents'}
                </option>
                <option value="Relational SQL Database / Data Warehouse">
                  {isAr ? 'قواعد بيانات SQL / جداول' : 'SQL Database / Warehouse'}
                </option>
                <option value="Multimodal Photos / Scans / OCR">
                  {isAr ? 'صور ومسحات ضوئية (OCR)' : 'Photos / Scans / Multimodal OCR'}
                </option>
                <option value="Real-Time Text / Live API Streams">
                  {isAr ? 'تدفقات نصية وواجهات حية' : 'Real-Time Streams / API data'}
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="brief-interface" className="text-xs font-mono text-zinc-300 font-semibold block">
                {isAr ? '3. طريقة التسليم والواجهة' : '3. Delivery Interface'}
              </label>
              <select
                id="brief-interface"
                value={interfaceType}
                onChange={(e) => setInterfaceType(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-sans focus:outline-none focus:border-cyan-500"
              >
                <option value="Web Interface or API / Open to recommendation">
                  {isAr ? 'مفتوح للتوصية الهندسية الأنسب' : 'Open to recommendation'}
                </option>
                <option value="FastAPI Microservice / REST API">
                  {isAr ? 'خدمة REST API / FastAPI مصغرة' : 'REST API / Microservice'}
                </option>
                <option value="Internal Web Dashboard / Chat UI">
                  {isAr ? 'لوحة ويب تفاعلية / محادثة' : 'Web Dashboard / Chat UI'}
                </option>
                <option value="Background Automated Worker / ETL">
                  {isAr ? 'عامل أتمتة خلفي (Background Worker)' : 'Background ETL / Agent Worker'}
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="brief-infra" className="text-xs font-mono text-zinc-300 font-semibold block">
                {isAr ? '4. بيئة الاستضافة المفضلة' : '4. Infrastructure & Hosting'}
              </label>
              <select
                id="brief-infra"
                value={deploymentTarget}
                onChange={(e) => setDeploymentTarget(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-sans focus:outline-none focus:border-cyan-500"
              >
                <option value="Cloud VPS or Server / Discuss during discovery">
                  {isAr ? 'خادم سحابي / يناقش في الاستكشاف' : 'Cloud Server / Discuss in discovery'}
                </option>
                <option value="Strict On-Premise Air-Gapped Hardware">
                  {isAr ? 'خادم محلي معزول بالكامل (On-Premise)' : 'Strict On-Premise Hardware'}
                </option>
                <option value="AWS / GCP Managed Cloud">
                  {isAr ? 'سحابة مؤسسية AWS / GCP' : 'AWS / GCP Managed Cloud'}
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="brief-timeline" className="text-xs font-mono text-zinc-300 font-semibold block">
                {isAr ? '5. الجدول الزمني التقديري' : '5. Target Timeline'}
              </label>
              <select
                id="brief-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3 text-base sm:text-xs text-zinc-200 font-sans focus:outline-none focus:border-cyan-500"
              >
                <option value="Flexible / Depends on project scope">
                  {isAr ? 'مرن / حسب نطاق المشروع' : 'Flexible / Scope-dependent'}
                </option>
                <option value="Immediate / Next 2-3 Weeks (PoC)">
                  {isAr ? 'خلال 2 - 3 أسابيع (نموذج أولي PoC)' : 'Next 2-3 Weeks (PoC Sprint)'}
                </option>
                <option value="4 - 6 Weeks (Production Turnkey)">
                  {isAr ? '4 - 6 أسابيع (نظام إنتاجي متكامل)' : '4 - 6 Weeks (Full Turnkey)'}
                </option>
                <option value="Ongoing Engineering Retainer">
                  {isAr ? 'شراكة هندسية شهرية مستمرة' : 'Ongoing Engineering Retainer'}
                </option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={handleSendToContact}
              className="w-full sm:flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isAr ? 'إدراج الموجز في نموذج التواصل' : 'Use This Brief in Inquiry Form'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-mono text-xs text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">{isAr ? 'تم النسخ!' : 'Brief Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isAr ? 'نسخ نص الموجز' : 'Copy Markdown'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
