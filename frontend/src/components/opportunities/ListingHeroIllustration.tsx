'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Briefcase, CheckCircle2, Image as ImageIcon } from 'lucide-react';

export default function ListingHeroIllustration({ isProjects }: { isProjects: boolean }) {
  return (
    <div className="relative w-full max-w-[460px] mx-auto h-[230px] sm:h-[260px] flex items-center justify-center select-none">
      {/* Radial Violet & Cyan Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(138, 69, 255, 0.55) 0%, rgba(115, 199, 255, 0.25) 55%, transparent 75%)',
        }}
      />

      {/* Glowing Elliptical Orbit Ring */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 460 260" fill="none">
        <ellipse
          cx="230"
          cy="205"
          rx="185"
          ry="34"
          stroke="rgba(165, 106, 255, 0.65)"
          strokeWidth="2"
        />
      </svg>

      {/* Floating Glass Preview Card (Top Left) */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-3 left-6 sm:left-10 z-20 px-3.5 py-2.5 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 shadow-xl flex items-center gap-2.5 -rotate-6"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#73C7FF] to-[#7135F5] flex items-center justify-center text-white">
          {isProjects ? <ImageIcon className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
        </div>
        <div className="text-[10px] font-bold text-white leading-tight">
          {isProjects ? 'UI & Web\nProjects' : 'Verified\nCompanies'}
        </div>
      </motion.div>

      {/* Floating 3D Code / Briefcase Badge (Top Right) */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 right-8 sm:right-12 z-30 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8A45FF] to-[#5720DC] border border-white/30 shadow-[0_12px_28px_rgba(113,53,245,0.5)] flex items-center justify-center text-white rotate-6"
      >
        {isProjects ? <Code2 className="w-6 h-6" /> : <Briefcase className="w-6 h-6" />}
      </motion.div>

      {/* Central Pedestal + Laptop / Briefcase + Plant + Workora Mug */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-[330px] sm:w-[370px] h-[220px]"
      >
        <svg viewBox="0 0 370 220" className="w-full h-full drop-shadow-[0_18px_35px_rgba(113,53,245,0.45)]">
          <defs>
            <linearGradient id="listPlat" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5720DC" />
              <stop offset="50%" stopColor="#8A45FF" />
              <stop offset="100%" stopColor="#73C7FF" />
            </linearGradient>
            <linearGradient id="listScr" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2D1B69" />
              <stop offset="100%" stopColor="#08091D" />
            </linearGradient>
          </defs>

          {/* Glowing Pedestal */}
          <ellipse cx="185" cy="182" rx="140" ry="18" fill="url(#listPlat)" opacity="0.85" />
          <ellipse cx="185" cy="182" rx="126" ry="13" fill="#100A35" />

          {/* Potted Plant on Left */}
          <path d="M74 148 L96 148 L92 175 L78 175 Z" fill="#E2E8F0" />
          <path d="M85 148 C75 128 65 136 74 148 Z" fill="#10B981" />
          <path d="M85 148 C88 122 100 128 90 148 Z" fill="#34D399" />

          {isProjects ? (
            <>
              {/* 3D Silver/Dark Developer Laptop */}
              <rect x="115" y="54" width="140" height="94" rx="10" fill="#171044" stroke="#8A45FF" strokeWidth="2.5" />
              <rect x="122" y="61" width="126" height="80" rx="6" fill="url(#listScr)" />
              <path d="M134 78 H182 M134 90 H210 M134 102 H194 M134 114 H172" stroke="#73C7FF" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
              <path d="M100 148 L270 148 L286 172 L84 172 Z" fill="#E2E8F0" />
              <rect x="165" y="156" width="40" height="8" rx="3" fill="#CBD5E1" />
            </>
          ) : (
            <>
              {/* 3D Glossy Violet Briefcase */}
              <path d="M158 76 V64 C158 58 163 54 169 54 H201 C207 54 212 58 212 64 V76" stroke="#A56AFF" strokeWidth="7" fill="none" />
              <rect x="118" y="74" width="134" height="94" rx="16" fill="#7135F5" stroke="#C4B5FD" strokeWidth="2" />
              <rect x="118" y="110" width="134" height="8" fill="#5720DC" />
              <rect x="174" y="104" width="22" height="18" rx="5" fill="#FFC95C" />
            </>
          )}

          {/* Purple Workora Mug on Book (Right) */}
          <rect x="272" y="166" width="44" height="10" rx="3" fill="#4338CA" />
          <rect x="278" y="138" width="28" height="28" rx="6" fill="#8A45FF" stroke="#E6DCFF" strokeWidth="1.5" />
          <path d="M306 144 C314 144 314 158 306 158" stroke="#E6DCFF" strokeWidth="2.5" fill="none" />
        </svg>
      </motion.div>
    </div>
  );
}
