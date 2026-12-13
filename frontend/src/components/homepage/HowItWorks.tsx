'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function SearchGlass3D() {
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16 mx-auto drop-shadow-[0_10px_18px_rgba(113,53,245,0.3)]">
      <defs>
        <linearGradient id="sgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#73C7FF" />
          <stop offset="100%" stopColor="#5720DC" />
        </linearGradient>
      </defs>
      <circle cx="27" cy="27" r="15" fill="rgba(115,199,255,0.22)" stroke="url(#sgGrad)" strokeWidth="5" />
      <line x1="38" y1="38" x2="53" y2="53" stroke="#5720DC" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function WalletStep3D() {
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16 mx-auto drop-shadow-[0_10px_18px_rgba(113,53,245,0.35)]">
      <defs>
        <linearGradient id="wsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A45FF" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <rect x="9" y="18" width="42" height="30" rx="8" fill="url(#wsGrad)" />
      <rect x="37" y="28" width="16" height="11" rx="4" fill="#5720DC" stroke="#E6DCFF" strokeWidth="1.5" />
      <circle cx="43" cy="33.5" r="2.2" fill="#FFC95C" />
    </svg>
  );
}

function RocketStep3D() {
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16 mx-auto drop-shadow-[0_10px_18px_rgba(113,53,245,0.35)]">
      <defs>
        <linearGradient id="rkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A56AFF" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <path d="M48 14c-11 0-21 7-26 17l11 11c10-5 17-15 17-26l-2-2z" fill="url(#rkGrad)" />
      <circle cx="38" cy="26" r="4.5" fill="#E9F0FF" />
      <path d="M22 31l-8 3 5 6M33 42l-3 8-6-5" fill="#7135F5" />
      <path d="M17 45l-6 8 8-6" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const STEPS = [
  { step: '1', title: 'Discover Opportunities', desc: 'Browse jobs, internships and projects.', Icon: SearchGlass3D },
  { step: '2', title: 'Unlock with Credits', desc: 'Use your wallet points to get contact details.', Icon: WalletStep3D },
  { step: '3', title: 'Connect & Apply', desc: 'Reach out and grab your dream opportunity.', Icon: RocketStep3D },
];

export default function HowItWorks() {
  return (
    <section
      className="relative py-14 sm:py-16 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 20% 45%, rgba(165, 106, 255, 0.24) 0%, transparent 50%), radial-gradient(circle at 82% 55%, rgba(115, 199, 255, 0.25) 0%, transparent 50%), linear-gradient(180deg, #E8E4FF 0%, #F7F6FF 50%, #E2EAFF 100%)',
      }}
    >
      {/* Sweeping Curved Lines */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full opacity-50" viewBox="0 0 1200 420" fill="none" preserveAspectRatio="none">
        <path d="M-80 280 C 280 120, 820 360, 1280 140" stroke="rgba(138, 69, 255, 0.24)" strokeWidth="2" />
        <path d="M-80 90 C 350 220, 760 40, 1280 240" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2.5" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#14132F] font-extrabold text-2xl sm:text-[28px]">
            <span className="w-1 h-6 rounded-full bg-[#7135F5]" />
            <h2>How Workora Works?</h2>
          </div>
          <p className="text-[13px] sm:text-[14px] text-[#656783] mt-1.5">
            Get started in just 3 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-6 items-stretch relative">
          {STEPS.map((s, idx) => {
            const Icon = s.Icon;
            return (
              <div key={s.step} className="relative flex items-center h-full">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="w-full h-full relative bg-white/65 backdrop-blur-2xl rounded-[24px] border border-white/95 p-6 sm:p-7 pt-9 text-center shadow-[0_14px_38px_-12px_rgba(113,53,245,0.14),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:-translate-y-1.5 hover:bg-white/80 hover:border-[#8A45FF]/50 transition-all duration-300"
                >
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-gradient-to-br from-[#8A45FF] to-[#5720DC] text-white text-xs font-extrabold flex items-center justify-center shadow-md">
                    {s.step}
                  </span>
                  <div className="mb-3">
                    <Icon />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#14132F]">{s.title}</h3>
                  <p className="text-[12px] sm:text-[13px] text-[#656783] mt-1.5 leading-relaxed">{s.desc}</p>
                </motion.div>

                {idx < STEPS.length - 1 && (
                  <ArrowRight className="hidden md:block w-5 h-5 text-[#7135F5] shrink-0 -mr-3 ml-1 z-20" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
