import React, { useState, useRef } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, Database, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface AiAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyAuditToContact?: (auditSummary: string) => void;
}

interface Question {
  id: string;
  title: string;
  subtitle: string;
  options: { label: string; detail: string; code: string }[];
}

export const AiAuditModal: React.FC<AiAuditModalProps> = ({
  isOpen,
  onClose,
  onApplyAuditToContact,
}) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { label: string; code: string }>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(isOpen, dialogRef, onClose);

  const questions: Question[] = isAr
    ? [
        {
          id: 'dataType',
          title: '01 // ما هي الصيغة الأساسية لبياناتك؟',
          subtitle: 'فهم بنية البيانات يحدد استراتيجية التجزئة والفهرسة المثالية.',
          options: [
            { label: 'مستندات وملفات غير مهيكلة', detail: 'ملفات PDF، تقارير سريرية، أدلة تشغيل وعقود', code: 'RAG_CHUNK' },
            { label: 'قواعد بيانات علائقية وجداول SQL', detail: 'PostgreSQL، MySQL، مستودعات بيانات مؤسسية', code: 'SQL_AGENT' },
            { label: 'وسائط وصور ومسحات ضوئية', detail: 'صور، مسحات أشعة/أنسجة، فواتير وإيصالات', code: 'VISION_OCR' },
            { label: 'تدفقات نصية حية وعالية الكثافة', detail: 'مراجعات عملاء، محادثات دعم، سجلات فورية', code: 'STREAM_NLP' },
          ],
        },
        {
          id: 'targetProblem',
          title: '02 // ما التحدي التشغيلي الرئيسي المطلوب حله؟',
          subtitle: 'يحدد النمط المعماري الأنسب (RAG مقابل وكيل متعدد الخطوات مقابل مصنف سريع).',
          options: [
            { label: 'البحث الدلالي واسترجاع الأدلة الموثقة', detail: 'إجابات فورية بإسناد دقيق للمراجع وصفر هلوسة', code: 'HYBRID_RAG' },
            { label: 'أتمتة مسار عمل ذاتي متعدد الخطوات', detail: 'وكيل يصحح ذاته ويستدعي واجهات وأدوات خارجية', code: 'LANGGRAPH_AGENT' },
            { label: 'تصنيف وتحليل فائق السرعة بتكلفة منخفضة', detail: 'معالجة آلاف النصوص في أجزاء من المللي ثانية محلياً', code: 'ONNX_BENCHMARK' },
            { label: 'استخراج البيانات وتحويلها لـ JSON مهيكل', detail: 'تحويل النصوص الفوضوية إلى عقود بيانات Pydantic صارمة', code: 'SCHEMA_PARSER' },
          ],
        },
        {
          id: 'privacy',
          title: '03 // ما متطلبات الخصوصية والامتثال لبياناتك؟',
          subtitle: 'يحدد إمكانية استخدام السحابة العامة أو ضرورة العزل الداخلي الكامل.',
          options: [
            { label: 'سرية قصوى / رعاية صحية (HIPAA / On-Prem)', detail: 'يُمنع خروج أي بيانات خارج الخادم المحلي أو السحابة الخاصة', code: 'LOCAL_AIRGAP' },
            { label: 'خصوصية مؤسسية (SOC2 / Zero Retention)', detail: 'مسموح بواجهات مؤسسية لا تحتفظ بالبيانات للتدريب', code: 'PRIVATE_CLOUD' },
            { label: 'تطبيق ويب تجاري قياسي', detail: 'واجهات النماذج القياسية (Gemini / OpenAI) معتمدة', code: 'COMMERCIAL_API' },
          ],
        },
        {
          id: 'scale',
          title: '04 // ما حجم الطلبات اليومي المتوقع؟',
          subtitle: 'يحدد ميزانية زمن الاستجابة ومواصفات الاستضافة.',
          options: [
            { label: 'أداة داخلية للفريق المختص', detail: 'أقل من 500 طلب يومياً (خادم VPS اقتصادي)', code: 'LOW_SCALE' },
            { label: 'تطبيق موجه للعملاء المباشرين', detail: '1,000 إلى 50,000 طلب يومياً (FastAPI لاتزامني + Redis)', code: 'MED_SCALE' },
            { label: 'تدفق بيانات مؤسسي ضخم', detail: 'ملايين العناصر يومياً (محرك استدلال ONNX مكمم)', code: 'HIGH_SCALE' },
          ],
        },
      ]
    : [
        {
          id: 'dataType',
          title: '01 // What primary format is your data in?',
          subtitle: 'Understanding the underlying structure determines chunking and ingestion strategy.',
          options: [
            { label: 'Unstructured Documents', detail: 'PDFs, Clinical notes, Guidelines, Manuals', code: 'RAG_CHUNK' },
            { label: 'Relational / SQL Tables', detail: 'PostgreSQL, MySQL, Enterprise data warehouses', code: 'SQL_AGENT' },
            { label: 'Multimodal Media', detail: 'Photos, Histology scans, Receipts, Audio files', code: 'VISION_OCR' },
            { label: 'Real-Time Text / Streams', detail: 'Customer reviews, Support chats, Live logs', code: 'STREAM_NLP' },
          ],
        },
        {
          id: 'targetProblem',
          title: '02 // What core operational challenge needs solving?',
          subtitle: 'Identifies the appropriate architectural archetype (RAG vs Agent vs Classifier).',
          options: [
            { label: 'Search & Evidence Retrieval', detail: 'Instant answers with exact citations and zero hallucination', code: 'HYBRID_RAG' },
            { label: 'Multi-Step Autonomous Workflow', detail: 'Self-correcting agent calling external APIs and tools', code: 'LANGGRAPH_AGENT' },
            { label: 'High-Throughput Classification', detail: 'Classifying thousands of items in milliseconds at minimal cost', code: 'ONNX_BENCHMARK' },
            { label: 'Data Extraction & Structuring', detail: 'Converting messy text into strict Pydantic JSON schemas', code: 'SCHEMA_PARSER' },
          ],
        },
        {
          id: 'privacy',
          title: '03 // What compliance & data privacy boundaries apply?',
          subtitle: 'Defines whether cloud APIs are acceptable or air-gapped deployment is required.',
          options: [
            { label: 'Strict Confidential / Healthcare (HIPAA)', detail: 'Zero data can leave local hardware or private VPC', code: 'LOCAL_AIRGAP' },
            { label: 'SOC2 / Corporate Privacy', detail: 'Zero data retention enterprise endpoints acceptable', code: 'PRIVATE_CLOUD' },
            { label: 'Standard Web Application', detail: 'Commercial API endpoints (Gemini, OpenAI) approved', code: 'COMMERCIAL_API' },
          ],
        },
        {
          id: 'scale',
          title: '04 // What is your expected query / request volume?',
          subtitle: 'Determines latency budgets and hosting infrastructure.',
          options: [
            { label: 'Internal Team Tool', detail: '< 500 requests / day (Lightweight Docker VPS)', code: 'LOW_SCALE' },
            { label: 'Customer-Facing Application', detail: '1,000 - 50,000 requests / day (Async FastAPI + Redis)', code: 'MED_SCALE' },
            { label: 'High-Throughput Enterprise Stream', detail: 'Millions of items / day (Quantized ONNX inference)', code: 'HIGH_SCALE' },
          ],
        },
      ];

  const handleSelectOption = (questionId: string, optionLabel: string, code: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: { label: optionLabel, code } }));
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const resetAudit = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const getAuditRecommendation = () => {
    const privacyCode = answers['privacy']?.code;
    const problemCode = answers['targetProblem']?.code;

    if (privacyCode === 'LOCAL_AIRGAP') {
      return isAr
        ? {
            title: 'معمارية RAG هجينة معزولة بالكامل (Air-Gapped Hybrid RAG)',
            summary:
              'يتطلب ملف الامتثال لديك صفر خروج للبيانات؛ المعمارية الموصى بها: فهرس متجهات ChromaDB داخل حاوية محلية، تجزئة PDF تحترم الجداول، إعادة ترتيب هجينة BM25 + BioLinkBERT، وعقود تحقق Pydantic صارمة.',
            estTimeline: 'سبرنت 3 - 4 أسابيع',
            estMonthlyInfra: '$10 - $20 شهرياً (صفر تسرب سحابي)',
          }
        : {
            title: 'Air-Gapped Hybrid RAG with Local Vector Storage',
            summary:
              'Your compliance profile demands zero data egress. Recommended architecture: In-container ChromaDB vector index, layout-aware PDF chunking, BM25 + BioLinkBERT hybrid re-ranking, and strict Pydantic guardrails.',
            estTimeline: '3 - 4 Weeks Sprint',
            estMonthlyInfra: '$10 - $20 / month (Zero cloud leak)',
          };
    }
    if (problemCode === 'LANGGRAPH_AGENT') {
      return isAr
        ? {
            title: 'منظومة وكلاء متعددة الحالات عبر LangGraph',
            summary:
              'المعمارية الموصى بها: آلة حالات دورية بـ LangGraph مزودة بقواطع إيقاف AbortController، استيعاب بصري متعدد الوسائط، واستدعاء أدوات موثق مع خطط تراجع آمنة.',
            estTimeline: 'سبرنت 4 - 5 أسابيع',
            estMonthlyInfra: 'أقل من $30 شهرياً عبر Gemini Flash',
          }
        : {
            title: 'LangGraph Stateful Multi-Agent System',
            summary:
              'Recommended architecture: Cyclical LangGraph state machine with explicit AbortController timeouts, multimodal vision ingestion, and verified tool-calling integrations with fallback recovery.',
            estTimeline: '4 - 5 Weeks Sprint',
            estMonthlyInfra: '< $30 / month with Gemini Flash',
          };
    }
    if (problemCode === 'ONNX_BENCHMARK') {
      return isAr
        ? {
            title: 'خدمة استدلال مكممة فائقة السرعة عبر DeBERTa-v3 وONNX',
            summary:
              'المعمارية الموصى بها: مقارنة معيارية منهجية لتدريب وتكميم مصنف متخصص يحقق زمن استجابة أقل من 5ms وبتكلفة $0 لكل توكن.',
            estTimeline: 'سبرنت 2 - 3 أسابيع',
            estMonthlyInfra: '$6 شهرياً (خادم VPS قياسي)',
          }
        : {
            title: 'DeBERTa-v3 Fine-Tuned ONNX Microservice',
            summary:
              'Recommended architecture: Systematic multi-model benchmark to train and INT8-quantize a dedicated classifier achieving <5ms latency and $0 per-token cloud costs.',
            estTimeline: '2 - 3 Weeks Sprint',
            estMonthlyInfra: '$6 / month (Single standard VPS)',
          };
    }
    return isAr
      ? {
          title: 'منصة معرفة RAG إنتاجية بـ FastAPI وDocker',
          summary:
            'المعمارية الموصى بها: بحث هجين بـ ChromaDB مع خوارزمية RRF، خط أنابيب RAG محصن، ونقاط اتصال FastAPI داخل Docker بتغطية اختبارات 100%.',
          estTimeline: 'سبرنت 3 - 4 أسابيع',
          estMonthlyInfra: '$15 - $25 شهرياً',
        }
      : {
          title: 'Production FastAPI RAG Knowledge Platform',
          summary:
            'Recommended architecture: ChromaDB hybrid search, Reciprocal Rank Fusion, guardrailed RAG pipeline, and Dockerized FastAPI endpoints with 100% test coverage.',
          estTimeline: '3 - 4 Weeks Sprint',
          estMonthlyInfra: '$15 - $25 / month',
        };
  };

  const handleApplyToContact = () => {
    const rec = getAuditRecommendation();
    const summaryText = isAr
      ? `[ملخص الفحص المعماري للذكاء الاصطناعي]\n• صيغة البيانات: ${answers['dataType']?.label}\n• التحدي الرئيسي: ${answers['targetProblem']?.label}\n• الخصوصية: ${answers['privacy']?.label}\n• حجم التشغيل: ${answers['scale']?.label}\n• المعمارية المقترحة: ${rec.title}\n\nمرحباً مصطفى، أجريت للتو فحص الجاهزية المعمارية على موقعك وأود مناقشة بناء هذا النظام.`
      : `[AI Readiness Audit Summary]\n• Data Format: ${answers['dataType']?.label}\n• Core Problem: ${answers['targetProblem']?.label}\n• Privacy: ${answers['privacy']?.label}\n• Scale: ${answers['scale']?.label}\n• Recommended Architecture: ${rec.title}\n\nHi Mustafa, I just completed the AI Readiness Audit on your portfolio. Let's discuss building this system.`;

    if (onApplyAuditToContact) {
      onApplyAuditToContact(summaryText);
    }
    onClose();

    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  const currentQ = questions[currentStep];
  const rec = getAuditRecommendation();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-audit-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] max-h-[88dvh] overflow-y-auto flex flex-col my-4 text-start overscroll-contain"
      >
        <div className="px-5 sm:px-6 py-4 bg-zinc-900/95 border-b border-zinc-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <h2 id="ai-audit-modal-title" className="text-xs sm:text-sm font-mono text-zinc-200 font-semibold">
              {isAr ? 'الفحص التفاعلي لجاهزية ومعمارية الذكاء الاصطناعي' : 'Interactive AI Readiness & Architecture Audit'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق نافذة الفحص' : 'Close AI Readiness Audit'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {!isCompleted ? (
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-5 pb-2.5 border-b border-zinc-800">
                <span>
                  {isAr
                    ? `السؤال ${currentStep + 1} من ${questions.length}`
                    : `QUESTION ${currentStep + 1} OF ${questions.length}`}
                </span>
                <span className="text-cyan-400 font-bold">
                  {Math.round(((currentStep + 1) / questions.length) * 100)}%
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-zinc-100 mb-2">{currentQ.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 mb-6 font-sans leading-relaxed">{currentQ.subtitle}</p>

              <div className="space-y-3">
                {currentQ.options.map((opt, oIdx) => (
                  <button
                    type="button"
                    key={oIdx}
                    onClick={() => handleSelectOption(currentQ.id, opt.label, opt.code)}
                    className="w-full p-4 rounded-xl bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 hover:border-cyan-500/40 text-start transition-all flex items-start justify-between gap-3 group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                        {opt.label}
                      </div>
                      <div className="text-xs text-zinc-400 mt-1 font-sans">{opt.detail}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 transition-all shrink-0 mt-1 rtl:rotate-180" />
                  </button>
                ))}
              </div>

              {currentStep > 0 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="min-h-[40px] mt-5 inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                  <span>{isAr ? 'السؤال السابق' : 'Previous Question'}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-xs font-mono text-emerald-400 mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'اكتمل التحليل المعماري' : 'Audit Analysis Complete'}</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-100">
                  {isAr ? 'المعمارية الهندسية الموصى بها لمشروعك' : 'Recommended System Architecture'}
                </h3>
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-zinc-900/65 border border-cyan-500/35 shadow-lg shadow-cyan-950/20">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs sm:text-sm font-bold mb-2">
                  <Database className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{rec.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans mb-4">{rec.summary}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-zinc-800 text-xs font-mono">
                  <div>
                    <span className="text-zinc-400 block mb-0.5">
                      {isAr ? 'مدة التسليم التقديرية:' : 'Est. Delivery:'}
                    </span>
                    <span className="text-zinc-100 font-semibold">{rec.estTimeline}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block mb-0.5">
                      {isAr ? 'تكلفة التشغيل الشهرية:' : 'Est. Monthly Infra:'}
                    </span>
                    <span className="text-emerald-400 font-semibold">{rec.estMonthlyInfra}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={handleApplyToContact}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إرسال نتيجة الفحص لمصطفى للمراجعة' : 'Send This Audit To Mustafa For Review'}</span>
                </button>
                <button
                  type="button"
                  onClick={resetAudit}
                  className="min-h-[44px] w-full sm:w-auto px-4 py-3 rounded-xl font-mono text-xs text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 shrink-0"
                >
                  {isAr ? 'إعادة الفحص' : 'Retake Audit'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
