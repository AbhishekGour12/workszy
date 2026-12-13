'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/homepage/Navbar';
import Footer from '@/components/Footer';

export default function PolicyLayout({
  badge,
  title,
  highlight,
  updatedAt = 'December 2026',
  children,
}: {
  badge: string;
  title: string;
  highlight: string;
  updatedAt?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FF]">
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            'radial-gradient(circle at 80% 35%, rgba(113,53,245,0.48) 0%, transparent 48%), radial-gradient(circle at 18% 25%, rgba(67,56,202,0.38) 0%, transparent 45%), linear-gradient(125deg, #08091D 0%, #0B1030 48%, #15113F 100%)',
        }}
      >
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#E6DCFF] mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A56AFF]" />
            <span>{badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {title}{' '}
            <span className="bg-gradient-to-r from-[#A56AFF] to-[#73C7FF] bg-clip-text text-transparent">
              {highlight}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-[#C6C4DF] mt-2">
            Last Updated: {updatedAt} • Workora Marketplace (India)
          </p>
        </div>
      </section>

      <main
        className="flex-1 py-10 sm:py-14 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            'radial-gradient(circle at 12% 20%, rgba(165,106,255,0.14) 0%, transparent 45%), radial-gradient(circle at 88% 80%, rgba(115,199,255,0.16) 0%, transparent 45%), linear-gradient(180deg, #F8F7FF 0%, #EFEFFF 100%)',
        }}
      >
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7135F5] hover:underline mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="bg-white/85 backdrop-blur-2xl rounded-[28px] border border-white p-6 sm:p-10 shadow-[0_24px_60px_-15px_rgba(113,53,245,0.14)] space-y-6 text-sm text-[#334155] leading-relaxed">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
