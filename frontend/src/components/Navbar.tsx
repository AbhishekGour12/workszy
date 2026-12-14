'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Coins, LayoutDashboard, ShieldCheck, LogOut, Search, ChevronDown, ArrowRight, Download } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePwaInstall } from '@/components/PwaInstallProvider';

export function WorkoraLogo({ darkText = true }: { darkText?: boolean }) {
  return (
    <Link href="/" aria-label="Workszy Home" className="inline-flex items-center group shrink-0">
      <span className="relative inline-flex items-baseline text-[24px] sm:text-[26px] font-black tracking-[-0.045em] leading-none select-none">
        <span className={darkText ? 'text-[#11152F]' : 'text-white'}>Work</span>
        <span className="bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#38BDF8] bg-clip-text text-transparent">
          szy
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 64 8"
          fill="none"
          className="absolute -bottom-1.5 right-0 w-[44px] h-[6px] opacity-90 group-hover:scale-x-105 origin-left transition-transform"
        >
          <path
            d="M2 5.5C18 1.5 42 1.5 62 4.5"
            stroke="url(#workszyUnderline)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="workszyUnderline" x1="0" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7C3AED" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    </Link>
  );
}

export default function Navbar({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { triggerInstall, isStandalone } = usePwaInstall();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isDark = variant === 'dark';

  const navLinks = [
    { label: 'Home', href: '/', hasDropdown: false },
    { label: 'Find Jobs', href: '/opportunities?type=JOB', hasDropdown: true },
    { label: 'Freelance Projects', href: '/opportunities?type=FREELANCE', hasDropdown: true },
    { label: 'Internships', href: '/opportunities?type=INTERNSHIP', hasDropdown: false },
    { label: 'Remote Jobs', href: '/opportunities?type=REMOTE', hasDropdown: false },
    { label: 'About', href: '/about', hasDropdown: false },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href;
  };

  return (
    <header className={`sticky top-0 z-50 ${isDark ? 'pt-4' : 'pt-3'} px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        <div
          className={`rounded-2xl px-4 sm:px-6 h-[68px] flex items-center justify-between transition-all ${
            isDark
              ? 'bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.28)]'
              : 'workora-glass shadow-[0_10px_35px_-10px_rgba(17,21,47,0.12)]'
          }`}
        >
          <WorkoraLogo darkText={!isDark} />

          {/* Desktop Center Nav */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                    active
                      ? 'bg-[#6338F5] text-white shadow-md shadow-[#6338F5]/35'
                      : isDark
                      ? 'text-slate-200 hover:text-white hover:bg-white/10'
                      : 'text-[#475569] hover:text-[#11152F] hover:bg-[#EDE7FF]/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-75" />}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/opportunities"
              aria-label="Search"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                isDark
                  ? 'bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white border border-white/10'
                  : 'bg-white/80 text-[#475569] hover:bg-[#EDE7FF] hover:text-[#6338F5] border border-[#E5E7F5]'
              }`}
            >
              <Search className="w-4 h-4" />
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/dashboard/wallet"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EDE7FF] text-[#5125D8] text-xs font-bold"
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>{user.walletBalance ?? 0} pts</span>
                </Link>

                {(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 text-white text-xs font-semibold border border-white/20"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </Link>
                )}

                <Link
                  href="/dashboard"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#6338F5] to-[#5125D8] text-white text-xs font-semibold shadow-md shadow-[#6338F5]/30"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </Link>

                <button
                  onClick={logout}
                  title="Logout"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                    isDark ? 'bg-white/10 text-slate-200 hover:bg-red-500/20 hover:text-white' : 'bg-red-50 text-red-600 hover:bg-red-100'
                  }`}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6338F5] text-white text-xs font-bold shadow-lg shadow-[#6338F5]/40 hover:opacity-95 transition-opacity"
              >
                <span>Login</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              isDark ? 'text-white hover:bg-white/10' : 'text-[#11152F] hover:bg-[#EDE7FF]/60'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Right Slide-Over Sidebar (Portaled above all layers) */}
        {mounted &&
          mobileOpen &&
          createPortal(
            <div className="lg:hidden fixed inset-0 z-[9999] flex justify-end">
              <div
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 bg-black/65 backdrop-blur-sm"
              />
              <aside className="relative z-10 w-[290px] max-w-[85vw] h-full bg-gradient-to-b from-[#09081E] via-[#120B38] to-[#190F4B] border-l border-white/15 text-white flex flex-col justify-between p-5 overflow-y-auto overscroll-contain shadow-2xl">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <WorkoraLogo darkText={false} />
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
                      ...navLinks,
                      { label: 'Pricing & Credits', href: '/pricing' },
                      { label: 'Contact Us', href: '/contact' },
                      { label: 'FAQ', href: '/faq' },
                    ].map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-white"
                      >
                        {link.label}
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
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="py-2.5 text-center rounded-xl bg-[#6338F5] text-white text-xs font-semibold"
                      >
                        Dashboard ({user.walletBalance ?? 0})
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setMobileOpen(false);
                        }}
                        className="py-2.5 text-center rounded-xl border border-white/20 text-xs font-semibold text-white"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full py-2.5 text-center rounded-xl bg-[#6338F5] text-white text-sm font-semibold"
                    >
                      Login
                    </Link>
                  )}
                </div>
              </aside>
            </div>,
            document.body
          )}
      </div>
    </header>
  );
}
