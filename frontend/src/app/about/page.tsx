'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  CheckCircle2,
  Briefcase,
  Code2,
  GraduationCap,
  Globe,
  Target,
  Eye,
  Users,
  Zap,
  Star,
  TrendingUp,
  ShieldCheck,
  Lock,
  Layers,
  Headphones,
  Award,
  ArrowRight,
  Laptop,
} from 'lucide-react';
import Navbar from '@/components/homepage/Navbar';
import HeroBackground from '@/components/homepage/HeroBackground';
import FloatingOpportunityCard from '@/components/homepage/FloatingOpportunityCard';
import Footer from '@/components/Footer';

function Trophy3D() {
  return (
    <motion.div
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 180 150" className="w-40 h-32 sm:w-48 sm:h-40 mx-auto drop-shadow-[0_18px_35px_rgba(113,53,245,0.55)]">
        <defs>
          <linearGradient id="trCup" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E8FF" />
            <stop offset="45%" stopColor="#8A45FF" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
          <linearGradient id="trGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        <ellipse cx="90" cy="134" rx="68" ry="12" fill="#A56AFF" opacity="0.45" />
        <ellipse cx="90" cy="127" rx="54" ry="9" fill="#E9D5FF" opacity="0.65" />

        <path d="M50 110 C32 95 28 70 42 52" stroke="url(#trGold)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M130 110 C148 95 152 70 138 52" stroke="url(#trGold)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="38" cy="86" r="4" fill="#FDE047" />
        <circle cx="34" cy="72" r="4" fill="#FDE047" />
        <circle cx="142" cy="86" r="4" fill="#FDE047" />
        <circle cx="146" cy="72" r="4" fill="#FDE047" />

        <path d="M62 42 C44 42 44 74 64 74" stroke="url(#trCup)" strokeWidth="5" fill="none" />
        <path d="M118 42 C136 42 136 74 116 74" stroke="url(#trCup)" strokeWidth="5" fill="none" />

        <path d="M58 32 H122 L114 78 C110 92 100 98 90 98 C80 98 70 92 66 78 Z" fill="url(#trCup)" stroke="#F3E8FF" strokeWidth="1.5" />
        <rect x="83" y="96" width="14" height="20" fill="#5720DC" />
        <rect x="66" y="114" width="48" height="12" rx="4" fill="#7135F5" stroke="#DDD6FE" strokeWidth="1.2" />

        <path d="M77 56l5 12 5-8 5 8 5-12" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FF] text-[#14132F]">
      {/* 1. DARK COSMIC HERO */}
      <section className="relative text-white pb-12 overflow-hidden">
        <HeroBackground />
        <Navbar activeTab="about" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="w-full lg:w-[54%] space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7135F5]/25 border border-[#8A45FF]/40 text-xs font-semibold text-[#C6C4DF]">
                <Sparkles className="w-3.5 h-3.5 text-[#FFC95C]" />
                <span>About Workszy</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-tight">
                About{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(90deg, #A56AFF, #73C7FF)' }}
                >
                  Us
                </span>
              </h1>

              <p className="text-base sm:text-lg font-bold text-white/95">
                Connecting Talent with Opportunities
              </p>

              <p className="text-sm text-[#C6C4DF] max-w-xl leading-relaxed">
                Workszy is a modern job and freelance marketplace that helps skilled professionals, students and job seekers discover the right opportunities and grow their careers.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-[#E6DCFF]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A56AFF]" />
                  Verified Opportunities
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#73C7FF]" />
                  Direct Connections
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A56AFF]" />
                  Secure &amp; Transparent
                </span>
              </div>
            </motion.div>

            {/* Right 3D Boy + 4 Floating Category Pills */}
            <div className="w-full lg:w-[46%] relative h-[290px] sm:h-[330px] flex items-center justify-center">
              <div
                className="pointer-events-none absolute inset-4 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(138, 69, 255, 0.55) 0%, rgba(115, 199, 255, 0.2) 60%, transparent 80%)',
                }}
              />

              <FloatingOpportunityCard
                className="absolute top-6 left-2 sm:left-4 z-30 -rotate-6"
                duration={4.2}
                label="Jobs"
                icon={
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#8A45FF] to-[#5720DC] flex items-center justify-center text-white">
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>
                }
              />

              <FloatingOpportunityCard
                className="absolute bottom-14 left-0 sm:left-2 z-30 -rotate-3"
                duration={4.8}
                label="Internships"
                icon={
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#A56AFF] to-[#5720DC] flex items-center justify-center text-white">
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                }
              />

              <FloatingOpportunityCard
                className="absolute top-6 right-2 sm:right-4 z-30 rotate-3"
                duration={4.5}
                label="Projects"
                icon={
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#73C7FF] to-[#7135F5] flex items-center justify-center text-white">
                    <Code2 className="w-3.5 h-3.5" />
                  </div>
                }
              />

              <FloatingOpportunityCard
                className="absolute bottom-14 right-0 sm:right-2 z-30 rotate-2"
                duration={5.1}
                label="Remote"
                icon={
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#73C7FF] to-[#4338CA] flex items-center justify-center text-white">
                    <Globe className="w-3.5 h-3.5" />
                  </div>
                }
              />

              {/* Glowing Purple Orbital Ring */}
              <svg className="pointer-events-none absolute inset-0 w-full h-full z-10" viewBox="0 0 440 310" fill="none">
                <ellipse
                  cx="220"
                  cy="225"
                  rx="180"
                  ry="42"
                  stroke="rgba(165, 106, 255, 0.75)"
                  strokeWidth="2.5"
                />
              </svg>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-20 w-[260px] sm:w-[310px] h-[270px] sm:h-[320px]"
              >
                <Image
                  src="/images/workszy-about-boy.webp"
                  alt="Workszy Founder with Laptop"
                  fill
                  priority
                  sizes="(max-width: 768px) 260px, 310px"
                  className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(113,53,245,0.55)]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED CRYSTAL LAVENDER-BLUE AMBIENT WRAPPER FOR SECTIONS 2-6 */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 12% 14%, rgba(165, 106, 255, 0.25) 0%, transparent 42%), radial-gradient(circle at 88% 28%, rgba(115, 199, 255, 0.26) 0%, transparent 44%), radial-gradient(circle at 18% 68%, rgba(138, 69, 255, 0.2) 0%, transparent 42%), radial-gradient(circle at 82% 88%, rgba(115, 199, 255, 0.24) 0%, transparent 45%), linear-gradient(180deg, #EDE9FE 0%, #F7F6FF 35%, #E8EFFF 70%, #F4F1FF 100%)',
        }}
      >
        {/* Sweeping Silky Curved Lines & Frosted Crystal Orbs */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-50"
          viewBox="0 0 1440 1600"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M-120 220 C 320 60, 880 420, 1560 160" stroke="rgba(138, 69, 255, 0.22)" strokeWidth="2.5" />
          <path d="M-120 640 C 400 780, 920 420, 1560 680" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="3" />
          <path d="M-120 1180 C 360 1020, 960 1320, 1560 1080" stroke="rgba(138, 69, 255, 0.18)" strokeWidth="2.5" />
          <circle cx="1320" cy="480" r="210" stroke="rgba(138, 69, 255, 0.14)" strokeWidth="2" />
          <circle cx="110" cy="980" r="170" stroke="rgba(115, 199, 255, 0.25)" strokeWidth="2" />
        </svg>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-24 right-10 w-10 h-10 rounded-full bg-gradient-to-br from-[#A56AFF] to-[#7135F5] opacity-35 blur-[1px]"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-[520px] left-8 w-8 h-8 rounded-full bg-gradient-to-br from-[#73C7FF] to-[#4338CA] opacity-35 blur-[1px]"
        />

        {/* 2. OUR MISSION & VISION */}
        <section className="py-14 sm:py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-5"
              >
                <div className="relative h-[240px] sm:h-[285px] rounded-[26px] overflow-hidden border-2 border-white shadow-[0_22px_50px_-12px_rgba(113,53,245,0.28)]">
                  <Image
                    src="/images/workszy-office.webp"
                    alt="Workszy Modern Office"
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-7 space-y-5"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 border border-[#E6DCFF] text-[#6735E8] text-xs font-bold shadow-sm mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Our Purpose</span>
                  </span>
                  <h2 className="text-2xl sm:text-[34px] font-extrabold text-[#14132F]">
                    Our Mission &amp; <span className="text-[#7135F5]">Vision</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#656783] mt-1.5">
                    We&apos;re building a trusted, easy-to-use platform where talent and opportunities meet, collaborate and grow together.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white/65 backdrop-blur-2xl rounded-[22px] border border-white/95 p-5 shadow-[0_14px_38px_-12px_rgba(113,53,245,0.14),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:-translate-y-1 transition-transform">
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-10 h-10 rounded-full bg-[#E6DCFF] text-[#7135F5] flex items-center justify-center shrink-0">
                        <Target className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#14132F]">Our Mission</h3>
                    </div>
                    <p className="text-xs text-[#656783] leading-relaxed">
                      To make career and freelance opportunities accessible, transparent and valuable for everyone.
                    </p>
                  </div>

                  <div className="bg-white/65 backdrop-blur-2xl rounded-[22px] border border-white/95 p-5 shadow-[0_14px_38px_-12px_rgba(113,53,245,0.14),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:-translate-y-1 transition-transform">
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-10 h-10 rounded-full bg-[#E9F0FF] text-[#4338CA] flex items-center justify-center shrink-0">
                        <Eye className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#14132F]">Our Vision</h3>
                    </div>
                    <p className="text-xs text-[#656783] leading-relaxed">
                      To become a global platform that empowers people to work, learn and grow without limits.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. WHAT WE DO — A COMPLETE OPPORTUNITY PLATFORM */}
        <section className="py-12 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-block px-4 py-1 rounded-full bg-white/85 border border-[#E6DCFF] text-[#6735E8] text-xs font-bold shadow-sm mb-2">
                What We Do
              </span>
              <h2 className="text-2xl sm:text-[34px] font-extrabold text-[#14132F]">
                A Complete <span className="text-[#7135F5]">Opportunity Platform</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#656783] mt-1.5">
                Workszy brings jobs, freelance projects, internships and remote work together in one place.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  title: 'Find Jobs',
                  desc: 'Discover full-time and part-time job opportunities from top companies.',
                  href: '/opportunities?type=JOB',
                  Icon: Briefcase,
                  iconBg: 'bg-indigo-100 text-[#4338CA]',
                  cardTint: 'from-white/80 to-[#E9F0FF]/85',
                },
                {
                  title: 'Freelance Projects',
                  desc: 'Work on exciting projects, showcase your skills and earn on your terms.',
                  href: '/opportunities?type=FREELANCE',
                  Icon: Code2,
                  iconBg: 'bg-[#E6DCFF] text-[#7135F5]',
                  cardTint: 'from-white/80 to-[#F0ECFF]/90',
                },
                {
                  title: 'Internships',
                  desc: 'Kickstart your career with real-world experience and learning.',
                  href: '/opportunities?type=INTERNSHIP',
                  Icon: GraduationCap,
                  iconBg: 'bg-amber-100 text-amber-600',
                  cardTint: 'from-white/80 to-amber-50/70',
                },
                {
                  title: 'Remote Work',
                  desc: 'Explore work-from-anywhere opportunities for a flexible career.',
                  href: '/opportunities?type=REMOTE',
                  Icon: Laptop,
                  iconBg: 'bg-cyan-100 text-cyan-600',
                  cardTint: 'from-white/80 to-cyan-50/75',
                },
              ].map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      className={`h-full bg-gradient-to-br ${item.cardTint} backdrop-blur-2xl rounded-[22px] border border-white/95 p-5 shadow-[0_14px_38px_-12px_rgba(113,53,245,0.14),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:-translate-y-1.5 hover:border-[#8A45FF]/50 transition-all duration-300 flex items-start gap-3.5`}
                    >
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-bold text-[#14132F]">{item.title}</h3>
                        <p className="text-[11px] text-[#656783] mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. OUR IMPACT IN NUMBERS BAR */}
        <section className="py-6 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[24px] px-6 py-5 text-white shadow-[0_20px_50px_-12px_rgba(87,32,220,0.48)] border border-white/15 grid grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15 items-center"
              style={{
                background: 'linear-gradient(95deg, #2D1674 0%, #5720DC 48%, #21105E 100%)',
              }}
            >
              <div className="col-span-2 lg:col-span-1 flex items-center gap-3 pr-4">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-[#73C7FF]" />
                </div>
                <div className="text-sm font-extrabold leading-tight">
                  Our Impact <br />in Numbers
                </div>
              </div>

              {[
                { value: '10K+', label: 'Active Users', Icon: Users, bg: 'bg-white/15 text-[#C4B5FD]' },
                { value: '3K+', label: 'Opportunities', Icon: Briefcase, bg: 'bg-white/15 text-[#73C7FF]' },
                { value: '500+', label: 'Projects Posted', Icon: Zap, bg: 'bg-[#FFC95C]/20 text-[#FFC95C]' },
                { value: '4.8/5', label: 'User Rating', Icon: Star, bg: 'bg-[#FFC95C]/20 text-[#FFC95C]' },
              ].map((s, idx) => {
                const Icon = s.Icon;
                return (
                  <div key={s.label} className="flex items-center justify-center gap-3 px-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.bg}`}>
                      <Icon className={`w-5 h-5 ${idx >= 2 ? 'fill-[#FFC95C]' : ''}`} />
                    </div>
                    <div>
                      <div className="text-xl font-extrabold">{s.value}</div>
                      <div className="text-[11px] text-[#E6DCFF]">{s.label}</div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* 5. WHY TRUST WORKSZY? */}
        <section className="py-12 sm:py-14 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-3 space-y-2">
                <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#14132F] leading-tight">
                  Why Trust <br />
                  <span className="text-[#7135F5]">Workszy?</span>
                </h2>
                <p className="text-xs text-[#656783] leading-relaxed">
                  We&apos;re committed to providing a safe, reliable and transparent experience for every user.
                </p>
              </div>

              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {[
                  { label: 'Verified\nOpportunities', Icon: ShieldCheck },
                  { label: 'Secure\nPlatform', Icon: Lock },
                  { label: 'Transparent\nProcess', Icon: Layers },
                  { label: 'Dedicated\nSupport', Icon: Headphones },
                  { label: 'User\nFocused', Icon: Award },
                ].map((t, idx) => {
                  const Icon = t.Icon;
                  return (
                    <motion.div
                      key={t.label}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                      className="bg-white/70 backdrop-blur-2xl rounded-[20px] border border-white/95 p-4 text-center shadow-[0_12px_32px_-10px_rgba(113,53,245,0.14),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:-translate-y-1.5 transition-transform"
                    >
                      <div className="w-10 h-10 mx-auto rounded-xl bg-[#E6DCFF] text-[#7135F5] flex items-center justify-center mb-2.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-bold text-[#14132F] whitespace-pre-line leading-snug">
                        {t.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. BE A PART OF THE WORKSZY COMMUNITY CTA BANNER */}
        <section className="pb-14 pt-2 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[28px] px-6 py-8 sm:px-10 text-white relative overflow-hidden shadow-[0_24px_60px_-15px_rgba(113,53,245,0.45)] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              style={{
                background: 'linear-gradient(105deg, #5720DC 0%, #7135F5 52%, #4338CA 100%)',
              }}
            >
              <div className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[#73C7FF]/20 blur-3xl" />

              <div className="md:col-span-4 relative z-10">
                <Trophy3D />
              </div>

              <div className="md:col-span-8 relative z-10 space-y-3 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  Be a Part of the Workszy Community
                </h2>
                <p className="text-xs sm:text-sm text-[#E6DCFF] max-w-xl">
                  Join thousands of talented professionals and discover opportunities that match your skills.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#14132F] text-xs sm:text-sm font-bold shadow-lg hover:bg-[#F9F7FF] transition-colors"
                  >
                    <span>Create Free Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/opportunities"
                    className="px-6 py-3 rounded-full bg-white/10 border border-white/35 text-white text-xs sm:text-sm font-bold hover:bg-white/20 transition-colors"
                  >
                    Explore Opportunities
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
