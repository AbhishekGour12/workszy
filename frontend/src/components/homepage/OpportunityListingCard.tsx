'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, MapPin, Clock } from 'lucide-react';
import type { Opportunity } from '@/types';

interface OpportunityListingCardProps {
  item: Opportunity;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  index: number;
}

export default function OpportunityListingCard({
  item,
  isSaved,
  onToggleSave,
  index,
}: OpportunityListingCardProps) {
  const typeLabel =
    item.opportunityType === 'FREELANCE' || item.opportunityType === 'PROJECT'
      ? 'Project'
      : item.opportunityType === 'INTERNSHIP'
      ? 'Internship'
      : 'Job';

  const badgeStyle =
    typeLabel === 'Project'
      ? 'bg-[#E9F0FF] text-[#4338CA]'
      : typeLabel === 'Internship'
      ? 'bg-orange-50 text-orange-700'
      : 'bg-[#E6DCFF] text-[#6735E8]';

  const avatarStyle =
    typeLabel === 'Job'
      ? 'bg-[#14132F] text-white'
      : typeLabel === 'Project'
      ? 'bg-emerald-100 text-emerald-700'
      : 'bg-gradient-to-br from-orange-400 to-rose-500 text-white';

  const postedDays = item.createdAt
    ? Math.max(1, Math.floor((Date.now() - new Date(item.createdAt).getTime()) / 86400000))
    : 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="h-full bg-white/80 backdrop-blur-xl rounded-[20px] border border-[#E6DCFF] p-4 shadow-[0_12px_32px_-12px_rgba(20,19,47,0.08)] hover:-translate-y-1 hover:border-[#8A45FF]/60 hover:shadow-[0_20px_42px_-12px_rgba(113,53,245,0.18)] transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badgeStyle}`}>
            {typeLabel}
          </span>
          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            aria-label="Bookmark opportunity"
            className="p-1 rounded-lg text-[#656783] hover:text-[#7135F5] transition-colors"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#7135F5] text-[#7135F5]' : ''}`} />
          </button>
        </div>

        <div className="flex items-start gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 ${avatarStyle}`}
          >
            {(item.publicCompanyName || item.title).slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <Link
              href={`/opportunities/${item.id}`}
              className="text-[14px] font-bold text-[#14132F] hover:text-[#7135F5] transition-colors line-clamp-1 block"
            >
              {item.title}
            </Link>
            <p className="text-[11px] text-[#656783] truncate">
              {item.publicCompanyName || 'Freelance Project'}
            </p>
          </div>
        </div>

        <div className="mt-3 space-y-1 text-[11px]">
          <div className="font-bold text-[#14132F]">
            {item.compensationText || 'Competitive'}
          </div>
          {item.location && (
            <div className="flex items-center gap-1 text-[#656783]">
              <MapPin className="w-3 h-3 text-[#7135F5] shrink-0" />
              <span className="truncate">{item.location}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#F0ECFF] flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[10px] text-[#656783]">
          <Clock className="w-3 h-3" />
          {postedDays} {postedDays === 1 ? 'day' : 'days'} ago
        </span>
        <Link
          href={`/opportunities/${item.id}`}
          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-colors ${
            ['FREELANCE', 'PROJECT'].includes(item.opportunityType)
              ? 'bg-[#E6DCFF] text-[#6735E8] hover:bg-[#7135F5] hover:text-white'
              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white'
          }`}
        >
          {['FREELANCE', 'PROJECT'].includes(item.opportunityType) ? `${item.unlockCost} pts` : 'Free Apply'}
        </Link>
      </div>
    </motion.div>
  );
}
