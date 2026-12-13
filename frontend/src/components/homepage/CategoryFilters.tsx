'use client';

import React from 'react';
import { LayoutGrid, Briefcase, Code2, GraduationCap, Globe } from 'lucide-react';

export type HeroFilterKey = 'ALL' | 'JOB' | 'FREELANCE' | 'INTERNSHIP' | 'REMOTE';

const PILLS: { key: HeroFilterKey; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'ALL', label: 'All', Icon: LayoutGrid },
  { key: 'JOB', label: 'Jobs', Icon: Briefcase },
  { key: 'FREELANCE', label: 'Freelance Projects', Icon: Code2 },
  { key: 'INTERNSHIP', label: 'Internships', Icon: GraduationCap },
  { key: 'REMOTE', label: 'Remote', Icon: Globe },
];

interface CategoryFiltersProps {
  activeFilter: HeroFilterKey;
  onSelect: (key: HeroFilterKey) => void;
}

export default function CategoryFilters({ activeFilter, onSelect }: CategoryFiltersProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
      {PILLS.map(({ key, label, Icon }) => {
        const isActive = activeFilter === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all ${
              isActive
                ? 'bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white shadow-[0_0_20px_rgba(113,53,245,0.6)] border border-transparent'
                : 'bg-white/[0.08] text-white/90 border border-white/15 hover:bg-white/15'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
