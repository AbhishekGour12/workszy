'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Rocket } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="pb-14 pt-2 bg-gradient-to-b from-[#F8F7FF] to-[#EDE9FE]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[28px] px-6 py-7 sm:px-10 sm:py-8 text-white relative overflow-hidden shadow-[0_22px_55px_-15px_rgba(113,53,245,0.45)] flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(95deg, #8A45FF 0%, #6338FF 48%, #4F46E5 100%)',
          }}
        >
          <div className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-white/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#73C7FF]/25 blur-3xl" />

          <div className="flex items-center gap-5 relative z-10 text-center md:text-left flex-col sm:flex-row">
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-6, 4, -6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg shrink-0"
            >
              <Rocket className="w-8 h-8 text-white" />
            </motion.div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                Your Next Big Opportunity Starts Here.
              </h2>
              <p className="text-xs sm:text-sm text-[#E6DCFF] mt-1">
                Join Workora and discover jobs, projects and opportunities that help you move forward.
              </p>
            </div>
          </div>

          <Link
            href="/opportunities"
            className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#14132F] text-xs sm:text-sm font-bold shadow-lg hover:bg-[#F9F7FF] transition-colors shrink-0"
          >
            <span>Explore Opportunities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
