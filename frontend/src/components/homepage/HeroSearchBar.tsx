'use client';

import React from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';

interface HeroSearchBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  locationQuery: string;
  onLocationChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function HeroSearchBar({
  searchQuery,
  onSearchChange,
  locationQuery,
  onLocationChange,
  onSubmit,
}: HeroSearchBarProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl sm:rounded-full p-1.5 shadow-[0_14px_40px_rgba(112,43,255,0.28)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-[560px] focus-within:ring-2 focus-within:ring-[#8B4DFF] transition-all"
    >
      <div className="flex items-center gap-2.5 pl-4 flex-1 min-w-0">
        <Search className="w-4 h-4 text-[#686987] shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search jobs, projects, skills..."
          className="w-full py-2 text-[13px] text-[#11132F] placeholder:text-[#686987]/80 focus:outline-none bg-transparent"
        />
      </div>

      <div className="hidden sm:block w-px h-6 bg-slate-200 shrink-0" />

      <div className="flex items-center gap-1.5 px-3 shrink-0">
        <MapPin className="w-4 h-4 text-[#686987] shrink-0" />
        <select
          value={locationQuery}
          onChange={(e) => onLocationChange(e.target.value)}
          aria-label="Location"
          className="py-1.5 text-[13px] font-medium text-[#686987] bg-transparent focus:outline-none cursor-pointer"
        >
          <option value="">Location</option>
          <option value="Remote">Remote</option>
          <option value="Indore">Indore, India</option>
          <option value="Bengaluru">Bengaluru, India</option>
        </select>
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-1.5 px-6 h-[42px] rounded-xl sm:rounded-full bg-gradient-to-r from-[#8B4DFF] to-[#5419E8] text-white text-[13px] font-bold shadow-[0_6px_20px_rgba(112,43,255,0.45)] hover:opacity-95 transition-opacity shrink-0"
      >
        <span>Search</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </form>
  );
}
