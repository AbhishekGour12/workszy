'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Coins,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
  Briefcase,
  Code2,
  Globe,
  Download,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePwaInstall } from '@/components/PwaInstallProvider';

export function WorkoraMark() {
  return (
    <Link href="/" aria-label="Workszy Home" className="inline-flex items-center group shrink-0">
      <span className="relative inline-flex items-baseline text-[25px] sm:text-[27px] font-black tracking-[-0.045em] leading-none select-none drop-shadow-[0_2px_14px_rgba(112,43,255,0.45)]">
        <span className="text-white">Work</span>
        <span className="bg-gradient-to-r from-[#A56AFF] via-[#C084FC] to-[#75C7FF] bg-clip-text text-transparent">
          szy
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 64 8"
          fill="none"
          className="absolute -bottom-1.5 right-0 w-[46px] h-[6px] opacity-95 group-hover:scale-x-105 origin-left transition-transform"
        >
          <path
            d="M2 5.5C18 1.5 42 1.5 62 4.5"
            stroke="url(#workszyNavUnderline)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="workszyNavUnderline" x1="0" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A56AFF" />
              <stop offset="1" stopColor="#75C7FF" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    </Link>
  );
}

export default function Navbar({
  activeTab = 'home',
}: {
  activeTab?: 'home' | 'jobs' | 'freelance' | 'internships' | 'remote' | 'about';
}) {
  const { user, logout } = useAuth();
  const { triggerInstall, isStandalone } = usePwaInstall();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'jobs' | 'freelance' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const pillClass = (key: string) =>
    activeTab === key
      ? 'px-4 py-1.5 rounded-full bg-gradient-to-r from-[#702BFF] to-[#5419E8] text-white text-[13px] font-semibold shadow-[0_0_20px_rgba(112,43,255,0.5)]'
      : 'px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#C5C2E6] hover:text-white hover:bg-white/5 transition-colors';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08091F]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(8,9,31,0.55)]'
            : 'bg-[#08091F]/35 backdrop-blur-md'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <WorkoraMark />

        <nav className="hidden lg:flex items-center gap-1.5">
          <Link href="/" className={pillClass('home')}>
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('jobs')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/opportunities?type=JOB"
              className={`inline-flex items-center gap-1 ${pillClass('jobs')}`}
            >
              <span>Find Jobs</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </Link>
            <AnimatePresence>
              {openDropdown === 'jobs' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-2 w-56"
                >
                  <div className="rounded-2xl bg-[#100A35]/95 backdrop-blur-xl border border-white/15 p-2 shadow-2xl space-y-1">
                    <Link
                      href="/opportunities?type=JOB"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-[#702BFF]/30 hover:text-white"
                    >
                      <Briefcase className="w-4 h-4 text-[#A56AFF]" />
                      <span>All Full-Time Jobs</span>
                    </Link>
                    <Link
                      href="/opportunities?type=REMOTE"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-[#702BFF]/30 hover:text-white"
                    >
                      <Globe className="w-4 h-4 text-[#75C7FF]" />
                      <span>Remote Roles</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('freelance')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/opportunities?type=FREELANCE"
              className={`inline-flex items-center gap-1 ${pillClass('freelance')}`}
            >
              <span>Freelance Projects</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </Link>
            <AnimatePresence>
              {openDropdown === 'freelance' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-2 w-56"
                >
                  <div className="rounded-2xl bg-[#100A35]/95 backdrop-blur-xl border border-white/15 p-2 shadow-2xl space-y-1">
                    <Link
                      href="/opportunities?type=FREELANCE"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-[#702BFF]/30 hover:text-white"
                    >
                      <Code2 className="w-4 h-4 text-[#75C7FF]" />
                      <span>Browse Freelance Gigs</span>
                    </Link>
                    <Link
                      href="/opportunities?type=PROJECT"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-[#702BFF]/30 hover:text-white"
                    >
                      <Briefcase className="w-4 h-4 text-[#A56AFF]" />
                      <span>Fixed-Budget Projects</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/opportunities?type=INTERNSHIP" className={pillClass('internships')}>
            Internships
          </Link>
          <Link href="/opportunities?type=REMOTE" className={pillClass('remote')}>
            Remote Jobs
          </Link>
          <Link href="/about" className={pillClass('about')}>
            About
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/opportunities"
            aria-label="Search opportunities"
            className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center text-[#C5C2E6] hover:text-white hover:bg-white/15 transition-colors"
          >
            <Search className="w-4 h-4" />
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard/wallet"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFEBFF] text-[#5419E8] text-xs font-bold"
              >
                <Coins className="w-3.5 h-3.5" />
                <span>{user.walletBalance ?? 0} pts</span>
              </Link>
              {(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
                <Link
                  href="/admin"
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs font-semibold hover:bg-white/20"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </Link>
              )}
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#8B4DFF] to-[#5419E8] text-white text-xs font-bold shadow-[0_0_20px_rgba(112,43,255,0.45)]"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </Link>
              <button
                onClick={logout}
                title="Logout"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.08] border border-white/15 text-slate-200 hover:bg-red-500/20 hover:border-red-400/40 hover:text-white text-xs font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#8B4DFF] to-[#5419E8] text-white text-[13px] font-bold shadow-[0_0_22px_rgba(112,43,255,0.55)] hover:opacity-95 transition-opacity"
            >
              <span>Login</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      </header>
      <div className="h-[72px]" />

      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div className="lg:hidden fixed inset-0 z-[9999] flex justify-end">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 bg-black/65 backdrop-blur-sm"
                />
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                  className="relative z-10 w-[290px] max-w-[85vw] h-full bg-gradient-to-b from-[#09081E] via-[#120B38] to-[#190F4B] border-l border-white/15 text-white flex flex-col justify-between p-5 overflow-y-auto overscroll-contain shadow-2xl"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/10">
                      <WorkoraMark />
                      <button
                        onClick={() => setMobileOpen(false)}
                        className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
                        aria-label="Close Sidebar"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="mt-4 space-y-1">
                      {[
                        { label: 'Home', href: '/' },
                        { label: 'Find Jobs', href: '/opportunities?type=JOB' },
                        { label: 'Freelance Projects', href: '/opportunities?type=FREELANCE' },
                        { label: 'Internships', href: '/opportunities?type=INTERNSHIP' },
                        { label: 'Remote Jobs', href: '/opportunities?type=REMOTE' },
                        { label: 'Pricing & Credits', href: '/pricing' },
                        { label: 'About Us', href: '/about' },
                        { label: 'Contact Us', href: '/contact' },
                        { label: 'FAQ', href: '/faq' },
                      ].map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#E6DCFF] hover:bg-white/10 hover:text-white transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 space-y-1">
                      <div className="px-3.5 text-[10px] font-bold uppercase tracking-wider text-[#B49AFF] mb-1">
                        Legal &amp; Policies
                      </div>
                      {[
                        { label: 'Terms & Conditions', href: '/terms' },
                        { label: 'Privacy Policy', href: '/privacy' },
                        { label: 'Refund & Cancellation', href: '/refund-policy' },
                        { label: 'Digital Delivery Policy', href: '/shipping-policy' },
                      ].map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3.5 py-2 rounded-xl text-xs font-medium text-[#C6C4DF] hover:bg-white/10 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/15 space-y-2.5">
                    {!isStandalone && (
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          triggerInstall();
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-bold flex items-center justify-center gap-2"
                      >
                        <Download className="w-4 h-4 text-[#A56AFF]" />
                        <span>Install Workszy App</span>
                      </button>
                    )}

                    {user ? (
                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href="/dashboard"
                          onClick={() => setMobileOpen(false)}
                          className="py-2.5 text-center rounded-xl bg-gradient-to-r from-[#8B4DFF] to-[#5419E8] text-white text-xs font-bold"
                        >
                          Dashboard ({user.walletBalance ?? 0})
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setMobileOpen(false);
                          }}
                          className="py-2.5 text-center rounded-xl bg-white/10 border border-white/15 text-white text-xs font-semibold"
                        >
                          Logout
                        </button>
                      </div>
                    ) : (
                      <Link
                        href="/login"
                        onClick={() => setMobileOpen(false)}
                        className="block w-full py-2.5 text-center rounded-xl bg-gradient-to-r from-[#8B4DFF] to-[#5419E8] text-white text-sm font-bold"
                      >
                        Login
                      </Link>
                    )}
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
