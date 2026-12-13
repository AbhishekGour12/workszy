'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, Zap, Star } from 'lucide-react';

interface StatItem {
  label: string;
  value: string;
}

export default function StatisticsStrip({ stats }: { stats: StatItem[] }) {
  const icons = [
    { Icon: Users, bg: 'bg-[#7135F5]/30 text-[#C6C4DF]' },
    { Icon: Briefcase, bg: 'bg-[#4338CA]/35 text-[#73C7FF]' },
    { Icon: Zap, bg: 'bg-[#FFC95C]/20 text-[#FFC95C]' },
    { Icon: Star, bg: 'bg-[#FFC95C]/20 text-[#FFC95C]' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative z-20 -mb-6 mt-6 rounded-[24px] bg-[#100A35]/75 backdrop-blur-2xl border border-[#8A45FF]/30 shadow-[0_20px_50px_rgba(8,9,29,0.45)] px-6 py-4 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-white/15"
    >
      {stats.map((item, idx) => {
        const { Icon, bg } = icons[idx % icons.length];
        return (
          <div key={item.label} className="flex items-center justify-center gap-3.5 px-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
              <Icon className={`w-5 h-5 ${idx === 3 || idx === 2 ? 'fill-[#FFC95C]' : ''}`} />
            </div>
            <div>
              <div className="text-xl font-extrabold text-white tracking-tight">{item.value}</div>
              <div className="text-[11px] font-medium text-[#C6C4DF]">{item.label}</div>
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}
