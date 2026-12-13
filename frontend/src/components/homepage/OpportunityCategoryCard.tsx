'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, ArrowRight } from 'lucide-react';

export interface CategoryCardProps {
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
  icon: React.ReactNode;
  illustration: React.ReactNode;
  featured?: boolean;
  index?: number;
}

export default function OpportunityCategoryCard({
  title,
  description,
  buttonLabel,
  href,
  icon,
  illustration,
  featured = false,
  index = 0,
}: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
    >
      <Link
        href={href}
        className={`group relative flex flex-col justify-between rounded-[24px] p-5 min-h-[195px] overflow-hidden backdrop-blur-[22px] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] ${
          featured
            ? 'bg-white/[0.78] border-2 border-[#8A45FF]/45 shadow-[0_18px_45px_-12px_rgba(113,53,245,0.25)] hover:border-[#7135F5]'
            : 'bg-white/[0.72] border border-white/95 shadow-[0_14px_38px_-12px_rgba(20,19,47,0.08)] hover:border-[#8A45FF]/55 hover:shadow-[0_22px_48px_-12px_rgba(113,53,245,0.18)]'
        }`}
      >
        {/* Top Row: Icon + Bookmark */}
        <div className="flex items-center justify-between relative z-10">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-shadow group-hover:shadow-[0_0_18px_rgba(112,43,255,0.4)] ${
              featured
                ? 'bg-gradient-to-br from-[#702BFF] to-[#5419E8] text-white'
                : 'bg-[#EFEBFF] text-[#702BFF]'
            }`}
          >
            {icon}
          </div>
          <Bookmark className="w-4 h-4 text-[#686987]/60 group-hover:text-[#702BFF] transition-colors" />
        </div>

        {/* Copy */}
        <div className="mt-4 pr-20 relative z-10">
          <h3 className="text-[16px] font-bold text-[#11132F]">{title}</h3>
          <p className="text-[12px] text-[#686987] mt-1.5 leading-relaxed">{description}</p>
        </div>

        {/* Button */}
        <div className="mt-5 relative z-10">
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all ${
              featured
                ? 'bg-gradient-to-r from-[#702BFF] to-[#5419E8] text-white shadow-md shadow-[#702BFF]/25'
                : 'bg-white border border-[#EFEBFF] text-[#11132F] group-hover:border-[#702BFF] group-hover:text-[#702BFF]'
            }`}
          >
            <span>{buttonLabel}</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>

        {/* 3D Pedestal Illustration on Bottom Right */}
        <div className="pointer-events-none absolute -bottom-1 right-0 w-32 h-32 flex items-end justify-center group-hover:scale-105 transition-transform duration-300">
          {illustration}
        </div>
      </Link>
    </motion.div>
  );
}
