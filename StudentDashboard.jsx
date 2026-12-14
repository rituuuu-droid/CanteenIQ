import React, { useState, useMemo } from 'react';
import { useApp, TODAY_KEY, formatTime12h } from '../context/AppContext';
import { CANTEEN_DATA, DAYS_OF_WEEK, DAY_LABELS } from '../data/mockData';
import FloatingVeggies from './FloatingVeggies';
import IntelligencePanel from './IntelligencePanel';
import confetti from 'canvas-confetti';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Lock,
  Unlock,
  Leaf,
  Flame,
  QrCode,
  ShieldCheck,
  Calendar,
  Globe,
  Sparkles,
  Utensils,
  Sun,
  Coffee,
  Moon,
  History,
  Volume2,
  VolumeX,
  RotateCcw,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

/**
 * Decorative deterministic QR-pattern SVG for Digital Meal Passes
 */
function PassQrVisual({ token }) {
  const seed = (token || 'CIQ').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const cells = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const isCorner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      const active = isCorner || ((seed + r * 13 + c * 7) % 3 !== 0);
      if (active) cells.push({ r, c });
    }
  }
  return (
    <svg viewBox="0 0 70 70" className="w-16 h-16 rounded-xl bg-forest-950 p-1.5 border border-lime-400/30 flex-shrink-0">
      {cells.map((cell, i) => (
        <rect
          key={i}
          x={cell.c * 10 + 1}
          y={cell.r * 10 + 1}
          width="8"
          height="8"
          rx="1.5"
          fill={i % 5 === 0 ? '#a3e635' : '#34d399'}
        />
      ))}
    </svg>
  );
}

export default function StudentDashboard() {
  const {
    user,
    activeDinerRole,
    activeNav,
    setActiveNav,
    searchQuery,
    selectedDay,
    setSelectedDay,
    currentDayMenuList,
    isCutoffPassed,
    getMealCountdown,
    countdownInfo,
    rsvps,
    setRsvpChoice,
    dietaryPrefs,
    updateDietaryPref,
    lockedIn,
    lockInMeal,
    mealPasses,
    allPassesList,
    personalStats,
    soundEnabled,
    toggleSound,
    resetDemo
  } = useApp();

  const [toastMessage, setToastMessage] = useState(null);
  const [expandedItems, setExpandedItems] = useState({});

  const isFaculty = activeDinerRole === 'faculty';
  const eatingCount = ['breakfast', 'lunch', 'snacks', 'dinner'].filter(m => rsvps[m]).length;

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#a3e635', '#10b981', '#34d399', '#fbbf24']
      });
    } catch {
      // ignore
    }
  };

  const handleLockIn = (mealType) => {
    const token = lockInMeal(mealType);
    if (token) {
      triggerConfetti();
      setToastMessage({ text: `${DAY_LABELS[selectedDay]} ${mealType} confirmed! Pass: ${token}` });
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const toggleExpandItems = (mealId) => {
    setExpandedItems(prev => ({ ...prev, [mealId]: !prev[mealId] }));
  };

  // Filter meals by top search query if entered
  const filteredMeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return currentDayMenuList;
    return currentDayMenuList.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.mealType.toLowerCase().includes(q) ||
      item.items.some(dish => dish.toLowerCase().includes(q)) ||
      (item.combo2Items && item.combo2Items.some(dish => dish.toLowerCase().includes(q)))
    );
  }, [currentDayMenuList, searchQuery]);

  const morningMeals = filteredMeals.filter(m => m.mealType === 'breakfast' || m.mealType === 'lunch');
  const eveningMeals = filteredMeals.filter(m => m.mealType === 'snacks' || m.mealType === 'dinner');

  const renderMealCard = (menuItem, featured = false) => {
    const mealType = menuItem.mealType;
    const cutoffPassed = isCutoffPassed(mealType, selectedDay);
    const mealCountdown = getMealCountdown(mealType, selectedDay);
    const isAttending = rsvps[mealType];
    const isLocked = lockedIn[mealType];
    const pass = mealPasses[mealType];
    const cutoffTime = formatTime12h(CANTEEN_DATA.cutoffTimes[mealType]);
    const timing = CANTEEN_DATA.mealTimings[mealType];
    const timingLabel = `${formatTime12h(timing.start)} – ${formatTime12h(timing.end)}`;
    const isIntlCombo = dietaryPrefs[mealType] === 'Combo 2 (Intl)' && menuItem.combo2Items;
    const activeItems = isIntlCombo ? menuItem.combo2Items : menuItem.items;
    const isExpanded = expandedItems[menuItem.id];
    const displayedItems = isExpanded ? activeItems : activeItems.slice(0, 6);

    const slotBadge =
      mealType === 'breakfast'
        ? { icon: Sun, color: 'text-amber-300', label: 'Morning Fresh' }
        : mealType === 'lunch'
          ? { icon: Utensils, color: 'text-lime-300', label: 'Main Thali' }
          : mealType === 'snacks'
            ? { icon: Coffee, color: 'text-emerald-300', label: 'Evening Bite' }
            : { icon: Moon, color: 'text-teal-300', label: 'Night Comfort' };
    const SlotIcon = slotBadge.icon;

    return (
      <motion.div
        key={menuItem.id}
        layout
        whileHover={{ y: -4 }}
        transition={{ duration: 0.22 }}
        className={`group glass-card rounded-[26px] overflow-hidden flex flex-col justify-between transition-all ${
          cutoffPassed
            ? 'opacity-85 border-rose-500/20'
            : isAttending
              ? 'border-lime-400/35 shadow-glow-emerald'
              : 'border-emerald-500/15'
        }`}
      >
        {/* Food Photography Header */}
        <div className={`relative ${featured ? 'h-52 sm:h-56' : 'h-44 sm:h-48'} overflow-hidden bg-forest-950`}>
          <img
            src={menuItem.imageUrl}
            alt={menuItem.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-transparent" />

          {/* Top Floating Pills */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="glass-pill px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <SlotIcon className={`w-3.5 h-3.5 ${slotBadge.color}`} />
              <span>{mealType}</span>
              <span className="text-emerald-200/60 font-normal">• {timingLabel}</span>
            </span>

            {cutoffPassed ? (
              <span className="flex items-center gap-1 text-[11px] font-bold text-rose-200 bg-rose-950/90 px-2.5 py-1 rounded-full border border-rose-500/40 backdrop-blur-md">
                <Lock className="w-3 h-3" /> Locked ({cutoffTime})
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[11px] font-bold text-lime-200 bg-forest-950/85 px-2.5 py-1 rounded-full border border-lime-400/40 backdrop-blur-md">
                <Unlock className="w-3 h-3 text-lime-400" />
                {mealCountdown ? `${mealCountdown} left` : selectedDay === TODAY_KEY ? `Till ${cutoffTime}` : 'Advance Open'}
              </span>
            )}
          </div>

          {/* Bottom Dish Title */}
          <div className="absolute bottom-3 left-4 right-4">
            <h4 className="text-lg sm:text-xl font-extrabold text-white leading-tight drop-shadow">
              {isIntlCombo ? menuItem.combo2Name : menuItem.name}
            </h4>
            <p className="text-xs text-emerald-100/80 mt-0.5 line-clamp-1">{menuItem.highlight}</p>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            {/* Nutrition & Track Pills */}
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-full bg-forest-950/80 border border-emerald-500/20 text-amber-300 font-semibold">
                🔥 {menuItem.calories} kcal
              </span>
              <span className="px-2.5 py-1 rounded-full bg-forest-950/80 border border-emerald-500/20 text-lime-300 font-semibold">
                💪 {menuItem.protein} protein
              </span>
              {isIntlCombo && (
                <span className="px-2.5 py-1 rounded-full bg-lime-400/15 border border-lime-400/35 text-lime-300 font-semibold flex items-center gap-1">
                  <Globe className="w-3 h-3" /> Intl Track
                </span>
              )}
            </div>

            {/* Included Ingredients */}
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300/60 mb-1.5">
                Included Ingredients ({activeItems.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {displayedItems.map((dish) => (
                  <span
                    key={dish}
                    className="text-[11px] px-2.5 py-0.5 rounded-lg bg-forest-950/85 text-emerald-100/90 border border-emerald-500/15"
                  >
                    {dish}
                  </span>
                ))}
                {activeItems.length > 6 && (
                  <button
                    type="button"
                    onClick={() => toggleExpandItems(menuItem.id)}
                    className="text-[11px] px-2.5 py-0.5 rounded-lg bg-lime-400/15 text-lime-300 border border-lime-400/30 font-semibold hover:bg-lime-400/25"
                  >
                    {isExpanded ? 'Show less' : `+${activeItems.length - 6} more`}
                  </button>
                )}
              </div>
            </div>

            {/* Interactive YES / NO Buttons */}
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300/60 mb-1.5">
                Thali Attendance Choice
              </div>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-forest-950/90 border border-emerald-500/20">
                <motion.button
                  type="button"
                  whileTap={!cutoffPassed ? { scale: 0.96 } : undefined}
                  disabled={cutoffPassed}
                  onClick={() => setRsvpChoice(mealType, true)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                    isAttending
                      ? 'bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 shadow-glow-lime'
                      : 'text-emerald-200/60 hover:text-white hover:bg-forest-800/50'
                  } ${cutoffPassed ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>YES – Count My Thali</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={!cutoffPassed ? { scale: 0.96 } : undefined}
                  disabled={cutoffPassed}
                  onClick={() => setRsvpChoice(mealType, false)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                    !isAttending
                      ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md'
                      : 'text-emerald-200/60 hover:text-white hover:bg-forest-800/50'
                  } ${cutoffPassed ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                >
                  <XCircle className="w-4 h-4" />
                  <span>NO – Skip Meal</span>
                </motion.button>
              </div>
            </div>

            {/* Combo / Jain Selector */}
            {isAttending && (
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300/60 mb-1.5">
                  Combo & Dietary Preference
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {menuItem.dietaryOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={cutoffPassed}
                      onClick={() => updateDietaryPref(mealType, opt)}
                      className={`flex-1 py-1.5 px-2.5 text-[11px] font-semibold rounded-xl border transition-all whitespace-nowrap ${
                        dietaryPrefs[mealType] === opt
                          ? 'bg-lime-400/15 text-lime-300 border-lime-400/45'
                          : 'bg-forest-950/70 text-emerald-200/60 border-emerald-500/15 hover:border-emerald-500/35'
                      } ${cutoffPassed ? 'cursor-not-allowed opacity-50' : ''}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Locked Pass Preview */}
            {isLocked && pass && (
              <div className="p-3 rounded-2xl bg-forest-950/85 border border-lime-400/30 flex items-center gap-3">
                <PassQrVisual token={pass.token} />
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-lime-300 flex items-center gap-1">
                    <QrCode className="w-3 h-3" /> Pass Active ({pass.day})
                  </div>
                  <div className="font-mono text-xs font-extrabold text-white truncate mt-0.5">{pass.token}</div>
                  <div className="text-[10px] text-emerald-200/60 mt-0.5">
                    {isAttending ? pass.diet : 'Opted Out'} • {pass.lockedAt}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Lock In Button */}
          <div className="pt-2 border-t border-emerald-500/15">
            {cutoffPassed ? (
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-rose-300 py-2.5 bg-rose-500/10 rounded-xl border border-rose-500/20">
                <Lock className="w-3.5 h-3.5" />
                <span>Cut-off passed ({cutoffTime}) • Locked</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleLockIn(mealType)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isLocked
                    ? 'bg-forest-800/80 text-lime-300 border border-lime-400/35 hover:bg-forest-700'
                    : 'bg-gradient-to-r from-emerald-500 to-lime-400 text-forest-950 shadow-glow-emerald hover:brightness-110'
                }`}
              >
                {isLocked ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-lime-300" />
                    <span>Locked In (Tap to Update Pass)</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Lock In Attendance & Get Pass</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // Secondary Views from Left Sidebar
  if (activeNav === 'pass') {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 space-y-5">
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
            <FloatingVeggies variant="subtle" />
            <div className="relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime-400">
                Digital Counter Verification
              </span>
              <h2 className="text-2xl font-extrabold text-white mt-1">Your Digital Meal Passes</h2>
              <p className="text-xs text-emerald-100/70 mt-1">
                Show these tokens at Mojo Cafeteria counters—or verify any token inside the Admin scanner.
              </p>
            </div>
          </div>

          {allPassesList.length === 0 ? (
            <div className="glass-card rounded-3xl p-8 text-center space-y-3">
              <QrCode className="w-12 h-12 text-lime-400 mx-auto opacity-80" />
              <div className="text-base font-bold text-white">No Locked Meal Passes Yet</div>
              <p className="text-xs text-emerald-200/70 max-w-md mx-auto">
                Head to My Meals, pick YES or NO, and click <b>Lock In Attendance & Get Pass</b> to generate a verified QR pass token.
              </p>
              <button
                type="button"
                onClick={() => setActiveNav('meals')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 font-extrabold text-xs"
              >
                Go to Today's Meals
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allPassesList.map((p) => (
                <div key={p.token} className="glass-card rounded-3xl p-5 flex items-center gap-4 border-lime-400/30">
                  <PassQrVisual token={p.token} />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-lime-400/15 text-lime-300 border border-lime-400/30">
                        {p.day} • {p.mealType}
                      </span>
                      <span className="text-[10px] text-emerald-300/60 font-mono">{p.lockedAt}</span>
                    </div>
                    <div className="font-mono text-sm font-extrabold text-white tracking-wider truncate">{p.token}</div>
                    <div className="text-xs text-emerald-100/80">
                      {p.attending ? `✓ Eating (${p.diet})` : '✕ Skipped Meal'} • {p.roleType.toUpperCase()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="xl:col-span-4">
          <IntelligencePanel onOpenSustainability={() => setActiveNav('sustainability')} />
        </div>
      </div>
    );
  }

  if (activeNav === 'history') {
    const sampleHistory = [
      { day: 'Mon', meal: 'Lunch', dish: 'Aloo Sabji, Dal & Ghee Rice Thali', status: 'Consumed', wasteSaved: '0.42 kg' },
      { day: 'Mon', meal: 'Dinner', dish: 'Chole Masala & Rice Kheer', status: 'Skipped (Advance NO)', wasteSaved: '0.48 kg' },
      { day: 'Sun', meal: 'Lunch', dish: 'Sunday Feast: Veg Biryani & Paneer', status: 'Consumed', wasteSaved: '0.35 kg' }
    ];
    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 space-y-5">
          <div className="glass-panel rounded-3xl p-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime-400 flex items-center gap-1.5">
              <History className="w-3.5 h-3.5" /> RSVP Ledger
            </span>
            <h2 className="text-2xl font-extrabold text-white mt-1">Meal History & Pass Log</h2>
            <p className="text-xs text-emerald-100/70 mt-1">
              Every YES / NO confirmation helps Mojo Cafeteria right-size kitchen batches.
            </p>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-forest-950/80 text-emerald-300/70 uppercase text-[10px] border-b border-emerald-500/15">
                <tr>
                  <th className="py-3.5 px-4">Day / Meal</th>
                  <th className="py-3.5 px-4">Selection / Token</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-500/10">
                {allPassesList.map((p) => (
                  <tr key={p.token} className="hover:bg-forest-800/30">
                    <td className="py-3 px-4 font-bold text-white capitalize">{p.day} • {p.mealType}</td>
                    <td className="py-3 px-4 font-mono text-lime-300">{p.token} ({p.diet})</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.attending ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {p.attending ? 'Confirmed YES' : 'Opted Out NO'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-lime-300">+0.35 kg saved</td>
                  </tr>
                ))}
                {sampleHistory.map((row, idx) => (
                  <tr key={idx} className="hover:bg-forest-800/30">
                    <td className="py-3 px-4 font-semibold text-emerald-100">{row.day} • {row.meal}</td>
                    <td className="py-3 px-4 text-emerald-200/75">{row.dish}</td>
                    <td className="py-3 px-4 text-emerald-300">{row.status}</td>
                    <td className="py-3 px-4 text-right font-mono text-lime-300">{row.wasteSaved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="xl:col-span-4">
          <IntelligencePanel onOpenSustainability={() => setActiveNav('sustainability')} />
        </div>
      </div>
    );
  }

  if (activeNav === 'sustainability') {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 space-y-5">
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
            <FloatingVeggies variant="hero" />
            <div className="relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime-400 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5" /> Food Waste Intelligence
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Sustainability & Zero-Waste Impact
              </h2>
              <p className="text-xs text-emerald-100/75 mt-1 max-w-xl">
                Real-time tracker showing how your pre-cutoff RSVPs save raw ingredients, cut carbon emissions, and prevent campus landfill waste.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                <div className="p-3.5 rounded-2xl bg-forest-950/75 border border-lime-400/25">
                  <div className="text-[10px] text-emerald-200/60 uppercase">Waste Avoided</div>
                  <div className="text-2xl font-extrabold text-lime-300 mt-1">{personalStats.wastePreventedKg} kg</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-forest-950/75 border border-emerald-500/20">
                  <div className="text-[10px] text-emerald-200/60 uppercase">Meals Optimized</div>
                  <div className="text-2xl font-extrabold text-white mt-1">{personalStats.mealsPrevented}</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-forest-950/75 border border-emerald-500/20">
                  <div className="text-[10px] text-emerald-200/60 uppercase">CO₂e Offset</div>
                  <div className="text-2xl font-extrabold text-emerald-300 mt-1">{personalStats.co2SavedKg} kg</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-forest-950/75 border border-amber-400/25">
                  <div className="text-[10px] text-emerald-200/60 uppercase">Active Streak</div>
                  <div className="text-2xl font-extrabold text-amber-300 mt-1">{personalStats.streakDays} Days</div>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Food Waste Trend Chart */}
          <div className="glass-card rounded-3xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-bold text-white">Weekly Campus Food Waste Reduction Trend (kg)</h4>
                <p className="text-xs text-emerald-200/60">Tracked daily across Mojo Cafeteria (Mon–Sun)</p>
              </div>
              <span className="text-xs font-mono font-bold text-lime-300 bg-lime-400/10 px-2.5 py-1 rounded-lg border border-lime-400/25">
                +1,052 kg / week
              </span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CANTEEN_DATA.weeklyAnalytics} margin={{ top: 15, right: 15, left: 0, bottom: 10 }}>
                  <defs>
                    <linearGradient id="ecoAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a3e635" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(52,211,153,0.12)" />
                  <XAxis dataKey="day" stroke="#a7f3d0" fontSize={11} tickLine={false} />
                  <YAxis stroke="#a7f3d0" fontSize={11} tickFormatter={(v) => `${v}kg`} />
                  <Tooltip
                    formatter={(val) => [`${val} kg saved`, 'Food Waste Avoided']}
                    contentStyle={{ backgroundColor: '#09120b', borderColor: 'rgba(163,230,53,0.3)', borderRadius: '12px', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="wasteSavedKg" stroke="#a3e635" strokeWidth={2.5} fill="url(#ecoAreaGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="xl:col-span-4">
          <IntelligencePanel />
        </div>
      </div>
    );
  }

  if (activeNav === 'settings') {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 space-y-5">
          <div className="glass-panel rounded-3xl p-6 space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime-400">Preferences</span>
              <h2 className="text-2xl font-extrabold text-white mt-1">CanteenIQ Settings</h2>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-forest-950/75 border border-emerald-500/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {soundEnabled ? <Volume2 className="w-5 h-5 text-lime-400" /> : <VolumeX className="w-5 h-5 text-emerald-400/40" />}
                  <div>
                    <div className="text-sm font-bold text-white">UI & Logo Intro Sound Effects</div>
                    <div className="text-xs text-emerald-200/65">Synthesized Web Audio chimes on intro and meal lock-in</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleSound}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    soundEnabled ? 'bg-lime-400 text-forest-950' : 'bg-forest-800 text-emerald-200/70'
                  }`}
                >
                  {soundEnabled ? 'Enabled' : 'Muted'}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-forest-950/75 border border-emerald-500/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <RotateCcw className="w-5 h-5 text-rose-400" />
                  <div>
                    <div className="text-sm font-bold text-white">Reset All Demo Data</div>
                    <div className="text-xs text-emerald-200/65">Clears localStorage RSVPs, passes, and returns to Login</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="px-4 py-1.5 rounded-xl text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30"
                >
                  Reset Demo
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="xl:col-span-4">
          <IntelligencePanel onOpenSustainability={() => setActiveNav('sustainability')} />
        </div>
      </div>
    );
  }

  // Default Main View: 'dashboard' or 'meals'
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 font-bold px-4 py-3 rounded-2xl shadow-glow-lime"
          >
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span className="text-xs sm:text-sm">{toastMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Content Column (8 cols) */}
      <div className="xl:col-span-8 space-y-6">

        {/* Featured Hero Section: "Your Meals, Your Choice." */}
        <div className="glass-panel rounded-[30px] p-6 sm:p-7 relative overflow-hidden">
          <FloatingVeggies variant="hero" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="glass-pill px-3 py-1 rounded-full text-[11px] font-bold text-lime-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  {isFaculty ? 'Faculty Dining Track' : `Student Dining • ${user?.comboPref || 'Combo 1'}`}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                  {CANTEEN_DATA.cafeteriaName}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Your Meals,{' '}
                <span className="bg-gradient-to-r from-lime-300 via-emerald-300 to-teal-300 bg-clip-text text-transparent">
                  Your Choice.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">
                Select <b>YES</b> or <b>NO</b> for today's freshly cooked platters before cut-off. Every choice syncs live with our kitchen's Thali Counter.
              </p>
            </div>

            {/* Live Cutoff Pill */}
            <div className="glass-card rounded-2xl p-4 min-w-[230px] border-lime-400/25">
              <div className="text-[10px] font-bold uppercase tracking-wider text-lime-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {countdownInfo.title} ({countdownInfo.cutoffTime})
              </div>
              <div className="text-2xl font-mono font-extrabold text-white mt-1">
                {countdownInfo.remainingText}
              </div>
              <div className="text-[11px] text-emerald-200/70 mt-1 flex items-center justify-between">
                <span>Selected: {eatingCount}/4 YES</span>
                <span className="text-lime-300 font-bold">
                  {selectedDay === TODAY_KEY ? (countdownInfo.isNextDay ? 'Next Day Open' : 'Live Cut-off') : 'Advance Open'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 7-Day Rotating Weekly Menu Strip */}
        <div className="glass-card rounded-3xl p-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Calendar className="w-4 h-4 text-lime-400" />
              <span>7-Day Mojo Cafeteria Rotation</span>
            </div>
            <span className="text-[11px] text-emerald-200/70">
              {selectedDay === TODAY_KEY
                ? 'Live clock cut-off active for Today'
                : `Advance booking open for ${DAY_LABELS[selectedDay]}`}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 overflow-x-auto pb-1">
            {DAYS_OF_WEEK.map((day) => {
              const isSelected = selectedDay === day;
              const isToday = day === TODAY_KEY;
              const dayLunch = CANTEEN_DATA.weeklyMenu[day].lunch;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`group rounded-2xl p-2 text-left border transition-all min-w-[82px] ${
                    isSelected
                      ? 'bg-gradient-to-br from-lime-400/20 to-emerald-500/20 border-lime-400 shadow-glow-lime'
                      : 'bg-forest-950/70 border-emerald-500/15 hover:border-emerald-400/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-extrabold ${isSelected ? 'text-lime-300' : 'text-white'}`}>
                      {day}
                    </span>
                    {isToday && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-lime-400 text-forest-950">
                        Today
                      </span>
                    )}
                  </div>
                  <div className="h-10 rounded-xl overflow-hidden mb-1 bg-forest-900">
                    <img
                      src={dayLunch.imageUrl}
                      alt={dayLunch.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="text-[10px] text-emerald-100/70 truncate font-medium">{dayLunch.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Distinct Section 1: Breakfast & Lunch Featured */}
        {morningMeals.length > 0 && (
          <section className="space-y-3.5">
            <div className="flex items-center justify-between px-1">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                  <Sun className="w-4 h-4 text-lime-400" />
                  <span>{DAY_LABELS[selectedDay]} Breakfast & Lunch Selection</span>
                </h3>
                <p className="text-xs text-emerald-200/65">
                  Fresh morning platters and Lunch Combo 1 / Combo 2 (International)
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {morningMeals.map(item => renderMealCard(item, true))}
            </div>
          </section>
        )}

        {/* Distinct Section 2: Evening Snacks & Dinner */}
        {eveningMeals.length > 0 && (
          <section className="space-y-3.5">
            <div className="flex items-center justify-between px-1">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                  <Moon className="w-4 h-4 text-emerald-400" />
                  <span>Evening Snacks & Homestyle Dinner</span>
                </h3>
                <p className="text-xs text-emerald-200/65">
                  Campus snacks with chai and evening dinner thalis
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {eveningMeals.map(item => renderMealCard(item, false))}
            </div>
          </section>
        )}

        {filteredMeals.length === 0 && (
          <div className="glass-card rounded-3xl p-8 text-center text-sm text-emerald-200/70">
            No dishes matched "{searchQuery}". Try clearing the search box!
          </div>
        )}
      </div>

      {/* Right-Side Intelligence Panel (4 cols) */}
      <div className="xl:col-span-4">
        <div className="sticky top-5">
          <IntelligencePanel onOpenSustainability={() => setActiveNav('sustainability')} />
        </div>
      </div>

    </div>
  );
}
