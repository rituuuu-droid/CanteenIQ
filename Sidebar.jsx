import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import LiveLogo from './LiveLogo';
import {
  LayoutDashboard,
  Utensils,
  History,
  QrCode,
  Leaf,
  Settings,
  LogOut,
  GraduationCap,
  Briefcase,
  BarChart3,
  Sparkles,
  X
} from 'lucide-react';

export default function Sidebar({ mobileOpen, onCloseMobile, onReplayIntro }) {
  const {
    user,
    logout,
    role,
    setRole,
    activeNav,
    setActiveNav
  } = useApp();

  const dinerNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'meals', label: 'My Meals', icon: Utensils },
    { id: 'history', label: 'Meal History', icon: History },
    { id: 'pass', label: 'Digital Meal Pass', icon: QrCode },
    { id: 'sustainability', label: 'Sustainability Stats', icon: Leaf },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const initials = (user?.name || 'RS')
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleNavClick = (id) => {
    setActiveNav(id);
    if (role === 'admin') {
      setRole(user?.role === 'faculty' ? 'faculty' : 'student');
    }
    if (onCloseMobile) onCloseMobile();
  };

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 glass-panel rounded-3xl">
      <div className="space-y-6">
        {/* Live Logo */}
        <div className="flex items-center justify-between px-1">
          <div className="cursor-pointer" onClick={() => handleNavClick('dashboard')}>
            <LiveLogo size="sm" showText={true} />
          </div>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg bg-forest-800 text-emerald-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Profile Card */}
        {user && (
          <div className="p-3 rounded-2xl bg-forest-950/70 border border-emerald-500/20 flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-lime-400 via-emerald-500 to-teal-600 flex items-center justify-center text-forest-950 font-extrabold text-sm shadow-glow-emerald">
                {initials}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-lime-400 border-2 border-forest-950" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">{user.name}</div>
              <div className="text-[11px] font-mono text-lime-300 truncate">{user.id}</div>
              <div className="text-[10px] text-emerald-300/70 truncate">
                {role === 'faculty'
                  ? user.department || 'Faculty Dining'
                  : role === 'admin'
                    ? 'Kitchen Manager'
                    : user.comboPref || 'Combo 1'}
              </div>
            </div>
          </div>
        )}

        {/* Primary Navigation Links */}
        <nav className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300/50">
            Menu & Intelligence
          </div>
          {dinerNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = role !== 'admin' && activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'text-forest-950 bg-gradient-to-r from-lime-400 to-emerald-400 shadow-glow-lime'
                    : 'text-emerald-100/75 hover:text-white hover:bg-forest-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-forest-950' : 'text-emerald-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick View Switcher (Student / Faculty / Admin) */}
        <div className="space-y-1.5 pt-2 border-t border-emerald-500/15">
          <div className="px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300/50">
            Switch Portal View
          </div>
          <div className="grid grid-cols-3 gap-1 bg-forest-950/80 p-1 rounded-xl border border-emerald-500/15">
            <button
              type="button"
              onClick={() => { setRole('student'); if (onCloseMobile) onCloseMobile(); }}
              className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                role === 'student'
                  ? 'bg-emerald-500/25 text-lime-300 border border-lime-400/30'
                  : 'text-emerald-200/60 hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 mb-0.5" />
              <span>Student</span>
            </button>
            <button
              type="button"
              onClick={() => { setRole('faculty'); if (onCloseMobile) onCloseMobile(); }}
              className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                role === 'faculty'
                  ? 'bg-sky-500/25 text-sky-300 border border-sky-400/30'
                  : 'text-emerald-200/60 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 mb-0.5" />
              <span>Faculty</span>
            </button>
            <button
              type="button"
              onClick={() => { setRole('admin'); if (onCloseMobile) onCloseMobile(); }}
              className={`flex flex-col items-center py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                role === 'admin'
                  ? 'bg-amber-500/25 text-amber-300 border border-amber-400/30'
                  : 'text-emerald-200/60 hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 mb-0.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="pt-4 border-t border-emerald-500/15 space-y-2 mt-4">
        <button
          type="button"
          onClick={onReplayIntro}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-forest-950/70 hover:bg-forest-800/80 border border-emerald-500/20 text-xs font-semibold text-lime-300 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Replay Logo Intro</span>
        </button>

        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-xs font-semibold text-rose-300 transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-5 h-[calc(100vh-2.5rem)]">
          {SidebarContent}
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="relative z-10 w-72 max-w-[85vw] h-full p-3"
            >
              {SidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden glass-panel border-t border-emerald-500/20 px-2 py-1.5 flex items-center justify-around">
        {dinerNavItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = role !== 'admin' && activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center px-2.5 py-1 rounded-xl text-[10px] font-semibold transition-all ${
                isActive ? 'text-lime-300 bg-lime-400/10' : 'text-emerald-200/60'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
