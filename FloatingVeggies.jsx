import React from 'react';
import { motion } from 'framer-motion';

/**
 * FloatingVeggies: Organic, 3D-shaded botanical & vegetable decorations
 * (spinach, broccoli, avocado, crisp lettuce) floating around featured sections.
 */
export function SpinachLeaf({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <defs>
        <radialGradient id="spinachGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#064e3b" />
        </radialGradient>
      </defs>
      <path
        d="M16 64 C8 40, 22 14, 58 10 C68 38, 48 64, 16 64 Z"
        fill="url(#spinachGrad)"
      />
      <path d="M10 70 Q32 45 55 15" stroke="#bef264" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      <path d="M28 48 Q26 36 33 27" stroke="#a7f3d0" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      <path d="M36 40 Q46 37 54 29" stroke="#a7f3d0" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function BroccoliFloret({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <defs>
        <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bef264" />
          <stop offset="100%" stopColor="#4d7c0f" />
        </linearGradient>
        <radialGradient id="crownGrad" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="60%" stopColor="#059669" />
          <stop offset="100%" stopColor="#022c22" />
        </radialGradient>
      </defs>
      {/* Stem */}
      <path d="M33 44 L29 68 C29 72, 51 72, 51 68 L47 44 Z" fill="url(#stemGrad)" />
      {/* Florets */}
      <circle cx="24" cy="34" r="14" fill="url(#crownGrad)" />
      <circle cx="56" cy="34" r="14" fill="url(#crownGrad)" />
      <circle cx="40" cy="24" r="16" fill="url(#crownGrad)" />
      <circle cx="33" cy="38" r="12" fill="url(#crownGrad)" />
      <circle cx="48" cy="39" r="12" fill="url(#crownGrad)" />
      <circle cx="36" cy="18" r="4" fill="#a3e635" opacity="0.45" />
    </svg>
  );
}

export function AvocadoHalf({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <defs>
        <linearGradient id="avoSkin" x1="0%" y1="0%" r="100%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14532d" />
          <stop offset="100%" stopColor="#052e16" />
        </linearGradient>
        <radialGradient id="avoFlesh" cx="45%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#ecfccb" />
          <stop offset="65%" stopColor="#bef264" />
          <stop offset="100%" stopColor="#65a30d" />
        </radialGradient>
        <radialGradient id="avoPit" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="60%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>
      </defs>
      <path d="M40 8 C54 8, 64 30, 62 50 C60 66, 51 73, 40 73 C29 73, 20 66, 18 50 C16 30, 26 8, 40 8 Z" fill="url(#avoSkin)" />
      <path d="M40 12 C51 12, 59 31, 58 49 C56 62, 49 68, 40 68 C31 68, 24 62, 22 49 C21 31, 29 12, 40 12 Z" fill="url(#avoFlesh)" />
      <circle cx="40" cy="49" r="11" fill="url(#avoPit)" />
      <circle cx="36" cy="45" r="3" fill="#fef3c7" opacity="0.45" />
    </svg>
  );
}

export function LettuceWave({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      <defs>
        <radialGradient id="lettuceGrad" cx="30%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#d9f99d" />
          <stop offset="50%" stopColor="#65a30d" />
          <stop offset="100%" stopColor="#14532d" />
        </radialGradient>
      </defs>
      <path
        d="M15 48 C10 34, 18 22, 28 24 C32 13, 48 12, 54 22 C65 20, 72 34, 64 46 C68 58, 54 68, 42 64 C28 69, 14 60, 15 48 Z"
        fill="url(#lettuceGrad)"
      />
      <path d="M26 52 Q40 40 50 25" stroke="#ecfccb" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

export default function FloatingVeggies({ variant = 'hero' }) {
  return (
    <div className="pointer-events-none select-none overflow-hidden absolute inset-0 z-0">
      {/* Top-right Spinach */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [12, 22, 12] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute ${variant === 'hero' ? '-top-3 right-6 sm:right-12 w-14 sm:w-20' : 'top-6 right-4 w-12'} opacity-75 drop-shadow-[0_14px_20px_rgba(0,0,0,0.65)]`}
      >
        <SpinachLeaf className="w-full h-full" />
      </motion.div>

      {/* Bottom-right Avocado */}
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [-14, -6, -14] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className={`absolute ${variant === 'hero' ? '-bottom-4 right-20 sm:right-44 w-12 sm:w-16' : 'bottom-8 right-10 w-12'} opacity-70 drop-shadow-[0_14px_20px_rgba(0,0,0,0.65)]`}
      >
        <AvocadoHalf className="w-full h-full" />
      </motion.div>

      {/* Top-left Broccoli */}
      <motion.div
        animate={{ y: [0, 8, 0], rotate: [-10, -2, -10] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className={`absolute ${variant === 'hero' ? 'top-2 left-2 sm:left-6 w-11 sm:w-14' : 'top-16 left-4 w-10'} opacity-60 drop-shadow-[0_14px_20px_rgba(0,0,0,0.65)]`}
      >
        <BroccoliFloret className="w-full h-full" />
      </motion.div>

      {/* Mid-right Lettuce */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [5, -6, 5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        className="hidden md:block absolute top-1/2 -translate-y-1/2 right-2 w-14 opacity-50 drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]"
      >
        <LettuceWave className="w-full h-full" />
      </motion.div>
    </div>
  );
}
