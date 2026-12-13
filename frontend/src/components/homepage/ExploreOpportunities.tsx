'use client';

import React from 'react';
import { Briefcase, Code2, GraduationCap, Globe } from 'lucide-react';
import OpportunityCategoryCard from './OpportunityCategoryCard';
import ResponsiveCarousel from './ResponsiveCarousel';

function Briefcase3D() {
  return (
    <svg viewBox="0 0 110 110" className="w-24 h-24 drop-shadow-[0_12px_18px_rgba(112,43,255,0.3)]">
      <defs>
        <linearGradient id="bcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B4DFF" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <ellipse cx="55" cy="92" rx="40" ry="10" fill="#DDD6FE" />
      <rect x="22" y="34" width="66" height="48" rx="12" fill="url(#bcGrad)" />
      <path d="M42 34 V26 C42 22 45 20 49 20 H61 C65 20 68 22 68 26 V34" stroke="#5419E8" strokeWidth="5" fill="none" />
      <rect x="22" y="50" width="66" height="5" fill="#A56AFF" opacity="0.55" />
      <rect x="49" y="47" width="12" height="10" rx="3" fill="#FFCE57" />
    </svg>
  );
}

function Laptop3D() {
  return (
    <svg viewBox="0 0 110 110" className="w-24 h-24 drop-shadow-[0_14px_22px_rgba(112,43,255,0.35)]">
      <ellipse cx="55" cy="92" rx="42" ry="10" fill="#C4B5FD" />
      <rect x="20" y="26" width="70" height="46" rx="8" fill="#171044" stroke="#8B4DFF" strokeWidth="2" />
      <rect x="25" y="31" width="60" height="36" rx="4" fill="#2E1065" />
      <path d="M36 45 L44 45 M36 52 L54 52 M36 59 L48 59" stroke="#75C7FF" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M14 74 L96 74 L90 83 L20 83 Z" fill="#CBD5E1" />
    </svg>
  );
}

function GradCap3D() {
  return (
    <svg viewBox="0 0 110 110" className="w-24 h-24 drop-shadow-[0_12px_18px_rgba(67,56,202,0.3)]">
      <ellipse cx="55" cy="92" rx="40" ry="10" fill="#DDD6FE" />
      <path d="M16 48 L55 30 L94 48 L55 66 Z" fill="#4338CA" />
      <path d="M32 56 V70 C32 76 42 80 55 80 C68 80 78 76 78 70 V56 L55 66 Z" fill="#1E1B4B" />
      <line x1="86" y1="51" x2="86" y2="74" stroke="#FFCE57" strokeWidth="3" strokeLinecap="round" />
      <circle cx="86" cy="76" r="4" fill="#FFCE57" />
    </svg>
  );
}

function Globe3D() {
  return (
    <svg viewBox="0 0 110 110" className="w-24 h-24 drop-shadow-[0_12px_18px_rgba(112,43,255,0.3)]">
      <defs>
        <linearGradient id="glGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#75C7FF" />
          <stop offset="55%" stopColor="#702BFF" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <ellipse cx="55" cy="92" rx="38" ry="10" fill="#BFDBFE" />
      <circle cx="55" cy="52" r="28" fill="url(#glGrad)" />
      <ellipse cx="55" cy="52" rx="14" ry="28" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" fill="none" />
      <line x1="27" y1="52" x2="83" y2="52" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
    </svg>
  );
}

export default function ExploreOpportunities() {
  const cards = [
    {
      title: 'Job Opportunities',
      description: 'Find full-time and part-time jobs from top companies.',
      buttonLabel: 'Explore Jobs',
      href: '/opportunities?type=JOB',
      icon: <Briefcase className="w-5 h-5" />,
      illustration: <Briefcase3D />,
      featured: false,
    },
    {
      title: 'Freelance Projects',
      description: 'Work on exciting projects and showcase your skills.',
      buttonLabel: 'Explore Projects',
      href: '/opportunities?type=FREELANCE',
      icon: <Code2 className="w-5 h-5" />,
      illustration: <Laptop3D />,
      featured: true,
    },
    {
      title: 'Internships',
      description: 'Kickstart your career with valuable internships.',
      buttonLabel: 'Explore Internships',
      href: '/opportunities?type=INTERNSHIP',
      icon: <GraduationCap className="w-5 h-5" />,
      illustration: <GradCap3D />,
      featured: false,
    },
    {
      title: 'Remote Jobs',
      description: 'Work from anywhere, anytime.',
      buttonLabel: 'Explore Remote',
      href: '/opportunities?type=REMOTE',
      icon: <Globe className="w-5 h-5" />,
      illustration: <Globe3D />,
      featured: false,
    },
  ];

  return (
    <section
      className="relative pt-14 pb-12 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 18% 25%, rgba(165, 106, 255, 0.22) 0%, transparent 48%), radial-gradient(circle at 85% 40%, rgba(115, 199, 255, 0.25) 0%, transparent 50%), linear-gradient(125deg, #F6F4FF 0%, #EAE6FF 48%, #E4EEFF 100%)',
      }}
    >
      {/* Decorative Blurred Spheres, Frosted Diagonal Ribbons & Curved Shapes */}
      <div className="pointer-events-none absolute top-8 -left-16 w-72 h-72 rounded-full bg-[#8B4DFF]/12 blur-3xl" />
      <div className="pointer-events-none absolute top-16 right-8 w-80 h-80 rounded-full bg-[#75C7FF]/22 blur-3xl" />
      <div className="pointer-events-none absolute top-14 left-12 w-7 h-7 rounded-full bg-gradient-to-br from-[#A56AFF] to-[#702BFF] opacity-35 blur-[1px]" />
      <div className="pointer-events-none absolute top-28 right-36 w-5 h-5 rounded-full bg-gradient-to-br from-[#8B4DFF] to-[#4338CA] opacity-45" />
      <div className="pointer-events-none absolute -right-14 bottom-2 w-64 h-64 rounded-full border-[26px] border-[#8B4DFF]/12" />
      <div className="pointer-events-none absolute -left-20 bottom-6 w-72 h-36 -rotate-12 rounded-full bg-white/45 backdrop-blur-md border border-white/60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with decorative horizontal lines */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#8B4DFF]/50" />
            <span className="px-4 py-1 rounded-full bg-white/85 border border-[#EFEBFF] text-[#702BFF] text-xs font-bold shadow-sm">
              Explore Opportunities
            </span>
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#8B4DFF]/50" />
          </div>

          <h2 className="text-3xl sm:text-[36px] font-extrabold tracking-tight text-[#11132F]">
            Your Career,{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(90deg, #A56AFF, #6338FF, #7AABFF)' }}
            >
              Our Priority
            </span>
          </h2>
          <p className="text-[14px] text-[#686987] mt-2">
            Get access to the best opportunities in one place.
          </p>
        </div>

        {/* 4 Equal-Width Cards on Desktop, Touch Carousel + Arrows on Mobile/Tablet */}
        <ResponsiveCarousel desktopGridClass="lg:grid-cols-4" itemWidthClass="w-[78vw] sm:w-[44vw]">
          {cards.map((c, idx) => (
            <OpportunityCategoryCard key={c.title} {...c} index={idx} />
          ))}
        </ResponsiveCarousel>
      </div>
    </section>
  );
}
