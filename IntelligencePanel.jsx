import React from 'react';
import { motion } from 'framer-motion';
import { useApp, TODAY_KEY } from '../context/AppContext';
import { CANTEEN_DATA, DAY_LABELS } from '../data/mockData';
import {
  Leaf,
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  Flame,
  ChefHat,
  Sparkles,
  TrendingUp
} from 'lucide-react';

/**
 * CircularGauge: Glowing emerald/lime SVG radial gauge
 */
function CircularGauge({ value = 88, label, sublabel, size = 120 }) {
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 drop-shadow-[0_0_16px_rgba(163,230,53,0.28)]">
        <defs>
          <linearGradient id="ciq-gauge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="55%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(30, 54, 36, 0.7)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ciq-gauge-grad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold text-white tracking-tight">{clamped}%</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-lime-300">{label}</span>
        {sublabel && <span className="text-[9px] text-emerald-300/70">{sublabel}</span>}
      </div>
    </div>
  );
}

/**
 * Right-Side Intelligence Panel ("CanteenIQ Intelligence")
 */
export default function IntelligencePanel({ onOpenSustainability }) {
  const {
    selectedDay,
    rsvps,
    lockedIn,
    confirmedThaliBreakdown,
    countdownInfo,
    personalStats,
    bufferMarginPercent
  } = useApp();

  const mealKeys = ['breakfast', 'lunch', 'snacks', 'dinner'];
  const confirmedMeals = mealKeys.filter(m => rsvps[m]).length;
  const skippedMeals = 4 - confirmedMeals;
  const lockedCount = mealKeys.filter(m => lockedIn[m]).length;

  // Expected campus attendance for today's primary meal (Lunch)
  const lunchTotal = confirmedThaliBreakdown.lunch?.total || 745;
  const lunchCapacityPct = Math.round((lunchTotal / CANTEEN_DATA.defaultStudentCount) * 100);

  // Sustainability score computed dynamically from RSVP responsiveness + personal stats
  const sustainabilityScore = Math.min(
    99,
    Math.round(76 + confirmedMeals * 3 + lockedCount * 3 + Math.min(8, personalStats.streakDays))
  );

  // Estimated daily waste avoided across all 4 meals (in kg)
  const dayTotalThalis = mealKeys.reduce((acc, k) => acc + (confirmedThaliBreakdown[k]?.total || 0), 0);
  const baselineDayThalis = 4 * CANTEEN_DATA.defaultStudentCount;
  const wasteAvoidedKg = Math.max(0, Math.round((baselineDayThalis - dayTotalThalis) * 0.42));
  const monthlyProgressPct = Math.min(100, Math.round((personalStats.wastePreventedKg / 5.0) * 100));

  const kitchenPrepStatus =
    selectedDay !== TODAY_KEY
      ? 'Advance Booking Open'
      : countdownInfo.isOpen
        ? `Live • ${countdownInfo.mealType.toUpperCase()} Open`
        : 'All Daily Batches Locked';

  return (
    <aside className="space-y-4">
      {/* Primary Intelligence Report Card */}
      <div className="glass-panel rounded-3xl p-5 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-lime-400/10 blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-lime-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" /> CanteenIQ Intelligence
            </span>
            <h3 className="text-base font-bold text-white mt-0.5">
              {DAY_LABELS[selectedDay]} Live Report
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
            Live Sync
          </span>
        </div>

        {/* Circular Sustainability Score Gauge */}
        <div className="flex items-center justify-between gap-4 bg-forest-950/60 p-4 rounded-2xl border border-emerald-500/15 mb-4">
          <CircularGauge
            value={sustainabilityScore}
            label="Eco Score"
            sublabel="Daily Index"
            size={104}
          />
          <div className="flex-1 space-y-2">
            <div>
              <div className="text-[11px] text-emerald-200/70">Kitchen Prep Status</div>
              <div className="text-xs font-bold text-lime-300 flex items-center gap-1.5 mt-0.5">
                <ChefHat className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{kitchenPrepStatus}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-emerald-500/15 flex items-center justify-between text-xs">
              <span className="text-emerald-200/70">Your Streak</span>
              <span className="font-bold text-amber-300 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" /> {personalStats.streakDays} Days
              </span>
            </div>
          </div>
        </div>

        {/* Metrics & Horizontal Progress Bars */}
        <div className="space-y-3.5">
          {/* Today's Confirmed Meals */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-emerald-100/80 flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
                Confirmed Meals (YES)
              </span>
              <span className="font-mono font-bold text-white">{confirmedMeals} / 4</span>
            </div>
            <div className="h-2 w-full rounded-full bg-forest-950/80 overflow-hidden border border-emerald-500/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(confirmedMeals / 4) * 100}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400"
              />
            </div>
          </div>

          {/* Meals Skipped */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-emerald-100/80 flex items-center gap-1.5 font-medium">
                <XCircle className="w-3.5 h-3.5 text-rose-400" />
                Meals Skipped (NO)
              </span>
              <span className="font-mono font-bold text-rose-300">{skippedMeals} / 4</span>
            </div>
            <div className="h-2 w-full rounded-full bg-forest-950/80 overflow-hidden border border-emerald-500/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(skippedMeals / 4) * 100}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500"
              />
            </div>
          </div>

          {/* Expected Campus Attendance */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-emerald-100/80 flex items-center gap-1.5 font-medium">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                Expected Lunch Attendance
              </span>
              <span className="font-mono font-bold text-emerald-300">
                {lunchTotal} Thalis ({lunchCapacityPct}%)
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-forest-950/80 overflow-hidden border border-emerald-500/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, lunchCapacityPct)}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400"
              />
            </div>
          </div>

          {/* Cutoff Timer Mini */}
          <div className="p-3 rounded-2xl bg-forest-950/70 border border-emerald-500/15 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-lime-400" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-emerald-200/60 font-semibold">
                  {countdownInfo.title}
                </div>
                <div className="text-xs font-bold text-white">{countdownInfo.cutoffTime}</div>
              </div>
            </div>
            <div className="font-mono text-xs font-bold text-lime-300 bg-lime-400/10 px-2.5 py-1 rounded-lg border border-lime-400/20">
              {countdownInfo.remainingText}
            </div>
          </div>
        </div>
      </div>

      {/* Food Waste Intelligence Tracker Card */}
      <div className="glass-card rounded-3xl p-5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400 flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5" /> Food Waste Intelligence
          </span>
          <Sparkles className="w-4 h-4 text-lime-300" />
        </div>

        <div className="flex items-center gap-4 mb-4">
          <CircularGauge
            value={monthlyProgressPct}
            label="Month Goal"
            sublabel="5.0 kg cap"
            size={88}
          />
          <div className="space-y-1">
            <div className="text-xs text-emerald-200/70">Campus Waste Avoided Today</div>
            <div className="text-2xl font-extrabold text-lime-300 tracking-tight">
              ~{wasteAvoidedKg} kg
            </div>
            <div className="text-[11px] text-emerald-300/80">
              Personal saved: <b>{personalStats.wastePreventedKg} kg</b> ({personalStats.mealsPrevented} meals)
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs mb-3">
          <div className="p-2.5 rounded-xl bg-forest-950/70 border border-emerald-500/15">
            <div className="text-[10px] text-emerald-200/60">CO₂e Prevented</div>
            <div className="text-sm font-bold text-white mt-0.5">{personalStats.co2SavedKg} kg</div>
          </div>
          <div className="p-2.5 rounded-xl bg-forest-950/70 border border-emerald-500/15">
            <div className="text-[10px] text-emerald-200/60">Buffer Reserve</div>
            <div className="text-sm font-bold text-lime-300 mt-0.5">{bufferMarginPercent}% Safe</div>
          </div>
        </div>

        {onOpenSustainability && (
          <button
            type="button"
            onClick={onOpenSustainability}
            className="w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/25 text-xs font-bold text-lime-300 transition-all cursor-pointer"
          >
            View Full Sustainability Report →
          </button>
        )}
      </div>
    </aside>
  );
}
