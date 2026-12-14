import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveLogo from './LiveLogo';
import FloatingVeggies from './FloatingVeggies';
import { soundEngine } from '../utils/soundEngine';
import { Volume2, VolumeX, ArrowRight, Sparkles } from 'lucide-react';

/**
 * IntroSplash: Theatrical opening screen in Dark + Organic Food-Tech aesthetic
 * featuring CanteenIQ's live moving logo, floating veggies, and Web Audio chime.
 */
export default function IntroSplash({ onComplete, soundEnabled, onToggleSound }) {
  const [phase, setPhase] = useState('logo');
  const [audioPlayed, setAudioPlayed] = useState(false);
  const [autoProgress, setAutoProgress] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    const tryAutoSound = async () => {
      if (soundEnabled) {
        const played = await soundEngine.playIntroTransition();
        if (mounted && played) setAudioPlayed(true);
      }
    };
    tryAutoSound();

    const start = Date.now();
    const duration = 3200;
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setAutoProgress(pct);
      if (pct >= 100) {
        clearInterval(timerRef.current);
        handleEnter(false);
      }
    }, 30);

    return () => {
      mounted = false;
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleEnter = async (userClicked = true) => {
    if (phase === 'exiting') return;
    if (timerRef.current) clearInterval(timerRef.current);

    if (userClicked && soundEnabled && !audioPlayed) {
      await soundEngine.playIntroTransition();
      setAudioPlayed(true);
    } else if (userClicked && soundEnabled) {
      soundEngine.playSuccess();
    }

    setPhase('exiting');
    setTimeout(() => {
      onComplete();
    }, 650);
  };

  const handleSoundUnlockClick = async (e) => {
    e.stopPropagation();
    if (!soundEnabled) onToggleSound();
    const played = await soundEngine.playIntroTransition();
    if (played) setAudioPlayed(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="intro-splash"
        initial={{ opacity: 1 }}
        animate={phase === 'exiting' ? { opacity: 0, scale: 1.06, filter: 'blur(10px)' } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => handleEnter(true)}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-forest-950 overflow-hidden cursor-pointer select-none px-4"
      >
        <FloatingVeggies variant="hero" />

        {/* Organic Forest Ambient Glows */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], x: [0, 35, 0], y: [0, -25, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] rounded-full bg-emerald-600/20 blur-[120px] pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.1, 0.9, 1.1], x: [0, -35, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] rounded-full bg-lime-500/15 blur-[120px] pointer-events-none"
        />

        {/* Sound Control */}
        <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={handleSoundUnlockClick}
            className="glass-pill flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-emerald-100 hover:border-lime-400/50 transition-all"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-lime-400" />
                <span>{audioPlayed ? 'Sound Active' : 'Tap for Intro Sound'}</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-emerald-400/50" />
                <span>Muted</span>
              </>
            )}
          </button>
        </div>

        {/* Center Hero Logo */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center text-center max-w-lg"
        >
          <LiveLogo size="hero" showText={true} />

          {/* Audio Wave Visualizer */}
          <div className="flex items-center justify-center gap-1.5 h-8 mt-6">
            {[0.4, 0.85, 1, 0.65, 0.95, 0.5, 0.75, 0.45].map((heightRatio, idx) => (
              <motion.span
                key={idx}
                animate={{ scaleY: [0.3, heightRatio, 0.25, heightRatio * 0.8, 0.3] }}
                transition={{ duration: 1.1, repeat: Infinity, delay: idx * 0.08, ease: 'easeInOut' }}
                className="w-1 h-7 rounded-full bg-gradient-to-t from-emerald-500 to-lime-300 origin-center opacity-85"
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="text-sm text-emerald-100/80 mt-4 leading-relaxed"
          >
            Organic Campus Dining Intelligence powered by{' '}
            <span className="text-lime-300 font-semibold">Linear Programming</span>
          </motion.p>

          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.stopPropagation();
              handleEnter(true);
            }}
            className="mt-7 group flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-lime-400 via-emerald-400 to-emerald-500 text-forest-950 font-extrabold text-sm shadow-glow-lime transition-all"
          >
            <Sparkles className="w-4 h-4 text-forest-950" />
            <span>Enter CanteenIQ</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <div className="mt-6 w-56">
            <div className="h-1 w-full bg-forest-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-75"
                style={{ width: `${autoProgress}%` }}
              />
            </div>
            <p className="text-[11px] text-emerald-200/50 mt-2">
              Tap anywhere to enter with sound chime
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
