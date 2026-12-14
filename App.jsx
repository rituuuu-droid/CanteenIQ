import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import IntroSplash from './components/IntroSplash';
import LoginScreen from './components/LoginScreen';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import { motion, AnimatePresence } from 'framer-motion';

function AppContent() {
  const { user, role, setRole, soundEnabled, toggleSound } = useApp();
  const [showIntro, setShowIntro] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (showIntro) {
    return (
      <IntroSplash
        onComplete={() => setShowIntro(false)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-forest-950 text-emerald-50 font-sans selection:bg-lime-400 selection:text-forest-950 pb-20 lg:pb-0">
      <div className="flex-1 max-w-[1520px] w-full mx-auto px-3 sm:px-5 lg:px-6 py-4 sm:py-5 flex gap-6">
        {/* Left Navigation Sidebar */}
        <Sidebar
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
          onReplayIntro={() => setShowIntro(true)}
        />

        {/* Right Workspace: Top Bar + Active Dashboard */}
        <div className="flex-1 min-w-0 flex flex-col">
          <Header onOpenMobileNav={() => setMobileNavOpen(true)} />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              {role !== 'admin' ? (
                <motion.div
                  key={role}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <StudentDashboard />
                </motion.div>
              ) : (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <AdminDashboard />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Footer */}
          <footer className="mt-10 pt-5 pb-3 border-t border-emerald-500/15 text-xs text-emerald-200/60 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
              <span className="font-semibold text-emerald-100/80">
                CanteenIQ • Mojo Cafeteria (JAIN FET) Zero-Waste Food Tech
              </span>
            </div>

            <div className="flex items-center gap-4 text-[11px]">
              <span>Linear Programming & Simplex Engine</span>
              <span>•</span>
              <button
                type="button"
                onClick={() => setShowIntro(true)}
                className="text-lime-300 hover:underline font-semibold"
              >
                Replay Intro
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setRole(role === 'admin' ? 'student' : 'admin')}
                className="text-emerald-300 hover:underline font-semibold"
              >
                Switch to {role === 'admin' ? 'Student' : 'Canteen Admin'}
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
