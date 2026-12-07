import React, { useState } from 'react';
import { Compass, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RadarItem {
  name: string;
  ring: 'ADOPT' | 'TRIAL' | 'ASSESS' | 'HOLD';
  categoryEn: string;
  categoryAr: string;
  rationaleEn: string;
  rationaleAr: string;
}

export const TechRadar: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [selectedRing, setSelectedRing] = useState<'ALL' | 'ADOPT' | 'TRIAL' | 'ASSESS' | 'HOLD'>('ALL');
  const [showAllMobile, setShowAllMobile] = useState(false);

  const radarItems: RadarItem[] = [
    {
      name: 'FastAPI',
      ring: 'ADOPT',
      categoryEn: 'Infra & Serving',
      categoryAr: 'البنية وواجهات الـ API',
      rationaleEn: 'High-throughput ASGI async execution, strict Pydantic v2 typing, and automatic OpenAPI docs.',
      rationaleAr: 'أداء لاتزامني فائق عبر ASGI مع تحقق صارم عبر Pydantic v2 وتوثيق OpenAPI تلقائي.',
    },
    {
      name: 'LangGraph',
      ring: 'ADOPT',
      categoryEn: 'LLM & Agents',
      categoryAr: 'الوكلاء ونماذج اللغة',
      rationaleEn: 'Cyclical state machines with deterministic checkpointing and explicit AbortController handling.',
      rationaleAr: 'آلات حالات دورية بنقاط حفظ قطعية وتحكم مباشر بإشارات الإيقاف الفوري ومنع التكرار اللانهائي.',
    },
    {
      name: 'ChromaDB',
      ring: 'ADOPT',
      categoryEn: 'Data & Retrieval',
      categoryAr: 'البيانات والاسترجاع',
      rationaleEn: 'Zero cloud egress cost, in-container privacy compliance, and fast metadata-filtered retrieval.',
      rationaleAr: 'تكلفة سحابية صفرية، خصوصية كاملة داخل الحاوية، وفلترة سريعة بالبيانات الوصفية.',
    },
    {
      name: 'PyTorch & HuggingFace',
      ring: 'ADOPT',
      categoryEn: 'Infra & Serving',
      categoryAr: 'التعلم العميق والنماذج',
      rationaleEn: 'Battle-tested foundation for transformer fine-tuning, calibration, and domain adaptation.',
      rationaleAr: 'الأساس القياسي لتدريب وضبط المحولات ومعايرة الاحتمالات للتخصصات الدقيقة.',
    },
    {
      name: 'Docker & Compose',
      ring: 'ADOPT',
      categoryEn: 'Infra & Serving',
      categoryAr: 'الحاويات والتشغيل',
      rationaleEn: 'Reproducible isolated microservice packaging with healthchecks and secret isolation.',
      rationaleAr: 'تغليف معزول وقابل لإعادة التشغيل للخدمات المصغرة مع فحوصات الجاهزية وعزل الأسرار.',
    },
    {
      name: 'DeBERTa-v3 / ONNX',
      ring: 'ADOPT',
      categoryEn: 'Infra & Serving',
      categoryAr: 'تسريع الاستدلال',
      rationaleEn: 'Sub-5ms local CPU inference via INT8 quantization with near-frontier classification accuracy.',
      rationaleAr: 'استدلال محلي على المعالج في أقل من 5ms عبر تكميم INT8 بدقة تنافس النماذج الضخمة.',
    },
    {
      name: 'Gemini Flash Vision',
      ring: 'TRIAL',
      categoryEn: 'LLM & Agents',
      categoryAr: 'الرؤية متعددة الوسائط',
      rationaleEn: 'Fast multimodal optical extraction with wide context window and low per-session cost.',
      rationaleAr: 'استخراج بصري فائق السرعة من الصور والمستندات بنافذة سياق واسعة وتكلفة اقتصادية.',
    },
    {
      name: 'Reciprocal Rank Fusion (RRF)',
      ring: 'TRIAL',
      categoryEn: 'Data & Retrieval',
      categoryAr: 'البيانات والاسترجاع',
      rationaleEn: 'Hybrid BM25 + dense vector re-ranking delivering 15–20% higher technical recall.',
      rationaleAr: 'دمج البحث النصي BM25 مع المتجهات الكثيفة لرفع دقة الاسترجاع التخصصي بنسبة 15–20%.',
    },
    {
      name: 'Tavily Search API',
      ring: 'TRIAL',
      categoryEn: 'LLM & Agents',
      categoryAr: 'الوكلاء ونماذج اللغة',
      rationaleEn: 'Search grounding tailored specifically for LLM agent verification and live web facts.',
      rationaleAr: 'محرك بحث مصمم خصيصاً لتزويد الوكلاء بمعلومات ويب محدثة وموثقة.',
    },
    {
      name: 'Model Context Protocol (MCP)',
      ring: 'ASSESS',
      categoryEn: 'LLM & Agents',
      categoryAr: 'بروتوكولات الوكلاء',
      rationaleEn: 'Standardized protocol connecting AI agents cleanly to external tools and enterprise data.',
      rationaleAr: 'بروتوكول موحد لربط نماذج الذكاء الاصطناعي بالأدوات وقواعد البيانات المؤسسية بأمان.',
    },
    {
      name: 'PydanticAI',
      ring: 'ASSESS',
      categoryEn: 'LLM & Agents',
      categoryAr: 'الوكلاء ونماذج اللغة',
      rationaleEn: 'Type-safe agentic ergonomics bringing strict software engineering contracts to GenAI.',
      rationaleAr: 'إطار وكلاء آمن الأنواع يطبق صرامة هندسة البرمجيات على تطبيقات التوليد.',
    },
    {
      name: 'DSPy',
      ring: 'ASSESS',
      categoryEn: 'LLM & Agents',
      categoryAr: 'تحسين الموجهات',
      rationaleEn: 'Algorithmic prompt and pipeline compilation replacing manual prompt guesswork.',
      rationaleAr: 'تحسين خوارزمي آلي للموجهات بدلاً من التجربة اليدوية العشوائية.',
    },
    {
      name: 'Unbounded Agent Loops',
      ring: 'HOLD',
      categoryEn: 'LLM & Agents',
      categoryAr: 'أنماط مستبعدة',
      rationaleEn: 'Open-ended loops without strict recursion caps cause unpredictable latency and cost spikes.',
      rationaleAr: 'الحلقات المفتوحة دون سقف تكرار صارم تسبب تضخماً كارثياً في التكلفة وزمن الاستجابة.',
    },
    {
      name: 'Naive RAG Without Reranking',
      ring: 'HOLD',
      categoryEn: 'Data & Retrieval',
      categoryAr: 'أنماط مستبعدة',
      rationaleEn: 'Raw top-k cosine lookup alone suffers from high hallucination rates on clinical/legal queries.',
      rationaleAr: 'الاعتماد على تشابه المتجهات الخام فقط يؤدي لمعدلات هلوسة مرتفعة في المجالات الدقيقة.',
    },
    {
      name: 'Unvalidated LLM String Parsing',
      ring: 'HOLD',
      categoryEn: 'LLM & Agents',
      categoryAr: 'أنماط مستبعدة',
      rationaleEn: 'Free-text outputs break downstream APIs; strict Pydantic schema validation is mandatory.',
      rationaleAr: 'النصوص الحرة غير المهيكلة تكسر الأنظمة الخلفية؛ التحقق بمخططات Pydantic إلزامي دائماً.',
    },
  ];

  const ringMetadata: Record<
    'ADOPT' | 'TRIAL' | 'ASSESS' | 'HOLD',
    { labelEn: string; labelAr: string; color: string; badge: string }
  > = {
    ADOPT: {
      labelEn: 'ADOPT',
      labelAr: 'معتمد للإنتاج',
      color: 'border-emerald-500/35 bg-emerald-950/15',
      badge: 'bg-emerald-950/80 text-emerald-400 border-emerald-700/80',
    },
    TRIAL: {
      labelEn: 'TRIAL',
      labelAr: 'مُجرّب بمشاريع',
      color: 'border-cyan-500/35 bg-cyan-950/15',
      badge: 'bg-cyan-950/80 text-cyan-400 border-cyan-700/80',
    },
    ASSESS: {
      labelEn: 'ASSESS',
      labelAr: 'قيد التقييم',
      color: 'border-amber-500/35 bg-amber-950/15',
      badge: 'bg-amber-950/80 text-amber-400 border-amber-700/80',
    },
    HOLD: {
      labelEn: 'HOLD',
      labelAr: 'تجنّب في الإنتاج',
      color: 'border-red-500/35 bg-red-950/15',
      badge: 'bg-red-950/80 text-red-400 border-red-700/80',
    },
  };

  const ringPills: { key: 'ALL' | 'ADOPT' | 'TRIAL' | 'ASSESS' | 'HOLD'; label: string }[] = [
    { key: 'ALL', label: isAr ? 'الكل (15)' : 'ALL (15)' },
    { key: 'ADOPT', label: isAr ? 'معتمد' : 'ADOPT' },
    { key: 'TRIAL', label: isAr ? 'مُجرّب' : 'TRIAL' },
    { key: 'ASSESS', label: isAr ? 'تقييم' : 'ASSESS' },
    { key: 'HOLD', label: isAr ? 'تجنّب' : 'HOLD' },
  ];

  const filteredItems = radarItems.filter((item) => selectedRing === 'ALL' || item.ring === selectedRing);

  return (
    <div id="radar" className="mt-10 sm:mt-14 p-5 sm:p-8 rounded-2xl bg-zinc-900/45 border border-zinc-800 relative text-start">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
        <div>
          <span className="text-xs font-mono text-cyan-400 block mb-1">
            {isAr ? '// معايير انتقاء التقنيات للإنتاج' : '// TECHNOLOGY CURATION & STANDARDS'}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2">
            <span>{isAr ? 'رادار التقنيات الهندسية للإنتاج' : 'Production Technology Radar'}</span>
            <Compass className="w-5 h-5 text-cyan-400 shrink-0" />
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl font-sans leading-relaxed">
            {isAr
              ? 'كيف أقيّم وأختار الأدوات لأنظمة العملاء — للفصل بين الضجيج التسويقي والتقنيات المستقرة في بيئات التشغيل.'
              : 'How I evaluate, adopt, and filter tools for client systems — separating hype from resilient production engineering.'}
          </p>
        </div>

        {/* Ring Filter Pills (>= 40px tap targets) */}
        <div className="flex flex-wrap items-center gap-1.5 bg-zinc-950 p-1.5 rounded-xl border border-zinc-800 self-start lg:self-auto">
          {ringPills.map((pill) => (
            <button
              key={pill.key}
              type="button"
              onClick={() => setSelectedRing(pill.key)}
              aria-pressed={selectedRing === pill.key}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                selectedRing === pill.key
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Radar Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item, idx) => {
          const meta = ringMetadata[item.ring];
          const isHiddenOnMobile = !showAllMobile && idx >= 6;
          return (
            <div
              key={item.name}
              className={`p-4 rounded-xl border ${meta.color} flex-col justify-between transition-all ${
                isHiddenOnMobile ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${meta.badge}`}>
                    {isAr ? meta.labelAr : meta.labelEn}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">
                    {isAr ? item.categoryAr : item.categoryEn}
                  </span>
                </div>

                <h4 dir="ltr" className="text-sm font-bold text-zinc-100 mb-1.5 font-mono text-start">
                  {item.name}
                </h4>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {isAr ? item.rationaleAr : item.rationaleEn}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {filteredItems.length > 6 && (
        <div className="md:hidden mt-5 text-center">
          <button
            type="button"
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
          >
            <span>
              {showAllMobile
                ? isAr
                  ? 'عرض تقنيات أقل'
                  : 'Show Fewer Technologies'
                : isAr
                ? `عرض كافة التقنيات (${filteredItems.length})`
                : `View All ${filteredItems.length} Technologies`}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAllMobile ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
};
