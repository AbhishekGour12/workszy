'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        background: 'linear-gradient(115deg, #08091D 0%, #0B1030 48%, #100A35 100%)',
      }}
    >
      {/* 1. Large electric purple glow behind the boy */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[4%] top-[6%] w-[620px] h-[520px] rounded-full blur-[95px]"
        style={{ background: 'radial-gradient(circle, rgba(110, 35, 255, 0.55) 0%, transparent 70%)' }}
      />

      {/* 2. Blue ambient glow on lower right */}
      <div
        className="absolute right-[-6%] bottom-[-10%] w-[560px] h-[420px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(40, 100, 255, 0.35) 0%, transparent 70%)' }}
      />

      {/* 3. Purple glow on upper right */}
      <div
        className="absolute right-[12%] top-[-15%] w-[480px] h-[380px] rounded-full blur-[100px]"
        style={{ background: 'radial-gradient(circle, rgba(135, 40, 255, 0.35) 0%, transparent 70%)' }}
      />

      {/* 4. Soft violet glow near bottom left */}
      <div
        className="absolute left-[-8%] bottom-[-12%] w-[520px] h-[360px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(105, 50, 255, 0.25) 0%, transparent 72%)' }}
      />

      {/* 5. Subtle dark vignette around edges */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 90% 85% at 50% 50%, transparent 55%, rgba(8, 9, 29, 0.65) 100%)',
        }}
      />

      {/* Subtle horizon transition glow */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#73C7FF]/12 via-[#7135F5]/10 to-transparent" />
    </div>
  );
}
