'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Navbar from './Navbar';
import HeroBackground from './HeroBackground';
import HeroSearchBar from './HeroSearchBar';
import CategoryFilters, { type HeroFilterKey } from './CategoryFilters';
import HeroIllustration from './HeroIllustration';
import StatisticsStrip from './StatisticsStrip';

interface HeroSectionProps {
  stats: { label: string; value: string }[];
}

export default function HeroSection({ stats }: HeroSectionProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<HeroFilterKey>('ALL');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    const combinedQ = [searchQuery.trim(), locationQuery.trim()].filter(Boolean).join(' ');
    if (combinedQ) params.set('q', combinedQ);
    if (activeFilter !== 'ALL') params.set('type', activeFilter);
    router.push(`/opportunities?${params.toString()}`);
  };

  return (
    <section className="relative text-white pb-2">
      <HeroBackground />
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 lg:pt-7 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[48%] space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7135F5]/20 backdrop-blur-md border border-[#8A45FF]/40 text-xs font-semibold text-[#C6C4DF] shadow-[0_0_20px_rgba(113,53,245,0.3)]">
              <Sparkles className="w-3.5 h-3.5 text-[#FFC95C]" />
              <span>Your Next Opportunity Awaits</span>
            </div>

            <h1 className="text-[38px] sm:text-[48px] lg:text-[52px] font-extrabold tracking-[-0.025em] leading-[1.06] text-white">
              Find Jobs, Freelance <br />
              Projects &amp;{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(90deg, #A56AFF, #6338FF, #7AABFF)' }}
              >
                Grow Your
              </span>
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(90deg, #A56AFF, #6338FF, #7AABFF)' }}
              >
                Career
              </span>
            </h1>

            <p className="text-[15px] sm:text-[16px] text-[#D8D5ED] max-w-md leading-relaxed">
              Discover exciting job openings, freelance projects and internship opportunities. Turn your skills into success.
            </p>

            <HeroSearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              locationQuery={locationQuery}
              onLocationChange={setLocationQuery}
              onSubmit={handleSearchSubmit}
            />

            <CategoryFilters activeFilter={activeFilter} onSelect={setActiveFilter} />
          </motion.div>

          <div className="w-full lg:w-[52%]">
            <HeroIllustration />
          </div>
        </div>

        <StatisticsStrip stats={stats} />
      </div>
    </section>
  );
}
