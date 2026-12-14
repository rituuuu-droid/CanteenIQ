import React, { useState } from 'react';
import { motion } from 'framer-motion';
import LiveLogo from './LiveLogo';
import FloatingVeggies from './FloatingVeggies';
import { useApp } from '../context/AppContext';
import { CANTEEN_DATA } from '../data/mockData';
import { FOOD_IMAGES } from '../data/foodImages';
import {
  GraduationCap,
  BarChart3,
  Briefcase,
  User,
  KeyRound,
  Sparkles,
  ArrowRight,
  Globe,
  Utensils,
  ShieldCheck,
  Leaf,
  CheckCircle2,
  Building2
} from 'lucide-react';

/**
 * LoginScreen: Dark + Organic + Luxury Food-Tech portal for CanteenIQ (Mojo Cafeteria - JAIN FET)
 */
export default function LoginScreen() {
  const { login } = useApp();

  const [loginTab, setLoginTab] = useState('student');
  const [name, setName] = useState('Ritul Singh');
  const [userId, setUserId] = useState('24BTRCS042');
  const [comboPref, setComboPref] = useState('Combo 1 (Regular)');
  const [department, setDepartment] = useState('Mathematics & Operations Research');
  const [adminPin, setAdminPin] = useState('2026');
  const [error, setError] = useState('');

  const handleTabSwitch = (tab) => {
    setLoginTab(tab);
    setError('');
    if (tab === 'student') {
      setName('Ritul Singh');
      setUserId('24BTRCS042');
    } else if (tab === 'faculty') {
      setName('Dr. Ananya Rao');
      setUserId('FAC-JFET-108');
    } else {
      setName('Chef Rajesh Sharma');
      setUserId('MOJO-MGR-01');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !userId.trim()) {
      setError('Please enter your name and campus ID.');
      return;
    }

    if (loginTab === 'admin' && adminPin.trim() !== '2026' && adminPin.trim() !== '1234') {
      setError('Invalid Manager PIN (Hint: use 2026).');
      return;
    }

    login({
      name: name.trim(),
      id: userId.trim().toUpperCase(),
      role: loginTab,
      comboPref: loginTab === 'student' ? comboPref : loginTab === 'faculty' ? department : 'Manager',
      department: loginTab === 'faculty' ? department : undefined,
      cafeteria: CANTEEN_DATA.cafeteriaName,
      loggedInAt: new Date().toLocaleTimeString()
    });
  };

  const quickDemoLogin = (presetRole, presetCombo = 'Combo 1 (Regular)') => {
    if (presetRole === 'student') {
      login({
        name: presetCombo === 'Combo 2 (Intl)' ? 'Alex Rivera' : 'Ritul Singh',
        id: presetCombo === 'Combo 2 (Intl)' ? '24BTRINT19' : '24BTRCS042',
        role: 'student',
        comboPref: presetCombo,
        cafeteria: CANTEEN_DATA.cafeteriaName
      });
    } else if (presetRole === 'faculty') {
      login({
        name: 'Dr. Ananya Rao',
        id: 'FAC-JFET-108',
        role: 'faculty',
        comboPref: 'Mathematics & OR',
        department: 'Mathematics & OR',
        cafeteria: CANTEEN_DATA.cafeteriaName
      });
    } else {
      login({
        name: 'Chef Rajesh Sharma',
        id: 'MOJO-MGR-01',
        role: 'admin',
        comboPref: 'Manager',
        cafeteria: CANTEEN_DATA.cafeteriaName
      });
    }
  };

  const foodShowcase = [
    { title: 'Breakfast Combo', subtitle: 'Idli • Vada • Dosa • Pongal', img: FOOD_IMAGES.breakfastIdli, badge: '07:30 AM Cutoff' },
    { title: 'Lunch Combo 1 & 2', subtitle: 'Thali • Biryani • Manchurian', img: FOOD_IMAGES.lunchThali, badge: '09:30 AM Cutoff' },
    { title: 'Evening Snacks', subtitle: 'Samosa • Maggi • Bhel • Chai', img: FOOD_IMAGES.snacksImg, badge: '03:30 PM Cutoff' },
    { title: 'Homestyle Dinner', subtitle: 'Paneer • Chole • Dal Makhni', img: FOOD_IMAGES.dinnerImg, badge: '05:00 PM Cutoff' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-forest-950 text-emerald-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 relative overflow-hidden"
    >
      <FloatingVeggies variant="hero" />

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        {/* Left: Organic Luxury Brand + Food Showcase */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="flex items-center justify-between">
            <LiveLogo size="md" showText={true} />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full glass-pill text-lime-300">
              <Leaf className="w-3.5 h-3.5 text-lime-400" />
              JAIN FET • Zero Waste Tech
            </span>
          </div>

          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
              Mindful Dining for{' '}
              <span className="bg-gradient-to-r from-lime-300 via-emerald-300 to-teal-300 bg-clip-text text-transparent">
                Mojo Cafeteria
              </span>
            </h1>
            <p className="text-sm text-emerald-100/70 mt-3 max-w-xl leading-relaxed">
              Students & Faculty choose <b className="text-lime-300">YES</b> or <b className="text-rose-300">NO</b> across all 7 rotating days. Every confirmed thali feeds our Linear Programming kitchen engine to eliminate excess prep.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {foodShowcase.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.08 }}
                whileHover={{ y: -4, scale: 1.015 }}
                className="group relative h-36 sm:h-44 rounded-3xl overflow-hidden border border-emerald-500/20 bg-forest-900 shadow-glass"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-transparent" />
                <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full glass-pill text-lime-300">
                  {card.badge}
                </span>
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <div className="text-sm font-bold text-white leading-tight">{card.title}</div>
                  <div className="text-[11px] text-emerald-100/75 truncate mt-0.5">{card.subtitle}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Translucent Glassmorphic Login Card */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="glass-panel rounded-[28px] p-6 sm:p-7">
            <div className="mb-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Campus Portal Access
              </div>
              <h2 className="text-2xl font-bold text-white mt-1">Sign in to CanteenIQ</h2>
              <p className="text-xs text-emerald-100/60 mt-0.5">
                Student, Faculty, or Canteen Manager access for Mojo Cafeteria.
              </p>
            </div>

            {/* 3-Way Role Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-forest-950/85 border border-emerald-500/15 mb-5">
              <button
                type="button"
                onClick={() => handleTabSwitch('student')}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  loginTab === 'student'
                    ? 'bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 shadow-glow-lime'
                    : 'text-emerald-200/65 hover:text-white'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabSwitch('faculty')}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  loginTab === 'faculty'
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-forest-950 shadow-glow-emerald'
                    : 'text-emerald-200/65 hover:text-white'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Faculty</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabSwitch('admin')}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  loginTab === 'admin'
                    ? 'bg-gradient-to-r from-amber-400 to-lime-400 text-forest-950 shadow-md'
                    : 'text-emerald-200/65 hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-emerald-100/80 mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-emerald-400/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-forest-950/80 border border-emerald-500/20 text-sm text-white focus:outline-none focus:border-lime-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-100/80 mb-1.5">
                  {loginTab === 'student'
                    ? 'University USN / Student ID'
                    : loginTab === 'faculty'
                      ? 'Faculty Employee ID'
                      : 'Cafeteria Manager ID'}
                </label>
                <div className="relative">
                  <Utensils className="w-4 h-4 text-emerald-400/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-forest-950/80 border border-emerald-500/20 text-sm font-mono text-white focus:outline-none focus:border-lime-400 transition-colors"
                  />
                </div>
              </div>

              {loginTab === 'student' && (
                <div>
                  <label className="block text-xs font-semibold text-emerald-100/80 mb-1.5">
                    Mojo Cafeteria Meal Plan Track
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setComboPref('Combo 1 (Regular)')}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        comboPref === 'Combo 1 (Regular)'
                          ? 'bg-emerald-500/20 border-lime-400/50 text-lime-200'
                          : 'bg-forest-950/70 border-emerald-500/15 text-emerald-200/60 hover:border-emerald-500/35'
                      }`}
                    >
                      <div className="text-xs font-bold flex items-center justify-between">
                        <span>Combo 1</span>
                        {comboPref === 'Combo 1 (Regular)' && <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />}
                      </div>
                      <div className="text-[10px] opacity-80 mt-0.5">Regular Campus</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setComboPref('Combo 2 (Intl)')}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        comboPref === 'Combo 2 (Intl)'
                          ? 'bg-lime-500/15 border-lime-400/50 text-lime-200'
                          : 'bg-forest-950/70 border-emerald-500/15 text-emerald-200/60 hover:border-emerald-500/35'
                      }`}
                    >
                      <div className="text-xs font-bold flex items-center justify-between">
                        <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> Combo 2</span>
                        {comboPref === 'Combo 2 (Intl)' && <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />}
                      </div>
                      <div className="text-[10px] opacity-80 mt-0.5">International</div>
                    </button>
                  </div>
                </div>
              )}

              {loginTab === 'faculty' && (
                <div>
                  <label className="block text-xs font-semibold text-emerald-100/80 mb-1.5">
                    Academic Department (Faculty Dining)
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-emerald-400/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-forest-950/80 border border-emerald-500/20 text-sm text-white focus:outline-none focus:border-lime-400 transition-colors cursor-pointer"
                    >
                      <option value="Mathematics & Operations Research">Mathematics & Operations Research</option>
                      <option value="Computer Science & Engg (CSE)">Computer Science & Engg (CSE)</option>
                      <option value="Electronics & Comm (ECE)">Electronics & Comm (ECE)</option>
                      <option value="Mechanical & Aerospace">Mechanical & Aerospace</option>
                      <option value="Administration & Deanery">Administration & Deanery</option>
                    </select>
                  </div>
                </div>
              )}

              {loginTab === 'admin' && (
                <div>
                  <label className="block text-xs font-semibold text-emerald-100/80 mb-1.5">
                    Manager Access PIN <span className="text-emerald-300/50 font-normal">(Demo PIN: 2026)</span>
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-emerald-400/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={adminPin}
                      onChange={(e) => setAdminPin(e.target.value)}
                      placeholder="Enter PIN (2026)"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-forest-950/80 border border-emerald-500/20 text-sm font-mono text-white focus:outline-none focus:border-lime-400 transition-colors"
                    />
                  </div>
                </div>
              )}

              {error && (
                <div className="text-xs text-rose-300 bg-rose-500/15 border border-rose-500/30 rounded-xl px-3 py-2">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-2xl text-sm font-extrabold text-forest-950 bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-400 hover:brightness-110 flex items-center justify-center gap-2 shadow-glow-lime transition-all cursor-pointer"
              >
                <span>
                  Sign In as {loginTab === 'student' ? 'Student' : loginTab === 'faculty' ? 'Faculty' : 'Canteen Admin'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* 1-Click Demo Login Shortcuts */}
            <div className="mt-5 pt-4 border-t border-emerald-500/15">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200/50 mb-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-lime-400" /> Instant Demo Access
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => quickDemoLogin('student', 'Combo 1 (Regular)')}
                  className="py-1.5 px-2 rounded-xl bg-forest-950/75 hover:bg-emerald-500/20 border border-emerald-500/20 text-[11px] font-semibold text-emerald-100 hover:text-lime-300 transition-all"
                >
                  🎓 Student
                </button>
                <button
                  type="button"
                  onClick={() => quickDemoLogin('student', 'Combo 2 (Intl)')}
                  className="py-1.5 px-2 rounded-xl bg-forest-950/75 hover:bg-emerald-500/20 border border-emerald-500/20 text-[11px] font-semibold text-emerald-100 hover:text-lime-300 transition-all"
                >
                  🌍 Intl
                </button>
                <button
                  type="button"
                  onClick={() => quickDemoLogin('faculty')}
                  className="py-1.5 px-2 rounded-xl bg-forest-950/75 hover:bg-emerald-500/20 border border-emerald-500/20 text-[11px] font-semibold text-emerald-100 hover:text-lime-300 transition-all"
                >
                  👨‍🏫 Faculty
                </button>
                <button
                  type="button"
                  onClick={() => quickDemoLogin('admin')}
                  className="py-1.5 px-2 rounded-xl bg-forest-950/75 hover:bg-amber-500/20 border border-amber-500/25 text-[11px] font-semibold text-amber-200 hover:text-amber-300 transition-all"
                >
                  📊 Admin
                </button>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
