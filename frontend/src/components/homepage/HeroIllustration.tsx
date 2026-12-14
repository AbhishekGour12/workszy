'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, TrendingUp, Code2, GraduationCap, Rocket } from 'lucide-react';
import FloatingOpportunityCard from './FloatingOpportunityCard';

export default function HeroIllustration() {
  return (
    <div
      className="relative w-full max-w-[620px] mx-auto h-[320px] sm:h-[420px] lg:h-[440px] flex items-center justify-center select-none overflow-hidden sm:overflow-visible"
      style={{ perspective: '1200px' }}
    >
      {/* Multi-layered Electric Violet & Cyan Aura Behind Boy */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 0.95, 0.7] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-8 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(138, 69, 255, 0.65) 0%, rgba(113, 53, 245, 0.38) 45%, rgba(115, 199, 255, 0.2) 72%, transparent 100%)',
        }}
      />

      {/* Glowing Rotating Elliptical Orbital Rings */}
      <motion.svg
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 w-full h-full z-10"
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
      </motion.svg>

      {/* Ambient Floating 3D Spheres */}
      <motion.div
        animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-8 left-24 z-10 w-5 h-5 rounded-full bg-gradient-to-br from-[#A56AFF] to-[#5720DC] shadow-[0_0_16px_rgba(138,69,255,0.75)] opacity-85"
      />
      <motion.div
        animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-16 right-16 z-10 w-4 h-4 rounded-full bg-gradient-to-br from-[#73C7FF] to-[#4338CA] shadow-[0_0_14px_rgba(115,199,255,0.8)] opacity-80"
      />

      {/* Orbiting Floating Elements Around the Boy (Automatic Circular Drift) */}
      <motion.div
        animate={{ x: [0, 10, 0, -10, 0], y: [0, -10, -4, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-0 sm:left-3 z-30"
      >
        <Link href="/opportunities?type=REMOTE">
          <FloatingOpportunityCard
            className="-rotate-6 hover:scale-105 transition-transform"
            duration={4.2}
            label={'Remote\nJobs'}
            icon={
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8A45FF] to-[#5720DC] flex items-center justify-center text-white shadow-md">
                <Home className="w-4 h-4" />
              </div>
            }
          />
        </Link>
      </motion.div>

      <motion.div
        animate={{ x: [0, -8, 0, 8, 0], y: [0, 10, 0, -8, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-36 left-0 sm:left-1 z-30"
      >
        <FloatingOpportunityCard
          className="-rotate-3 !px-3.5 !py-2.5"
          duration={5.0}
          yOffset={7}
          label=""
          icon={<TrendingUp className="w-6 h-6 text-[#73C7FF]" />}
        />
      </motion.div>

      <motion.div
        animate={{ x: [0, 12, 4, -8, 0], y: [0, -14, -6, 4, 0], rotate: [10, 18, 10] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-2 right-12 sm:right-16 z-30 w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 via-[#7135F5] to-[#4338CA] shadow-[0_12px_28px_rgba(113,53,245,0.55)] flex items-center justify-center text-white border border-white/30"
      >
        <Rocket className="w-6 h-6" />
      </motion.div>

      <motion.div
        animate={{ x: [0, -10, 0, 10, 0], y: [0, -8, 6, -4, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-24 right-0 sm:right-1 z-30"
      >
        <Link href="/opportunities?type=FREELANCE">
          <FloatingOpportunityCard
            className="rotate-3 hover:scale-105 transition-transform"
            duration={4.6}
            label={'Freelance\nProjects'}
            icon={
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#73C7FF] to-[#7135F5] flex items-center justify-center text-white shadow-md">
                <Code2 className="w-4 h-4" />
              </div>
            }
          />
        </Link>
      </motion.div>

      <motion.div
        animate={{ x: [0, 8, -6, 0], y: [0, 10, -6, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-14 right-0 sm:right-2 z-30"
      >
        <Link href="/opportunities?type=INTERNSHIP">
          <FloatingOpportunityCard
            className="rotate-2 hover:scale-105 transition-transform"
            duration={5.2}
            yOffset={8}
            label="Internships"
            icon={
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#A56AFF] to-[#5720DC] flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-4 h-4" />
              </div>
            }
          />
        </Link>
      </motion.div>

      {/* Boy-Only True Transparent PNG with Automatic 3D Round/Orbital Rotation & Float */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: [0, 10, 0, -10, 0],
          y: [0, -10, 0, 8, 0],
          rotateY: [-14, 14, -14],
          rotateX: [3, -3, 3],
        }}
        transition={{
          opacity: { duration: 0.55 },
          scale: { duration: 0.55 },
          x: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
          rotateY: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
          rotateX: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative z-20 w-[250px] sm:w-[370px] lg:w-[410px] h-[270px] sm:h-[395px] flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative w-full h-full">
          <Image
            src="/images/workora-hero-freelancer.png?v=4"
            alt="Workszy Freelancer on Laptop"
            fill
            priority
            unoptimized
            sizes="(max-width: 768px) 280px, 420px"
            className="object-contain drop-shadow-[0_24px_45px_rgba(113,53,245,0.5)]"
          />
        </div>
      </motion.div>
    </div>
  );
}
