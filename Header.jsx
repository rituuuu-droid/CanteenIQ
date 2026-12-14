import React, { useState } from 'react';
import { useApp, TODAY_KEY, getFormattedTodayDate, formatTime12h } from '../context/AppContext';
import { DAY_LABELS } from '../data/mockData';
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  ChevronDown,
  Volume2,
  VolumeX,
  Search,
  Bell,
  Menu
} from 'lucide-react';

/**
 * Top Utility Bar: Personalized greeting, Date/Day, Live Search,
 * Time Simulator, Notification Bell, Sound toggle & Mobile Drawer trigger.
 */
export default function Header({ onOpenMobileNav }) {
  const {
    user,
    role,
    selectedDay,
    searchQuery,
    setSearchQuery,
    soundEnabled,
    toggleSound,
    currentTimeStr,
    setManualTime,
    useLiveTime,
    isSimulatedTime,
    isClockRunning,
    setIsClockRunning,
    setTimePreset,
    countdownInfo,
    resetDemo
  } = useApp();

  const [isPresetsOpen, setIsPresetsOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const presets = [
    { label: '07:00 AM', desc: 'Pre-Breakfast (Open)', time: '07:00' },
    { label: '07:45 AM', desc: 'Post-Breakfast Cut-off', time: '07:45' },
    { label: '08:45 AM', desc: 'Pre-Lunch (Open)', time: '08:45' },
    { label: '09:45 AM', desc: 'Post-Lunch Cut-off', time: '09:45' },
    { label: '03:15 PM', desc: 'Pre-Snacks (Open)', time: '15:15' },
    { label: '04:30 PM', desc: 'Pre-Dinner (Open)', time: '16:30' },
    { label: '06:00 PM', desc: 'Post-Dinner Cut-off', time: '18:00' }
  ];

  // Dynamic time-of-day greeting based on current clock
  const hour = Number(currentTimeStr.split(':')[0] || 8);
  const greetingPrefix = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const currentHHMM = currentTimeStr.slice(0, 5);
  const currentSec = currentTimeStr.slice(6, 8) || '00';
  const current12hParts = formatTime12h(currentHHMM).split(' ');
  const displayClock12h = `${current12hParts[0]}:${currentSec} ${current12hParts[1] || ''}`;
  const todayDateStr = getFormattedTodayDate();
  const initials = (user?.name || 'RS').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <header className="glass-panel rounded-3xl px-4 sm:px-5 py-3.5 mb-5">
      <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3.5">

        {/* Left: Mobile Drawer Button + Greeting + Date/Day */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenMobileNav}
              className="lg:hidden p-2.5 rounded-xl bg-forest-900 border border-emerald-500/20 text-lime-300"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                {greetingPrefix},{' '}
                <span className="bg-gradient-to-r from-lime-300 to-emerald-300 bg-clip-text text-transparent">
                  {user?.name?.split(' ')[0] || 'Guest'}
                </span>
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-emerald-200/65 mt-0.5">
                <span>{todayDateStr}</span>
                <span>•</span>
                <span className="text-lime-300 font-semibold">
                  Viewing: {DAY_LABELS[selectedDay]} {selectedDay === TODAY_KEY ? '(Today)' : '(Advance Menu)'}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile utility icons */}
          <div className="flex xl:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleSound}
              className="p-2 rounded-xl bg-forest-950/70 border border-emerald-500/20 text-emerald-200"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-lime-400" /> : <VolumeX className="w-4 h-4 text-emerald-400/40" />}
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-lime-400 to-emerald-500 text-forest-950 font-extrabold text-xs flex items-center justify-center">
              {initials}
            </div>
          </div>
        </div>

        {/* Center/Right: Search + Time Simulator + Notifications + Profile */}
        <div className="flex flex-wrap items-center justify-between xl:justify-end gap-2.5">
          {/* Search Input */}
          {role !== 'admin' && (
            <div className="relative flex-1 sm:flex-initial min-w-[180px] sm:w-52">
              <Search className="w-3.5 h-3.5 text-emerald-300/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes (e.g. Idli, Paneer)..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-forest-950/80 border border-emerald-500/20 text-xs text-white placeholder:text-emerald-200/40 focus:outline-none focus:border-lime-400 transition-colors"
              />
            </div>
          )}

          {/* Live / Simulator Clock Pill */}
          <div className="flex items-center flex-wrap gap-1.5 bg-forest-950/80 px-2.5 py-1.5 rounded-2xl border border-emerald-500/20">
            <Clock className={`w-3.5 h-3.5 ${isSimulatedTime ? 'text-amber-300' : 'text-lime-400 animate-pulse'}`} />
            <span className="font-mono text-xs font-bold text-white">{displayClock12h}</span>

            {isSimulatedTime ? (
              <button
                type="button"
                onClick={useLiveTime}
                title="Switch back to real current local time"
                className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/35 hover:bg-lime-400/20 hover:text-lime-300 hover:border-lime-400/40 transition-colors"
              >
                SIM • Go Live
              </button>
            ) : (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-lime-400/15 text-lime-300 border border-lime-400/30">
                LIVE
              </span>
            )}

            <button
              type="button"
              onClick={() => setIsClockRunning(!isClockRunning)}
              title={isClockRunning ? 'Pause clock' : 'Resume clock'}
              className="p-0.5 text-emerald-300 hover:text-white"
            >
              {isClockRunning ? <Pause className="w-3 h-3 text-lime-400" /> : <Play className="w-3 h-3 text-amber-300" />}
            </button>

            <input
              type="time"
              value={currentHHMM}
              onChange={(e) => e.target.value && setManualTime(e.target.value)}
              className="bg-forest-900 border border-emerald-500/20 text-[11px] text-emerald-100 px-1.5 py-0.5 rounded-lg focus:outline-none cursor-pointer"
              title="Simulate custom time"
            />

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsPresetsOpen(!isPresetsOpen)}
                className="flex items-center gap-1 text-[11px] font-semibold bg-forest-800/80 hover:bg-forest-700 text-lime-300 px-2 py-1 rounded-lg border border-lime-400/25 transition-colors"
              >
                <Sliders className="w-3 h-3" />
                <span>Presets</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isPresetsOpen ? 'rotate-180' : ''}`} />
              </button>

              {isPresetsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsPresetsOpen(false)} />
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl glass-panel py-2 z-50">
                    <div className="px-3 py-1 text-[10px] font-bold text-lime-400 uppercase tracking-wider border-b border-emerald-500/15 mb-1">
                      Demo Time Scenarios
                    </div>
                    {presets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setTimePreset(preset.time);
                          setIsPresetsOpen(false);
                        }}
                        className="w-full text-left px-3 py-1.5 text-xs hover:bg-lime-400/10 transition-colors flex items-center justify-between"
                      >
                        <span className="font-mono font-bold text-white">{preset.label}</span>
                        <span className="text-[11px] text-emerald-200/65">{preset.desc}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={resetDemo}
              title="Reset simulated demo data"
              className="p-1 text-emerald-200/60 hover:text-rose-400 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Desktop Sound, Notifications & Avatar */}
          <div className="hidden xl:flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
              className="p-2 rounded-xl bg-forest-950/75 hover:bg-forest-800 border border-emerald-500/20 transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-lime-400" /> : <VolumeX className="w-4 h-4 text-emerald-300/40" />}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2 rounded-xl bg-forest-950/75 hover:bg-forest-800 border border-emerald-500/20 text-emerald-100 transition-colors"
              >
                <Bell className="w-4 h-4 text-emerald-300" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-lime-400 animate-ping" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-lime-400" />
              </button>

              {isNotifOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsNotifOpen(false)} />
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl glass-panel p-4 z-50 space-y-2.5 text-xs">
                    <div className="font-bold text-lime-300 uppercase tracking-wider text-[10px]">
                      Live Kitchen Alerts
                    </div>
                    <div className="p-2.5 rounded-xl bg-forest-950/80 border border-emerald-500/15">
                      <div className="font-semibold text-white">{countdownInfo.title}</div>
                      <div className="text-emerald-200/70 text-[11px] mt-0.5">
                        Closes at {countdownInfo.cutoffTime} ({countdownInfo.remainingText} left)
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-forest-950/80 border border-emerald-500/15">
                      <div className="font-semibold text-lime-300">Advance Menu Unlocked</div>
                      <div className="text-emerald-200/70 text-[11px] mt-0.5">
                        Wed–Sun meals are open for early YES/NO selection!
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-lime-400 to-emerald-500 text-forest-950 font-extrabold text-xs flex items-center justify-center shadow-glow-emerald">
              {initials}
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
