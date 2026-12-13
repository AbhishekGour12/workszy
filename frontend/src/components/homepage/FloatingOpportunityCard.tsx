'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface FloatingOpportunityCardProps {
  icon: React.ReactNode;
  label: string;
  className?: string;
  duration?: number;
  yOffset?: number;
}

export default function FloatingOpportunityCard({
  icon,
  label,
  className = '',
  duration = 4.5,
  yOffset = 9,
}: FloatingOpportunityCardProps) {
  return (
    <motion.div
      animate={{ y: [0, -yOffset, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={`px-3.5 py-2.5 rounded-2xl bg-white/[0.11] backdrop-blur-xl border border-white/20 shadow-[0_12px_32px_rgba(8,9,29,0.45)] flex items-center gap-2.5 ${className}`}
    >
      {icon}
      {label && (
        <span className="text-[11px] font-bold text-white leading-tight whitespace-pre-line">
          {label}
        </span>
      )}
    </motion.div>
  );
}
