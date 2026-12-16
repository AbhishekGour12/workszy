import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Home, TrendingUp, Code2, GraduationCap, Rocket } from 'lucide-react';
import FloatingOpportunityCard from './FloatingOpportunityCard';

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[620px] mx-auto h-[320px] sm:h-[420px] lg:h-[440px] flex items-center justify-center select-none overflow-hidden sm:overflow-visible">
      {/* Multi-layered Electric Violet & Cyan Aura Behind Boy */}
      <div
        className="pointer-events-none absolute inset-8 rounded-full blur-3xl opacity-80"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(138, 69, 255, 0.65) 0%, rgba(113, 53, 245, 0.38) 45%, rgba(115, 199, 255, 0.2) 72%, transparent 100%)',
        }}
      />

      {/* Glowing Rotating Elliptical Orbital Ring (GPU CSS) */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full z-10 animate-workszy-spin"
        viewBox="0 0 580 420"
        fill="none"
      >
        <defs>
          <linearGradient id="auraRing1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A56AFF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#73C7FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7135F5" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <ellipse
          cx="290"
          cy="225"
          rx="235"
          ry="92"
          transform="rotate(-10 290 225)"
          stroke="url(#auraRing1)"
          strokeWidth="2"
          strokeDasharray="10 6"
          opacity="0.75"
        />
      </svg>

      {/* Ambient Floating 3D Spheres */}
      <div className="pointer-events-none absolute top-8 left-24 z-10 w-5 h-5 rounded-full bg-gradient-to-br from-[#A56AFF] to-[#5720DC] shadow-[0_0_16px_rgba(138,69,255,0.75)] opacity-85 animate-workszy-float" />
      <div
        style={{ animationDuration: '6s' }}
        className="pointer-events-none absolute bottom-16 right-16 z-10 w-4 h-4 rounded-full bg-gradient-to-br from-[#73C7FF] to-[#4338CA] shadow-[0_0_14px_rgba(115,199,255,0.8)] opacity-80 animate-workszy-float"
      />

      {/* Floating Opportunity Cards (pure CSS float, 0ms JS overhead) */}
      <div className="absolute top-6 left-0 sm:left-3 z-30">
        <Link href="/opportunities?type=REMOTE" aria-label="Browse Remote Jobs">
          <FloatingOpportunityCard
            className="-rotate-6 hover:scale-105 transition-transform"
            duration={4.6}
            label={'Remote\nJobs'}
            icon={
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8A45FF] to-[#5720DC] flex items-center justify-center text-white shadow-md">
                <Home className="w-4 h-4" />
              </div>
            }
          />
        </Link>
      </div>

      <div className="absolute top-36 left-0 sm:left-1 z-30">
        <FloatingOpportunityCard
          className="-rotate-3 !px-3.5 !py-2.5"
          duration={5.2}
          label=""
          icon={<TrendingUp className="w-6 h-6 text-[#73C7FF]" />}
        />
      </div>

      <div
        style={{ animationDuration: '6.2s' }}
        className="pointer-events-none absolute top-2 right-12 sm:right-16 z-30 w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 via-[#7135F5] to-[#4338CA] shadow-[0_12px_28px_rgba(113,53,245,0.55)] flex items-center justify-center text-white border border-white/30 rotate-12 animate-workszy-float"
      >
        <Rocket className="w-6 h-6" />
      </div>

      <div className="absolute top-24 right-0 sm:right-1 z-30">
        <Link href="/opportunities?type=FREELANCE" aria-label="Browse Freelance Projects">
          <FloatingOpportunityCard
            className="rotate-3 hover:scale-105 transition-transform"
            duration={4.8}
            label={'Freelance\nProjects'}
            icon={
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#73C7FF] to-[#7135F5] flex items-center justify-center text-white shadow-md">
                <Code2 className="w-4 h-4" />
              </div>
            }
          />
        </Link>
      </div>

      <div className="absolute bottom-14 right-0 sm:right-2 z-30">
        <Link href="/opportunities?type=INTERNSHIP" aria-label="Browse Internships">
          <FloatingOpportunityCard
            className="rotate-2 hover:scale-105 transition-transform"
            duration={5.5}
            label="Internships"
            icon={
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#A56AFF] to-[#5720DC] flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-4 h-4" />
              </div>
            }
          />
        </Link>
      </div>

      {/* Center 3D Freelancer Boy (27KB WebP, immediate LCP paint) */}
      <div className="relative z-20 w-[250px] sm:w-[370px] lg:w-[410px] h-[270px] sm:h-[395px] flex items-center justify-center animate-workszy-float">
        <div className="relative w-full h-full">
          <Image
            src="/images/workszy-hero-freelancer.webp"
            alt="Workszy Freelancer on Laptop"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 260px, 410px"
            className="object-contain drop-shadow-[0_24px_45px_rgba(113,53,245,0.5)]"
          />
        </div>
      </div>
    </div>
  );
}
