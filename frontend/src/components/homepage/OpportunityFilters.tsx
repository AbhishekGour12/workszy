'use client';

import React from 'react';

export type ListingFilterKey = 'ALL' | 'JOB' | 'FREELANCE' | 'INTERNSHIP';

const LISTING_FILTERS: { key: ListingFilterKey; label: string }[] = [
  { key: 'ALL', label: 'All' },
  { key: 'JOB', label: 'Jobs' },
  { key: 'FREELANCE', label: 'Freelance Projects' },
  { key: 'INTERNSHIP', label: 'Internships' },
];

interface OpportunityFiltersProps {
  active: ListingFilterKey;
  onChange: (key: ListingFilterKey) => void;
}

export default function OpportunityFilters({ active, onChange }: OpportunityFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {LISTING_FILTERS.map((f) => {
        const isActive = active === f.key;
        return (
          <button
            key={f.key}
            type="button"
            onClick={() => onChange(f.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              isActive
                ? 'bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white shadow-md shadow-[#7135F5]/30'
                : 'bg-white/75 backdrop-blur-md border border-[#E6DCFF] text-[#656783] hover:border-[#8A45FF] hover:text-[#14132F]'
            }`}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
