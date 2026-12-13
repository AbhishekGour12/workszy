'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';

export default function CreditsPromotion() {
  return (
    <div
      className="h-full rounded-[30px] border border-[#8A45FF]/35 p-7 text-white relative overflow-hidden shadow-[0_24px_60px_-15px_rgba(113,53,245,0.45)] flex flex-col justify-between min-h-[285px]"
      style={{
        background: 'linear-gradient(135deg, #100B35 0%, #21106B 50%, #120C3F 100%)',
      }}
    >
      {/* Ambient Violet & Blue Radial Lighting */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-60 h-60 rounded-full bg-[#7135F5]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-8 w-48 h-48 rounded-full bg-[#73C7FF]/22 blur-3xl" />

      <div className="relative z-10 max-w-[260px] space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-[#C6C4DF]">
          <Lock className="w-3 h-3 text-[#B49AFF]" />
          <span>Unlock More Opportunities</span>
        </div>

        <h3 className="text-2xl font-extrabold leading-snug text-white">
          Get Started with <br />
          Workora Credits
        </h3>

        <p className="text-xs text-[#C6C4DF] leading-relaxed">
          Unlock client details and apply for jobs using your wallet credits.
        </p>

        <div className="pt-2">
          <Link
            href="/dashboard/wallet"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white text-xs font-bold shadow-[0_8px_24px_rgba(113,53,245,0.55)] hover:opacity-95 transition-opacity"
          >
            <span>Buy Credits</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Glossy 3D Purple Wallet + Floating Golden Coins + Glowing Ring */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none relative mx-auto mt-4 sm:mt-0 sm:mx-0 sm:absolute sm:right-4 sm:bottom-3 w-36 h-36 sm:w-48 sm:h-48"
      >
        <svg viewBox="0 0 190 190" className="w-full h-full drop-shadow-[0_18px_35px_rgba(113,53,245,0.55)]">
          <defs>
            <linearGradient id="promoWalletGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B49AFF" />
              <stop offset="55%" stopColor="#7135F5" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
            <linearGradient id="promoCoinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFC95C" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>

          {/* Glowing Ring Underneath */}
          <ellipse cx="88" cy="154" rx="64" ry="12" stroke="#8A45FF" strokeWidth="2.5" fill="rgba(113,53,245,0.2)" />

          {/* Floating Golden Credit Coins */}
          <circle cx="140" cy="34" r="14" fill="url(#promoCoinGrad)" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="164" cy="66" r="11" fill="url(#promoCoinGrad)" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="154" cy="102" r="9" fill="url(#promoCoinGrad)" stroke="#FEF08A" strokeWidth="2" />

          {/* Glossy Purple Digital Wallet */}
          <rect x="24" y="64" width="110" height="84" rx="20" fill="url(#promoWalletGrad)" stroke="#F0ECFF" strokeWidth="1.4" />
          <rect x="96" y="92" width="44" height="28" rx="9" fill="#5720DC" stroke="#F0ECFF" strokeWidth="1.4" />
          <circle cx="112" cy="106" r="4.5" fill="#FFC95C" />

          {/* Workora W Branding on Wallet */}
          <path
            d="M44 98l7 16 7-11 7 11 7-16"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.92"
          />
        </svg>
      </motion.div>
    </div>
  );
}
