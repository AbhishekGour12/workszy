'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';
import type { Testimonial } from '@/types';
import ResponsiveCarousel from './ResponsiveCarousel';

export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section
      className="py-14 relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 18% 40%, rgba(165, 106, 255, 0.2) 0%, transparent 50%), radial-gradient(circle at 85% 60%, rgba(115, 199, 255, 0.2) 0%, transparent 50%), linear-gradient(180deg, #EEE9FF 0%, #F8F7FF 100%)',
      }}
    >
      {/* Sweeping Curved Lines */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full opacity-45" viewBox="0 0 1200 400" fill="none" preserveAspectRatio="none">
        <path d="M-100 100 C 320 240, 780 40, 1300 200" stroke="rgba(138, 69, 255, 0.2)" strokeWidth="2" />
        <path d="M-100 320 C 360 190, 820 350, 1300 230" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="2.5" />
      </svg>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-[#7135F5]" />
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#14132F]">
                What Our Community Says
              </h2>
            </div>
            <p className="text-xs text-[#656783] mt-1">Real stories. Real success.</p>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#6735E8] hover:underline shrink-0 mt-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ResponsiveCarousel desktopGridClass="lg:grid-cols-3" itemWidthClass="w-[80vw] sm:w-[44vw]">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={`${t.id}-${i}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="h-full bg-white/80 backdrop-blur-xl rounded-[22px] border border-white/95 p-5 shadow-[0_12px_34px_-12px_rgba(20,19,47,0.08)] flex flex-col justify-between"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8A45FF] to-[#5720DC] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#14132F]">{t.name}</div>
                  <div className="text-[11px] text-[#656783]">{t.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-0.5 mb-2.5">
                {Array.from({ length: t.rating || 5 }).map((_, starIdx) => (
                  <Star key={starIdx} className="w-3.5 h-3.5 fill-[#FFC95C] text-[#FFC95C]" />
                ))}
              </div>

              <p className="text-xs text-[#656783] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
            </motion.div>
          ))}
        </ResponsiveCarousel>
      </div>
    </section>
  );
}
