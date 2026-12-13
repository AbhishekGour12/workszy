'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Flame, ArrowRight } from 'lucide-react';
import type { Opportunity } from '@/types';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import OpportunityListingCard from './OpportunityListingCard';
import OpportunityFilters, { type ListingFilterKey } from './OpportunityFilters';
import ResponsiveCarousel from './ResponsiveCarousel';

interface LatestOpportunitiesProps {
  opportunities: Opportunity[];
}

export default function LatestOpportunities({ opportunities }: LatestOpportunitiesProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [filter, setFilter] = useState<ListingFilterKey>('ALL');
  const [savedMap, setSavedMap] = useState<Record<string, boolean>>({});

  const filtered = opportunities
    .filter((o) => {
      if (filter === 'ALL') return true;
      if (filter === 'FREELANCE') return o.opportunityType === 'FREELANCE' || o.opportunityType === 'PROJECT';
      return o.opportunityType === filter;
    })
    .slice(0, 3);

  const handleToggleSave = async (oppId: string) => {
    if (!user) {
      router.push('/login');
      return;
    }
    try {
      const res = await apiFetch<{ success: boolean; saved: boolean }>(`/opportunities/${oppId}/save`, {
        method: 'POST',
      });
      setSavedMap((prev) => ({ ...prev, [oppId]: res.saved }));
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col justify-between space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-[#E6DCFF] text-[#6735E8] text-xs font-bold shadow-sm mb-2">
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Latest Opportunities</span>
          </span>
          <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#14132F] leading-tight">
            Explore Latest Jobs &amp;{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(90deg, #A56AFF, #6338FF, #7AABFF)' }}
            >
              Projects
            </span>
          </h2>
          <p className="text-[13px] text-[#656783] mt-1">
            Discover trending opportunities tailored to your skills.
          </p>
        </div>

        <Link
          href="/opportunities"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#6735E8] hover:underline shrink-0 mt-1"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <OpportunityFilters active={filter} onChange={setFilter} />

      <ResponsiveCarousel desktopGridClass="lg:grid-cols-3" itemWidthClass="w-[78vw] sm:w-[44vw]">
        {filtered.map((item, idx) => (
          <OpportunityListingCard
            key={item.id}
            item={item}
            isSaved={savedMap[item.id] ?? item.isSaved}
            onToggleSave={handleToggleSave}
            index={idx}
          />
        ))}
      </ResponsiveCarousel>
    </div>
  );
}
