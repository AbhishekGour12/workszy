'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Home, Briefcase, Code2, Coins, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  if (pathname.startsWith('/admin') || pathname === '/login') {
    return null;
  }

  const type = searchParams.get('type');

  const tabs = [
    { label: 'Home', href: '/', icon: Home, active: pathname === '/' },
    {
      label: 'Jobs',
      href: '/opportunities?type=JOB',
      icon: Briefcase,
      active: pathname.startsWith('/opportunities') && type === 'JOB',
    },
    {
      label: 'Projects',
      href: '/opportunities?type=FREELANCE',
      icon: Code2,
      active: pathname.startsWith('/opportunities') && type === 'FREELANCE',
    },
    {
      label: 'Credits',
      href: user ? '/dashboard/wallet' : '/pricing',
      icon: Coins,
      active: pathname === '/dashboard/wallet' || pathname === '/pricing',
    },
    {
      label: user ? 'Account' : 'Login',
      href: user ? '/dashboard' : '/login',
      icon: User,
      active: pathname.startsWith('/dashboard') && pathname !== '/dashboard/wallet',
    },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#0D0A2E]/95 backdrop-blur-xl border-t border-white/15 px-2 py-1.5 shadow-[0_-8px_30px_rgba(8,9,31,0.45)]"
    >
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition-all ${
                tab.active
                  ? 'text-white bg-gradient-to-r from-[#8A45FF] to-[#5419E8] shadow-md'
                  : 'text-[#C6C4DF] hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
