'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ResponsiveCarouselProps {
  children: React.ReactNode;
  desktopGridClass: string;
  arrowVariant?: 'light' | 'dark';
  itemWidthClass?: string;
}

/**
 * Renders a touch-scrollable horizontal snap carousel with Left/Right arrow buttons
 * on mobile/tablet, and seamlessly switches to a clean CSS Grid on desktop.
 */
export default function ResponsiveCarousel({
  children,
  desktopGridClass,
  arrowVariant = 'light',
  itemWidthClass = 'w-[82vw] sm:w-[46vw]',
}: ResponsiveCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.78);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const arrowBtnStyle =
    arrowVariant === 'dark'
      ? 'bg-white/15 border border-white/25 text-white hover:bg-white/25'
      : 'bg-white/90 border border-[#E6DCFF] text-[#14132F] hover:border-[#7135F5] hover:text-[#7135F5] shadow-md';

  return (
    <div className="relative">
      {/* Mobile/Tablet Left & Right Arrow Controls */}
      <div className="flex lg:hidden items-center justify-end gap-2 mb-3">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll left"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${arrowBtnStyle}`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Scroll right"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${arrowBtnStyle}`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Snap Track on Mobile/Tablet -> Grid on Desktop */}
      <div
        ref={trackRef}
        className={`flex lg:grid gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 ${desktopGridClass}`}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {React.Children.map(children, (child) => (
          <div className={`shrink-0 snap-start lg:w-auto lg:shrink ${itemWidthClass}`}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
