import React, { useState } from 'react';
import { Calculator, ArrowRight, TrendingUp, DollarSign, Clock, Users, Sparkles } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [teamSize, setTeamSize] = useState<number>(5);
  const [hoursPerDay, setHoursPerDay] = useState<number>(3);
  const [hourlyRate, setHourlyRate] = useState<number>(85);

  // 22 working days / month, 75% conservative AI automation efficiency
  const workingDays = 22;
  const efficiency = 0.75;

  const totalMonthlyHoursSpent = teamSize * hoursPerDay * workingDays;
  const monthlyHoursSaved = Math.round(totalMonthlyHoursSpent * efficiency);
  const monthlyCostSavings = Math.round(monthlyHoursSaved * hourlyRate);
  const annualCostSavings = monthlyCostSavings * 12;

  return (
    <div className="my-10 sm:my-16 p-5 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
        {/* Left: Input Controls */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block">
                // Interactive ROI Engine
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-100">
                Estimate Your Team's AI ROI & Cost Savings
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
            Adjust the sliders below based on your current operational reality. See the conservative projected hours and capital an engineered RAG or Agent pipeline can recover.
          </p>

          {/* Slider 1: Team Size */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                Team Size (Clinicians / Analysts / Engineers):
              </span>
              <span className="text-cyan-300 font-bold text-sm bg-zinc-800/80 px-2.5 py-0.5 rounded border border-zinc-700">
                {teamSize} people
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Slider 2: Hours on Manual Research */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Hours Spent Daily on Manual Search / Synthesis:
              </span>
              <span className="text-cyan-300 font-bold text-sm bg-zinc-800/80 px-2.5 py-0.5 rounded border border-zinc-700">
                {hoursPerDay} hrs / day
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="8"
              step="0.5"
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Slider 3: Average Hourly Cost */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
                Average Fully-Loaded Hourly Rate:
              </span>
              <span className="text-cyan-300 font-bold text-sm bg-zinc-800/80 px-2.5 py-0.5 rounded border border-zinc-700">
                ${hourlyRate} / hr
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="250"
              step="5"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Right: Real-Time Results Card */}
        <div className="w-full lg:w-80 p-6 rounded-xl bg-zinc-950/90 border border-cyan-500/30 shadow-xl shadow-cyan-950/20 flex flex-col justify-between shrink-0">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4 pb-3 border-b border-zinc-800">
              <span>PROJECTED ANNUAL ROI</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>

            <div className="text-3xl sm:text-4xl font-bold font-mono text-emerald-400 tracking-tight mb-1">
              ${annualCostSavings.toLocaleString()}
            </div>
            <span className="text-xs text-zinc-400 font-sans block mb-6">
              Net annual operational value recovered
            </span>

            <div className="space-y-3 pt-4 border-t border-zinc-800 text-xs font-mono">
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-400">Monthly Hours Saved:</span>
                <span className="text-cyan-300 font-bold">{monthlyHoursSaved.toLocaleString()} hrs</span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-400">Monthly Cost Saved:</span>
                <span className="text-emerald-400 font-bold">${monthlyCostSavings.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-zinc-400">Time-to-Payback:</span>
                <span className="text-zinc-200 font-bold">&lt; 30 Days</span>
              </div>
            </div>
          </div>

          <a
            href="#contact"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-zinc-950" />
            <span>Build This System</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
