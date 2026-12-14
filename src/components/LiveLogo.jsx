import React from 'react';
import { motion } from 'framer-motion';

/**
 * LiveLogo: Animated vector emblem for CanteenIQ
 * Combines a rotating dashed orbital ring, floating steam wisps,
 * a modern cloche/leaf plate icon, and pulsing IQ node.
 */
export default function LiveLogo({ size = 'sm', showText = true, layoutId }) {
  const dimensions = {
    sm: { box: 'w-11 h-11', svg: 44, text: 'text-xl' },
    md: { box: 'w-16 h-16', svg: 64, text: 'text-2xl' },
    hero: { box: 'w-32 h-32', svg: 128, text: 'text-4xl sm:text-5xl' }
  }[size] || { box: 'w-11 h-11', svg: 44, text: 'text-xl' };

  return (
    <motion.div
      layoutId={layoutId}
      className={`inline-flex items-center ${size === 'hero' ? 'flex-col gap-4' : 'gap-3'} select-none`}
    >
      {/* Live Moving Animated Emblem */}
      <div className={`relative flex items-center justify-center ${dimensions.box}`}>
        {/* Ambient Pulsing Glow */}
        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            opacity: [0.35, 0.7, 0.35]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/40 via-teal-400/30 to-amber-400/40 blur-lg"
        />

        {/* Rotating Outer Orbit Ring */}
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <defs>
            <linearGradient id="ciq-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="url(#ciq-ring-grad)"
            strokeWidth="2.5"
            strokeDasharray="18 10 6 10"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Orbiting Spark Dot */}
          <circle cx="50" cy="4" r="3.5" fill="#fbbf24" />
        </motion.svg>

        {/* Counter-Rotating Inner Ring */}
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="50"
            cy="50"
            r="39"
            fill="none"
            stroke="#34d399"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.45"
          />
        </motion.svg>

        {/* Core Badge with Cloche, Leaf & Animated Steam */}
        <motion.div
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 w-[74%] h-[74%] rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 border border-emerald-400/40 shadow-xl flex items-center justify-center overflow-hidden"
        >
          <svg viewBox="0 0 64 64" className="w-[78%] h-[78%]">
            <defs>
              <linearGradient id="ciq-dome" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="ciq-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>

            {/* Animated Rising Steam Wisps */}
            <motion.path
              d="M23 19 C21 15, 25 12, 23 8"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={{ y: [2, -3, 2], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M32 17 C30 13, 34 10, 32 6"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={{ y: [3, -2, 3], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            />
            <motion.path
              d="M41 19 C39 15, 43 12, 41 8"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={{ y: [2, -3, 2], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            />

            {/* Cloche Dome */}
            <path
              d="M14 42 C14 29, 50 29, 50 42 Z"
              fill="url(#ciq-dome)"
            />
            {/* Cloche Handle */}
            <circle cx="32" cy="24" r="3" fill="#fbbf24" />
            {/* Plate Base */}
            <rect x="10" y="44" width="44" height="4.5" rx="2.25" fill="#e2e8f0" />

            {/* Eco Leaf Accent on Dome */}
            <motion.path
              d="M32 32 C38 30, 42 35, 39 40 C34 40, 31 36, 32 32 Z"
              fill="url(#ciq-leaf)"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Brand Wordmark */}
      {showText && (
        <div className={size === 'hero' ? 'text-center' : ''}>
          <div className="flex items-center justify-center gap-2">
            <span className={`${dimensions.text} font-extrabold tracking-tight text-white font-sans`}>
              Canteen<span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">IQ</span>
            </span>
            {size === 'sm' && (
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                LP-Engine
              </span>
            )}
          </div>
          {size === 'sm' && (
            <p className="text-xs text-slate-400 hidden sm:block">
              Mojo Cafeteria (JAIN FET) • Smart Waste & Cost Engine
            </p>
          )}
          {size === 'hero' && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-xs sm:text-sm uppercase tracking-[0.25em] text-emerald-300/90 font-semibold mt-1"
            >
              MOJO CAFETERIA • JAIN FET
            </motion.p>
          )}
        </div>
      )}
    </motion.div>
  );
}
