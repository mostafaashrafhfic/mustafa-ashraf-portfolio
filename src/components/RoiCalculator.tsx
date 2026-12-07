import React, { useState } from 'react';
import { Calculator, ArrowRight, TrendingUp, DollarSign, Clock, Users, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RoiCalculatorProps {
  onSelectRoiBrief?: (summary: string) => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onSelectRoiBrief }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [teamSize, setTeamSize] = useState<number>(5);
  const [hoursPerDay, setHoursPerDay] = useState<number>(3);
  const [hourlyRate, setHourlyRate] = useState<number>(65);

  // 22 working days / month, 70% conservative AI automation recovery
  const workingDays = 22;
  const efficiency = 0.7;

  const totalMonthlyHoursSpent = teamSize * hoursPerDay * workingDays;
  const monthlyHoursSaved = Math.round(totalMonthlyHoursSpent * efficiency);
  const monthlyCostSavings = Math.round(monthlyHoursSaved * hourlyRate);
  const annualCostSavings = monthlyCostSavings * 12;

  const handleApplyRoi = () => {
    const summary = isAr
      ? `[تقدير العائد التشغيلي ROI]\n• حجم الفريق: ${teamSize} أفراد\n• ساعات البحث اليدوي يومياً: ${hoursPerDay} ساعات\n• الوفر الشهري المتوقع: ${monthlyHoursSaved} ساعة (~$${monthlyCostSavings.toLocaleString()}/شهرياً)\n• الوفر السنوي التقديري: $${annualCostSavings.toLocaleString()}\n\nأرغب في مناقشة بناء نظام ذكاء اصطناعي لأتمتة هذا المسار.`
      : `[Projected AI ROI Estimate]\n• Team Size: ${teamSize} specialists\n• Manual Research / Triage: ${hoursPerDay} hrs/day\n• Est. Monthly Recovery: ${monthlyHoursSaved} hrs (~$${monthlyCostSavings.toLocaleString()}/mo)\n• Est. Annual Value Recovered: $${annualCostSavings.toLocaleString()}\n\nI'd like to discuss building an AI pipeline for this workflow.`;

    if (onSelectRoiBrief) {
      onSelectRoiBrief(summary);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="tabular-nums my-10 sm:my-14 p-5 sm:p-8 rounded-2xl bg-zinc-900/55 border border-zinc-800/90 relative overflow-hidden text-start shadow-lg">
      <div className="hidden md:block absolute top-0 end-0 w-80 h-80 bg-cyan-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
        {/* Input Controls */}
        <div className="flex-1 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-cyan-400 block">
                {isAr ? '// حاسبة العائد التشغيلي التفاعلية' : '// INTERACTIVE ROI ESTIMATOR'}
              </span>
              <h3 className="text-lg sm:text-2xl font-bold text-zinc-100">
                {isAr ? 'احسب التوفير المتوقع لفريقك بالذكاء الاصطناعي' : "Estimate Your Team's AI Time & Cost Recovery"}
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
            {isAr
              ? 'حرّك المؤشرات أدناه وفق حجم فريقك الحالي لمعرفة الساعات والتكاليف التشغيلية التي يوفرها نظام RAG أو وكيل مؤتمت (بتقدير متحفظ 70%).'
              : 'Adjust the sliders to your operational reality to estimate conservative (70%) monthly hours and budget recovered by a production RAG or agent workflow.'}
          </p>

          {/* Slider 1 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <label htmlFor="roi-team-size" className="text-zinc-300 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{isAr ? 'حجم الفريق (أطباء / محللون / مهندسون):' : 'Team Size (Specialists / Analysts / Engineers):'}</span>
              </label>
              <span className="text-cyan-300 font-bold text-xs sm:text-sm bg-zinc-800/90 px-2.5 py-0.5 rounded border border-zinc-700 shrink-0">
                {isAr ? `${teamSize} أفراد` : `${teamSize} people`}
              </span>
            </div>
            <input
              id="roi-team-size"
              type="range"
              min="1"
              max="50"
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Slider 2 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <label htmlFor="roi-hours" className="text-zinc-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{isAr ? 'ساعات البحث والفرز اليدوي يومياً للفرد:' : 'Daily Hours on Manual Search / Synthesis:'}</span>
              </label>
              <span className="text-cyan-300 font-bold text-xs sm:text-sm bg-zinc-800/90 px-2.5 py-0.5 rounded border border-zinc-700 shrink-0">
                {isAr ? `${hoursPerDay} س / يوم` : `${hoursPerDay} hrs / day`}
              </span>
            </div>
            <input
              id="roi-hours"
              type="range"
              min="1"
              max="8"
              step="0.5"
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Slider 3 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <label htmlFor="roi-rate" className="text-zinc-300 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{isAr ? 'متوسط تكلفة الساعة للفرد (بالدولار):' : 'Average Loaded Hourly Cost (USD):'}</span>
              </label>
              <span dir="ltr" className="text-cyan-300 font-bold text-xs sm:text-sm bg-zinc-800/90 px-2.5 py-0.5 rounded border border-zinc-700 shrink-0">
                ${hourlyRate} / hr
              </span>
            </div>
            <input
              id="roi-rate"
              type="range"
              min="15"
              max="200"
              step="5"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Results Card */}
        <div className="w-full lg:w-80 p-6 rounded-2xl bg-zinc-950/95 border border-cyan-500/35 shadow-xl shadow-cyan-950/20 flex flex-col justify-between shrink-0">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-3 pb-3 border-b border-zinc-800">
              <span>{isAr ? 'العائد السنوي التقديري' : 'PROJECTED ANNUAL VALUE'}</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>

            <div dir="ltr" className="text-3xl sm:text-4xl font-bold font-mono text-emerald-400 tracking-tight mb-1 text-start">
              ${annualCostSavings.toLocaleString()}
            </div>
            <span className="text-xs text-zinc-400 font-sans block mb-5">
              {isAr ? 'قيمة الساعات والميزانية المستردة سنوياً' : 'Estimated annual operational value recovered'}
            </span>

            <div className="space-y-2.5 pt-4 border-t border-zinc-800 text-xs font-mono">
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-400">{isAr ? 'الساعات الموفرة شهرياً:' : 'Monthly Hours Saved:'}</span>
                <span className="text-cyan-300 font-bold">
                  {isAr ? `${monthlyHoursSaved.toLocaleString()} ساعة` : `${monthlyHoursSaved.toLocaleString()} hrs`}
                </span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-400">{isAr ? 'الوفر الشهري:' : 'Monthly Cost Saved:'}</span>
                <span dir="ltr" className="text-emerald-400 font-bold">
                  ${monthlyCostSavings.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-400">{isAr ? 'فترة استرداد التكلفة:' : 'Typical Payback:'}</span>
                <span className="text-zinc-200 font-bold">{isAr ? 'أقل من 30 يوماً' : '< 30 Days'}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApplyRoi}
            className="min-h-[44px] mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-zinc-950 shrink-0" />
            <span>{isAr ? 'اطلب بناء هذا النظام' : 'Discuss This ROI Scope'}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
