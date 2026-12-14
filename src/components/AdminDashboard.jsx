import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CANTEEN_DATA, DAYS_OF_WEEK, DAY_LABELS } from '../data/mockData';
import { calculateCanteenMetrics } from '../utils/lpSolver';
import MathFormula from './MathFormula';
import MathExplanationModal from './MathExplanationModal';
import FloatingVeggies from './FloatingVeggies';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  Cell,
  Legend
} from 'recharts';
import {
  Users,
  ShieldAlert,
  ChefHat,
  Trash2,
  IndianRupee,
  Calculator,
  FileSpreadsheet,
  CheckCircle2,
  Sparkles,
  Truck,
  Download,
  QrCode,
  SearchCheck,
  XCircle,
  Globe,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const {
    selectedDay,
    setSelectedDay,
    currentDayMenuList,
    confirmedStudents,
    confirmedThaliBreakdown,
    comboBreakdown,
    allPassesList,
    verifyPassToken,
    bufferMarginPercent,
    setBufferMarginPercent,
    selectedAdminMeal,
    setSelectedAdminMeal
  } = useApp();

  const [isMathModalOpen, setIsMathModalOpen] = useState(false);
  const [tokenInput, setTokenInput] = useState('');
  const [verifiedResult, setVerifiedResult] = useState(null);

  const currentMenu = useMemo(() => {
    return currentDayMenuList.find(m => m.mealType === selectedAdminMeal) || currentDayMenuList[1];
  }, [currentDayMenuList, selectedAdminMeal]);

  const activeThaliSplit = confirmedThaliBreakdown[selectedAdminMeal] || { studentCount: 685, facultyCount: 60, total: 745 };
  const nRsvp = confirmedStudents[selectedAdminMeal] || activeThaliSplit.total;
  const nBuffer = Math.round(nRsvp * (bufferMarginPercent / 100));
  const nTotal = nRsvp + nBuffer;

  const metrics = useMemo(() => {
    return calculateCanteenMetrics(currentMenu, nTotal, CANTEEN_DATA.defaultStudentCount, bufferMarginPercent);
  }, [currentMenu, nTotal, bufferMarginPercent]);

  // Expected vs Confirmed Meals across all 4 slots
  const expectedVsConfirmedData = useMemo(() => {
    return ['breakfast', 'lunch', 'snacks', 'dinner'].map((m) => {
      const confirmed = confirmedThaliBreakdown[m]?.total || 0;
      return {
        meal: m.charAt(0).toUpperCase() + m.slice(1),
        Expected: CANTEEN_DATA.defaultStudentCount,
        Confirmed: confirmed,
        TargetPrep: confirmed + Math.round(confirmed * (bufferMarginPercent / 100))
      };
    });
  }, [confirmedThaliBreakdown, bufferMarginPercent]);

  const costComparisonData = [
    { name: 'Fixed Baseline (1,000)', cost: metrics.totalBaselineCost, color: '#fb7185' },
    { name: 'CanteenIQ LP Optimized', cost: metrics.totalOptimizedCost, color: '#a3e635' }
  ];

  // Monthly Projections (assuming 3 meals/day scale across 30 days)
  const monthlySavingsInr = Math.round(metrics.totalCostSaved * 3 * 30);
  const monthlyWasteSavedKg = Math.round(metrics.netWasteReductionKg * 3 * 30);

  // One-Click CSV Download for Kitchen Prep Sheet
  const handleDownloadCsv = () => {
    const headers = [
      'Day',
      'Meal',
      'Dish',
      'Student Thalis',
      'Faculty Thalis',
      'Buffer Thalis',
      'Total Target Thalis',
      'Ingredient',
      'Portion (g/plate)',
      'Baseline (kg)',
      'Optimized Required (kg)',
      'Unit Price (INR/kg)',
      'Baseline Cost (INR)',
      'Optimized Cost (INR)',
      'Savings (INR)'
    ];

    const rows = metrics.ingredientBreakdown.map((item) => [
      DAY_LABELS[selectedDay],
      selectedAdminMeal.toUpperCase(),
      `"${currentMenu.name}"`,
      activeThaliSplit.studentCount,
      activeThaliSplit.facultyCount,
      nBuffer,
      nTotal,
      `"${item.ingredient}"`,
      item.gramsPerPlate,
      item.baselineKg,
      item.optimizedKg,
      item.costPerKg,
      item.baselineCost,
      item.optimizedCost,
      item.savedCost
    ]);

    const summaryRow = [
      '', '', 'TOTAL', '', '', '', nTotal,
      'All Ingredients', '-',
      metrics.totalBaselineWeightKg,
      metrics.totalOptimizedWeightKg,
      '-',
      metrics.totalBaselineCost,
      metrics.totalOptimizedCost,
      metrics.totalCostSaved
    ];

    const csvContent = [headers.join(','), ...rows.map(r => r.join(',')), summaryRow.join(',')].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CanteenIQ_Kitchen_Prep_${selectedDay}_${selectedAdminMeal}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleVerifyToken = (e) => {
    e.preventDefault();
    if (!tokenInput.trim()) return;
    setVerifiedResult(verifyPassToken(tokenInput));
  };

  return (
    <div className="space-y-6">

      {/* Top Organic Command Banner */}
      <div className="glass-panel rounded-[28px] p-5 sm:p-6 relative overflow-hidden">
        <FloatingVeggies variant="subtle" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={currentMenu.imageUrl}
              alt={currentMenu.name}
              className="w-16 h-16 rounded-2xl object-cover border border-lime-400/35 shadow-glow-emerald hidden sm:block flex-shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-lime-400">
                  {CANTEEN_DATA.cafeteriaName} • Operations Intelligence
                </span>
                <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                  {DAY_LABELS[selectedDay]} • LP Engine Active
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                {currentMenu.name}
              </h2>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="bg-forest-950/90 border border-emerald-500/25 text-xs font-bold text-white px-3 py-2 rounded-xl focus:outline-none focus:border-lime-400 cursor-pointer"
            >
              {DAYS_OF_WEEK.map(d => (
                <option key={d} value={d}>{DAY_LABELS[d]}</option>
              ))}
            </select>

            <div className="flex bg-forest-950/90 p-1 rounded-xl border border-emerald-500/20">
              {['breakfast', 'lunch', 'snacks', 'dinner'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedAdminMeal(m)}
                  className={`px-2.5 py-1.5 text-xs font-bold rounded-lg capitalize transition-all ${
                    selectedAdminMeal === m
                      ? 'bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 shadow'
                      : 'text-emerald-200/70 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsMathModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-lime-400 text-forest-950 rounded-xl shadow-glow-lime hover:brightness-110 transition-all cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              <span>How the Math Works</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. Primary Thali & Waste Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {/* Card 1: Confirmed Thalis */}
        <div className="glass-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-300/75 uppercase tracking-wider">
              Confirmed Thalis (N_rsvp)
            </span>
            <div className="w-9 h-9 rounded-xl bg-lime-400/15 text-lime-300 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2.5">
            <div className="text-3xl font-extrabold text-white tracking-tight">
              {nRsvp} <span className="text-sm font-semibold text-lime-300">thalis</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[11px]">
              <span className="px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-semibold">
                🎓 {activeThaliSplit.studentCount} Students
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/25 font-semibold">
                👨‍🏫 {activeThaliSplit.facultyCount} Faculty
              </span>
            </div>
          </div>
          <div className="w-full bg-forest-950 h-2 rounded-full overflow-hidden mt-1 border border-emerald-500/15">
            <div
              className="bg-gradient-to-r from-emerald-500 to-lime-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (nRsvp / CANTEEN_DATA.defaultStudentCount) * 100)}%` }}
            />
          </div>
        </div>

        {/* Card 2: Buffer Thalis Slider */}
        <div className="glass-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-300/75 uppercase tracking-wider">
              Buffer Thalis (N_buffer)
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-300 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-extrabold text-amber-300 tracking-tight">
                +{nBuffer} <span className="text-sm font-medium text-emerald-200/70">thalis</span>
              </div>
              <span className="font-mono text-xs font-bold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-lg border border-amber-500/25">
                {bufferMarginPercent}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={bufferMarginPercent}
              onChange={(e) => setBufferMarginPercent(Number(e.target.value))}
              className="w-full accent-lime-400 cursor-pointer h-1.5 bg-forest-950 rounded-lg mt-2.5"
            />
            <div className="flex justify-between text-[10px] text-emerald-200/60 mt-1">
              <span>0% Strict</span>
              <span>5% Balanced</span>
              <span>10% Safe</span>
            </div>
          </div>
          <div className="text-[11px] text-emerald-200/65">Walk-ins & visiting faculty safety margin</div>
        </div>

        {/* Card 3: Kitchen Prep Prediction */}
        <div className="glass-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-300/75 uppercase tracking-wider">
              Total Thalis to Cook
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2.5">
            <div className="text-3xl font-extrabold text-lime-300 tracking-tight">
              {nTotal} <span className="text-sm font-semibold text-emerald-300">thalis</span>
            </div>
            <div className="text-xs text-emerald-200/75 mt-1 font-mono">
              {nRsvp} RSVP + {nBuffer} Buffer
            </div>
          </div>
          <div className="text-xs text-emerald-300 font-semibold">
            ↓ {Math.max(0, CANTEEN_DATA.defaultStudentCount - nTotal)} fewer plates vs rigid baseline
          </div>
        </div>

        {/* Card 4: Food Waste & Monthly Projection */}
        <div className="glass-panel rounded-3xl p-5 flex flex-col justify-between border-lime-400/30">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-lime-300 uppercase tracking-wider">
              Food Waste Prevented
            </span>
            <div className="w-9 h-9 rounded-xl bg-lime-400/20 text-lime-300 flex items-center justify-center">
              <Trash2 className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2.5">
            <div className="text-3xl font-extrabold text-lime-300 tracking-tight">
              {metrics.netWasteReductionKg} <span className="text-lg font-semibold">kg</span>
            </div>
            <div className="text-xs text-emerald-200/75 mt-1">
              ~{metrics.carbonSavedKg} kg CO₂e avoided this meal
            </div>
          </div>
          <div className="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-lime-400" />
            <span>~{(monthlyWasteSavedKg / 1000).toFixed(2)} Tonnes / month projected</span>
          </div>
        </div>

      </div>

      {/* 2. Live 4-Meal Thali Counter + Combo-Wise Distribution + Pass Verifier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* Live Thali Counter across Breakfast, Lunch, Snacks, Dinner (7 cols) */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-lime-400" />
                Live {DAY_LABELS[selectedDay]} Attendance (Students + Faculty)
              </h3>
              <p className="text-[11px] text-emerald-200/65">
                Click any meal card below to update the LP Ingredient Matrix.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-lime-300 bg-lime-400/10 px-3 py-1 rounded-xl border border-lime-400/25">
              Day Total: {Object.values(confirmedThaliBreakdown).reduce((s, x) => s + x.total + Math.round(x.total * (bufferMarginPercent / 100)), 0)} Thalis
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['breakfast', 'lunch', 'snacks', 'dinner'].map((mealKey) => {
              const split = confirmedThaliBreakdown[mealKey];
              const mealBuf = Math.round(split.total * (bufferMarginPercent / 100));
              const mealTotal = split.total + mealBuf;
              const isActive = selectedAdminMeal === mealKey;
              return (
                <button
                  key={mealKey}
                  type="button"
                  onClick={() => setSelectedAdminMeal(mealKey)}
                  className={`text-left p-3.5 rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-gradient-to-br from-lime-400/20 to-emerald-500/15 border-lime-400 shadow-glow-lime'
                      : 'bg-forest-950/70 border-emerald-500/15 hover:border-emerald-400/40'
                  }`}
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-white mb-1">
                    {mealKey}
                  </div>
                  <div className="text-xl font-extrabold text-lime-300 font-mono">{mealTotal}</div>
                  <div className="text-[10px] text-emerald-200/70 font-mono mt-1.5 space-y-0.5">
                    <div>🎓 {split.studentCount} Stu</div>
                    <div>👨‍🏫 {split.facultyCount} Fac</div>
                    <div className="text-amber-300">+{mealBuf} Buffer</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Combo-Wise Distribution + Monthly Cost Savings (5 cols) */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-lime-400" />
                Lunch Combo-Wise Distribution
              </h3>
              <span className="text-[11px] font-mono text-emerald-300">{comboBreakdown.total} Thalis</span>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { label: 'Combo 1 (Regular Campus)', count: comboBreakdown.combo1, color: 'from-emerald-500 to-lime-400' },
                { label: 'Combo 2 (International)', count: comboBreakdown.combo2Intl, color: 'from-amber-400 to-lime-300' },
                { label: 'Jain / Special Track', count: comboBreakdown.jain, color: 'from-teal-400 to-emerald-400' }
              ].map((row) => {
                const pct = comboBreakdown.total > 0 ? Math.round((row.count / comboBreakdown.total) * 100) : 0;
                return (
                  <div key={row.label}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-emerald-100/85 font-medium">{row.label}</span>
                      <span className="font-mono font-bold text-white">{row.count} ({pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-forest-950 overflow-hidden border border-emerald-500/15">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6 }}
                        className={`h-full rounded-full bg-gradient-to-r ${row.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-forest-950/75 border border-lime-400/25 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-lime-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> 30-Day Monthly Savings
              </div>
              <div className="text-xl font-extrabold text-white font-mono mt-0.5">
                ₹{monthlySavingsInr.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-emerald-200/60">Per Meal Saved</div>
              <div className="text-sm font-extrabold text-lime-300 font-mono">
                ₹{metrics.totalCostSaved.toLocaleString('en-IN')} ({metrics.costSavingsPercentage}%)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Pass Token Verifier + Cost Savings Highlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Counter Pass Scanner */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <QrCode className="w-4 h-4 text-lime-400" />
              Counter Pass Token Verifier
            </h3>
            <span className="text-[10px] text-emerald-300/70">Live Scanner</span>
          </div>
          <p className="text-[11px] text-emerald-200/65 mb-3">
            Verify any Student or Faculty meal pass token before serving a thali.
          </p>

          <form onSubmit={handleVerifyToken} className="flex gap-2">
            <input
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="e.g. CIQ-STU-TUE-LC-4F2A"
              className="flex-1 px-3 py-2 rounded-xl bg-forest-950/90 border border-emerald-500/25 text-xs font-mono text-white focus:outline-none focus:border-lime-400"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
            >
              <SearchCheck className="w-4 h-4" />
              <span>Verify</span>
            </button>
          </form>

          {allPassesList.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
              <span className="text-[10px] text-emerald-200/60">Recent tokens:</span>
              {allPassesList.slice(0, 3).map(p => (
                <button
                  key={p.token}
                  type="button"
                  onClick={() => {
                    setTokenInput(p.token);
                    setVerifiedResult(verifyPassToken(p.token));
                  }}
                  className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-forest-950 border border-lime-400/25 text-lime-300 hover:bg-lime-400/15"
                >
                  {p.token}
                </button>
              ))}
            </div>
          )}

          {verifiedResult && (
            <div className={`mt-3 p-3 rounded-2xl border text-xs flex items-center gap-2.5 ${
              verifiedResult.valid
                ? 'bg-emerald-500/15 border-lime-400/40 text-lime-200'
                : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
            }`}>
              {verifiedResult.valid ? <CheckCircle2 className="w-4 h-4 text-lime-400 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />}
              <div className="min-w-0">
                {verifiedResult.valid ? (
                  <>
                    <div className="font-bold">
                      {verifiedResult.attending ? 'VALID THALI APPROVED' : 'OPTED OUT (NO THALI)'} • {verifiedResult.roleType.toUpperCase()}
                    </div>
                    <div className="text-[11px] opacity-80 font-mono truncate">
                      {verifiedResult.day} • {verifiedResult.mealType.toUpperCase()} • {verifiedResult.diet}
                    </div>
                  </>
                ) : (
                  <div className="font-bold">Invalid Pass Token: {verifiedResult.token}</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Procurement Cost Banner (7 cols) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-5 flex flex-col justify-between border-lime-400/30">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold text-lime-400 uppercase tracking-wider flex items-center gap-1.5">
              <IndianRupee className="w-4 h-4" /> Linear Programming Procurement Savings
            </span>
            <h3 className="text-2xl font-extrabold text-white">
              Saved <span className="text-lime-300">₹{metrics.totalCostSaved.toLocaleString('en-IN')}</span> on {currentMenu.name}
            </h3>
            <p className="text-xs text-emerald-100/75">
              Replacing fixed 1,000-plate preparation with live Student + Faculty RSVP counts and LP multi-tier vendor procurement cuts costs by <b>{metrics.costSavingsPercentage}%</b>.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4 bg-forest-950/80 p-3.5 rounded-2xl border border-emerald-500/20">
            <div>
              <div className="text-[10px] uppercase font-bold text-rose-400">Fixed 1000-Plate</div>
              <div className="text-base sm:text-lg font-extrabold text-emerald-100/80 font-mono">
                ₹{metrics.totalBaselineCost.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-lime-400">LP Optimized</div>
              <div className="text-base sm:text-lg font-extrabold text-lime-300 font-mono">
                ₹{metrics.totalOptimizedCost.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-amber-300">Savings Rate</div>
              <div className="text-base sm:text-lg font-extrabold text-amber-300 font-mono">
                {metrics.costSavingsPercentage}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Ingredient Consumption Matrix + CSV Export */}
      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="px-5 py-4 border-b border-emerald-500/15 bg-forest-950/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-lime-400" />
              Raw Ingredient Consumption Matrix ({currentMenu.name})
            </h3>
            <p className="text-xs text-emerald-200/70 mt-0.5">
              Formula: <MathFormula formula="\text{Total Weight} = N_{\text{total}} \times \text{Portion Weight per Plate}" />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-emerald-100 bg-forest-900 px-3 py-1.5 rounded-xl border border-emerald-500/20 font-mono">
              Target Batch: <b className="text-lime-300">{nTotal} Thalis</b>
            </span>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 font-extrabold text-xs shadow-glow-lime hover:brightness-110 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Kitchen Prep Sheet (CSV)</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-forest-950/90 text-emerald-300/75 uppercase font-semibold text-[11px] border-b border-emerald-500/15">
              <tr>
                <th className="py-3 px-4">Raw Ingredient</th>
                <th className="py-3 px-3 text-center">Portion / Plate</th>
                <th className="py-3 px-3 text-right">Baseline (1000)</th>
                <th className="py-3 px-3 text-right text-lime-300 font-bold">Optimized Req.</th>
                <th className="py-3 px-3 text-right">Unit Price</th>
                <th className="py-3 px-3 text-right">Baseline Cost</th>
                <th className="py-3 px-3 text-right text-lime-300 font-bold">Optimized Cost</th>
                <th className="py-3 px-4 text-right text-amber-300 font-bold">Savings (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-500/10 font-mono">
              {metrics.ingredientBreakdown.map((row, idx) => (
                <tr key={idx} className="hover:bg-forest-800/35 transition-colors">
                  <td className="py-3 px-4 font-sans font-semibold text-white">{row.ingredient}</td>
                  <td className="py-3 px-3 text-center text-emerald-200/70">{row.gramsPerPlate} g</td>
                  <td className="py-3 px-3 text-right text-emerald-200/70">{row.baselineKg} kg</td>
                  <td className="py-3 px-3 text-right text-lime-300 font-bold bg-lime-400/5">{row.optimizedKg} kg</td>
                  <td className="py-3 px-3 text-right text-emerald-100/80">₹{row.costPerKg}/kg</td>
                  <td className="py-3 px-3 text-right text-emerald-200/70">₹{row.baselineCost.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right text-lime-300 font-bold bg-lime-400/5">₹{row.optimizedCost.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4 text-right text-amber-300 font-bold">₹{row.savedCost.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-forest-950/90 border-t-2 border-emerald-500/25 font-mono font-bold text-xs">
              <tr>
                <td className="py-3 px-4 text-white font-sans">Total Kitchen Load</td>
                <td className="py-3 px-3 text-center text-emerald-300/60 font-sans">-</td>
                <td className="py-3 px-3 text-right text-emerald-100">{metrics.totalBaselineWeightKg} kg</td>
                <td className="py-3 px-3 text-right text-lime-300 bg-lime-400/10">{metrics.totalOptimizedWeightKg} kg</td>
                <td className="py-3 px-3 text-right text-emerald-300/60 font-sans">-</td>
                <td className="py-3 px-3 text-right text-emerald-100">₹{metrics.totalBaselineCost.toLocaleString('en-IN')}</td>
                <td className="py-3 px-3 text-right text-lime-300 bg-lime-400/10 text-sm">₹{metrics.totalOptimizedCost.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4 text-right text-amber-300 text-sm">₹{metrics.totalCostSaved.toLocaleString('en-IN')}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* 5. Interactive Charts: Expected vs Confirmed & Waste Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-3xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-white">Expected vs Confirmed Attendance (All Meals)</h4>
              <p className="text-xs text-emerald-200/65">{DAY_LABELS[selectedDay]} baseline vs live confirmed + target prep</p>
            </div>
            <span className="text-xs font-mono font-bold text-lime-300 bg-lime-400/10 px-2.5 py-0.5 rounded-lg border border-lime-400/20">
              Live Thalis
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expectedVsConfirmedData} margin={{ top: 15, right: 15, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(52,211,153,0.12)" />
                <XAxis dataKey="meal" stroke="#a7f3d0" fontSize={11} tickLine={false} />
                <YAxis stroke="#a7f3d0" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#09120b', borderColor: 'rgba(163,230,53,0.3)', borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Expected" fill="#334155" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Confirmed" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="TargetPrep" fill="#a3e635" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-white">Food Waste Analytics & Weekly Trend (kg)</h4>
              <p className="text-xs text-emerald-200/65">Continuous food waste saved across Mon – Sun</p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-400/20">
              7-Day Curve
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CANTEEN_DATA.weeklyAnalytics} margin={{ top: 15, right: 15, left: 0, bottom: 10 }}>
                <defs>
                  <linearGradient id="adminWasteGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a3e635" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(52,211,153,0.12)" />
                <XAxis dataKey="day" stroke="#a7f3d0" fontSize={11} tickLine={false} />
                <YAxis stroke="#a7f3d0" fontSize={11} tickFormatter={(v) => `${v}kg`} />
                <Tooltip
                  formatter={(val) => [`${val} kg`, 'Waste Saved']}
                  contentStyle={{ backgroundColor: '#09120b', borderColor: 'rgba(163,230,53,0.3)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="wasteSavedKg" stroke="#a3e635" strokeWidth={2.5} fill="url(#adminWasteGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 6. Multi-Vendor LP Dispatch */}
      <div className="glass-card rounded-3xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-lime-400" />
            <div>
              <h4 className="text-sm font-bold text-white">Linear Programming Multi-Vendor Dispatch</h4>
              <p className="text-xs text-emerald-200/65">Optimal procurement split across campus vendors</p>
            </div>
          </div>
          <span className="text-xs font-mono bg-lime-400/10 text-lime-300 px-3 py-1 rounded-xl border border-lime-400/25">
            Simplex Optimal: -{metrics.costSavingsPercentage}% Cost
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {CANTEEN_DATA.vendors.map((vendor) => {
            const share = vendor.id === 'vendor_wholesale' ? '60%' : vendor.id === 'vendor_coop' ? '32%' : '8%';
            const allocatedWeight = Math.round(metrics.totalOptimizedWeightKg * (vendor.id === 'vendor_wholesale' ? 0.6 : vendor.id === 'vendor_coop' ? 0.32 : 0.08));
            return (
              <div key={vendor.id} className="p-4 rounded-2xl bg-forest-950/75 border border-emerald-500/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white">{vendor.name}</span>
                    <span className="text-[10px] font-mono text-lime-300 font-bold bg-lime-400/10 px-2 py-0.5 rounded-full">
                      {share}
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-200/65">{vendor.type}</div>
                  <div className="mt-3 space-y-1 text-xs">
                    <div className="flex justify-between text-emerald-100/85">
                      <span>Allocated Load:</span>
                      <span className="font-mono font-bold text-lime-300">{allocatedWeight} kg</span>
                    </div>
                    <div className="flex justify-between text-emerald-200/60 text-[11px]">
                      <span>Reliability:</span>
                      <span>{vendor.reliability}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-emerald-500/15 flex items-center justify-between text-[11px] text-lime-300 font-semibold">
                  <span>Ready to Dispatch</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LP Math Modal */}
      <MathExplanationModal
        isOpen={isMathModalOpen}
        onClose={() => setIsMathModalOpen(false)}
      />
    </div>
  );
}
