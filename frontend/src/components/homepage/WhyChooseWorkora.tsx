'use client';

import React from 'react';
import { motion } from 'framer-motion';

function Shield3D() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto drop-shadow-[0_8px_16px_rgba(113,53,245,0.35)]">
      <defs>
        <linearGradient id="shG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A56AFF" />
          <stop offset="100%" stopColor="#5720DC" />
        </linearGradient>
      </defs>
      <path d="M24 5L9 11v12c0 10 6.5 17.5 15 20 8.5-2.5 15-10 15-20V11L24 5z" fill="url(#shG)" />
      <path d="M17.5 24.5l4.5 4.5 9-9" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function Bolt3D() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto drop-shadow-[0_8px_16px_rgba(245,158,11,0.35)]">
      <defs>
        <linearGradient id="blG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <path d="M27 5L11 26h11l-3 17 18-22H26l1-16z" fill="url(#blG)" />
    </svg>
  );
}

function Wallet3DMini() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto drop-shadow-[0_8px_16px_rgba(113,53,245,0.35)]">
      <defs>
        <linearGradient id="wlG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A45FF" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <rect x="7" y="13" width="32" height="24" rx="6" fill="url(#wlG)" />
      <rect x="28" y="21" width="13" height="9" rx="3" fill="#5720DC" stroke="#E6DCFF" strokeWidth="1.2" />
      <circle cx="33" cy="25.5" r="1.8" fill="#FFC95C" />
    </svg>
  );
}

function Briefcase3DMini() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto drop-shadow-[0_8px_16px_rgba(113,53,245,0.35)]">
      <defs>
        <linearGradient id="brG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A45FF" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <path d="M18 14v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" stroke="#5720DC" strokeWidth="3" fill="none" />
      <rect x="7" y="14" width="34" height="24" rx="6" fill="url(#brG)" />
      <rect x="21" y="22" width="6" height="5" rx="1.5" fill="#FFC95C" />
    </svg>
  );
}

function Chart3DMini() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto drop-shadow-[0_8px_16px_rgba(113,53,245,0.3)]">
      <defs>
        <linearGradient id="chG" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A56AFF" />
          <stop offset="100%" stopColor="#5720DC" />
        </linearGradient>
      </defs>
      <rect x="10" y="24" width="7" height="15" rx="3" fill="url(#chG)" />
      <rect x="20.5" y="16" width="7" height="23" rx="3" fill="url(#chG)" />
      <rect x="31" y="9" width="7" height="30" rx="3" fill="url(#chG)" />
    </svg>
  );
}

function Lock3DMini() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto drop-shadow-[0_8px_16px_rgba(113,53,245,0.35)]">
      <defs>
        <linearGradient id="lkG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A56AFF" />
          <stop offset="100%" stopColor="#5720DC" />
        </linearGradient>
      </defs>
      <path d="M16 20v-5a8 8 0 0 1 16 0v5" stroke="#7135F5" strokeWidth="3.5" fill="none" />
      <rect x="10" y="19" width="28" height="22" rx="6" fill="url(#lkG)" />
      <circle cx="24" cy="29" r="2.8" fill="#fff" />
      <rect x="22.8" y="30" width="2.4" height="5" rx="1" fill="#fff" />
    </svg>
  );
}

const BENEFITS = [
  { title: 'Verified Opportunities', desc: '100% genuine jobs and projects', Icon: Shield3D },
  { title: 'Direct Client Connections', desc: 'Connect with clients instantly', Icon: Bolt3D },
  { title: 'Affordable Credit System', desc: 'Unlock details with flexible credits', Icon: Wallet3DMini },
  { title: 'Jobs & Freelance Projects', desc: 'From top companies and clients', Icon: Briefcase3DMini },
  { title: 'Easy-to-Use Dashboard', desc: 'Manage your profile, wallet & more', Icon: Chart3DMini },
  { title: 'Transparent Transactions', desc: 'Secure and reliable payments', Icon: Lock3DMini },
];

export default function WhyChooseWorkora() {
  return (
    <section
      className="relative py-14 sm:py-16 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 12% 18%, rgba(165, 106, 255, 0.32) 0%, transparent 45%), radial-gradient(circle at 88% 25%, rgba(115, 199, 255, 0.32) 0%, transparent 48%), linear-gradient(135deg, #D9D3FF 0%, #EFEFFF 48%, #DFEAFF 100%)',
      }}
    >
      {/* Sweeping Curved Silky Vector Lines */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full opacity-45" viewBox="0 0 1200 500" fill="none" preserveAspectRatio="none">
        <path d="M-100 120 C 260 20, 620 260, 1300 80" stroke="rgba(138, 69, 255, 0.25)" strokeWidth="2" />
        <path d="M-100 360 C 320 440, 780 180, 1300 340" stroke="rgba(255, 255, 255, 0.75)" strokeWidth="2.5" />
        <circle cx="1080" cy="90" r="180" stroke="rgba(138, 69, 255, 0.14)" strokeWidth="1.5" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-[34px] font-extrabold text-[#14132F]">
            Why Choose Workora?
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[#656783] mt-1.5">
            Everything you need to grow your career and freelance business.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {BENEFITS.map((b, idx) => {
            const Icon = b.Icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="h-full bg-white/55 backdrop-blur-2xl rounded-[22px] border border-white/90 p-6 text-center shadow-[0_14px_38px_-12px_rgba(113,53,245,0.14),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:-translate-y-1.5 hover:bg-white/75 hover:border-[#8A45FF]/45 transition-all duration-300"
              >
                <div className="mb-3">
                  <Icon />
                </div>
                <h3 className="text-[15px] font-bold text-[#14132F]">{b.title}</h3>
                <p className="text-[12px] text-[#656783] mt-1">{b.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
