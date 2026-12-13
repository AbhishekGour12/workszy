'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Home, TrendingUp, Code2, GraduationCap, Rocket } from 'lucide-react';

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto h-[390px] sm:h-[430px] flex items-center justify-center select-none">
      {/* Radiant Cosmic Glows Behind Pedestal */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.88, 0.6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#6338F5]/45 via-[#8B5CF6]/35 to-[#38BDF8]/35 blur-3xl"
      />

      {/* Glowing Orbital Light Ring */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 500 420"
        fill="none"
      >
        <defs>
          <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6338F5" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <ellipse
          cx="260"
          cy="245"
          rx="215"
          ry="82"
          transform="rotate(-14 260 245)"
          stroke="url(#orbitGrad)"
          strokeWidth="2"
          strokeDasharray="6 4"
          opacity="0.7"
        />
      </svg>

      {/* Floating Glass Badge: Remote Jobs (Top Left) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-2 sm:left-4 z-20 px-3.5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2.5 -rotate-6"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#6338F5] flex items-center justify-center text-white">
          <Home className="w-4 h-4" />
        </div>
        <div className="text-[11px] font-bold text-white leading-tight">
          Remote<br />Jobs
        </div>
      </motion.div>

      {/* Floating Glass Badge: Growth Chart (Mid Left) */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-36 left-0 sm:left-2 z-20 px-3.5 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2 -rotate-3"
      >
        <TrendingUp className="w-6 h-6 text-[#93C5FD]" />
      </motion.div>

      {/* Floating 3D Rocket (Top Right) */}
      <motion.div
        animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2 right-10 sm:right-14 z-30"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 via-[#6338F5] to-indigo-600 shadow-xl shadow-rose-500/30 flex items-center justify-center text-white rotate-12 border border-white/30">
          <Rocket className="w-6 h-6" />
        </div>
      </motion.div>

      {/* Floating Glass Badge: Freelance Projects (Mid Right) */}
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-28 right-0 sm:right-1 z-20 px-3.5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2.5 rotate-3"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-400 to-[#6338F5] flex items-center justify-center text-white">
          <Code2 className="w-4 h-4" />
        </div>
        <div className="text-[11px] font-bold text-white leading-tight">
          Freelance<br />Projects
        </div>
      </motion.div>

      {/* Floating Glass Badge: Internships (Bottom Right) */}
      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 right-1 sm:right-3 z-20 px-3.5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2.5 rotate-2"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-400 to-purple-700 flex items-center justify-center text-white">
          <GraduationCap className="w-4 h-4" />
        </div>
        <div className="text-[11px] font-bold text-white">Internships</div>
      </motion.div>

      {/* Central 3D Stylized Boy with Glasses, Hoodie & Laptop on Glowing Pedestal */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-[330px] sm:w-[370px] h-[340px] flex items-end justify-center"
      >
        <svg viewBox="0 0 360 330" className="w-full h-full drop-shadow-[0_25px_45px_rgba(99,56,245,0.45)]">
          <defs>
            <linearGradient id="pedestalTop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4C1D95" />
              <stop offset="50%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="pedestalBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2E1065" />
              <stop offset="100%" stopColor="#0F0B29" />
            </linearGradient>
            <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2B2650" />
              <stop offset="100%" stopColor="#14112B" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FCD5B5" />
              <stop offset="100%" stopColor="#E6AE8C" />
            </linearGradient>
            <linearGradient id="laptopBack" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>

          {/* Glowing Pedestal */}
          <path d="M55 268 L305 268 L305 315 C305 326 249 334 180 334 C111 334 55 326 55 315 Z" fill="url(#pedestalBody)" />
          <ellipse cx="180" cy="268" rx="125" ry="24" fill="url(#pedestalTop)" />
          <ellipse cx="180" cy="268" rx="115" ry="18" fill="#1E1B4B" opacity="0.65" />

          {/* Small Potted Plant & Books on Left */}
          <rect x="65" y="255" width="32" height="7" rx="2" fill="#A78BFA" />
          <rect x="68" y="248" width="28" height="7" rx="2" fill="#6338F5" />
          <path d="M72 222 L92 222 L89 248 L75 248 Z" fill="#CBD5E1" />
          <path d="M82 222 C74 206 66 212 72 222 Z" fill="#10B981" />
          <path d="M82 222 C84 200 94 204 86 222 Z" fill="#34D399" />
          <path d="M82 222 C94 208 98 216 86 222 Z" fill="#059669" />

          {/* Cross-legged Jeans & Sneakers */}
          <path d="M112 248 C112 228 145 224 180 228 C215 224 248 228 248 248 C248 264 218 268 180 268 C142 268 112 264 112 248 Z" fill="#1E293B" />
          {/* Left & Right White Sneakers */}
          <ellipse cx="118" cy="256" rx="18" ry="10" fill="#F8FAFC" />
          <ellipse cx="242" cy="256" rx="18" ry="10" fill="#F8FAFC" />

          {/* Dark Hoodie Torso */}
          <path d="M134 150 C134 126 155 116 180 116 C205 116 226 126 226 150 L234 226 L126 226 Z" fill="url(#hoodieGrad)" />
          {/* Hoodie Collar */}
          <path d="M150 124 Q180 142 210 124" stroke="#6338F5" strokeWidth="3" fill="none" opacity="0.7" />

          {/* Neck & Head */}
          <rect x="171" y="102" width="18" height="18" rx="6" fill="url(#skinGrad)" />
          <circle cx="180" cy="78" r="30" fill="url(#skinGrad)" />

          {/* Stylish Dark Hair */}
          <path d="M148 74 C148 44 172 36 196 42 C214 46 218 66 210 78 C202 64 190 58 174 60 C162 62 154 68 148 74 Z" fill="#1E1B4B" />

          {/* Glasses */}
          <rect x="157" y="72" width="19" height="13" rx="4" stroke="#11152F" strokeWidth="2.5" fill="rgba(255,255,255,0.2)" />
          <rect x="184" y="72" width="19" height="13" rx="4" stroke="#11152F" strokeWidth="2.5" fill="rgba(255,255,255,0.2)" />
          <line x1="176" y1="78" x2="184" y2="78" stroke="#11152F" strokeWidth="2.5" />

          {/* Friendly Smile */}
          <path d="M172 93 Q180 99 188 93" stroke="#9A5B47" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Silver Laptop on Lap */}
          <path d="M132 162 L228 162 L222 222 L138 222 Z" fill="url(#laptopBack)" stroke="#F8FAFC" strokeWidth="1.5" />
          {/* Glowing Logo on Laptop Lid */}
          <circle cx="180" cy="192" r="7" fill="#6338F5" opacity="0.85" />
          {/* Hands typing */}
          <circle cx="136" cy="204" r="9" fill="url(#skinGrad)" />
          <circle cx="224" cy="204" r="9" fill="url(#skinGrad)" />
        </svg>
      </motion.div>
    </div>
  );
}
