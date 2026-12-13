'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Wallet,
  Unlock,
  Bookmark,
  User,
  Bell,
  HelpCircle,
  LogOut,
  Coins,
  Headphones,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { WorkoraMark } from '@/components/homepage/Navbar';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Opportunities', href: '/dashboard/unlocked', icon: Unlock },
  { label: 'Saved Items', href: '/dashboard/saved', icon: Bookmark },
  { label: 'Wallet & Credits', href: '/dashboard/wallet', icon: Wallet },
  { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { label: 'Profile Settings', href: '/dashboard/profile', icon: User },
  { label: 'Support', href: '/dashboard/support', icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/dashboard');
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F7FF]">
        <div className="w-8 h-8 border-4 border-[#7135F5] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{
        background:
          'radial-gradient(circle at 80% 10%, rgba(165,106,255,0.16) 0%, transparent 45%), radial-gradient(circle at 30% 90%, rgba(115,199,255,0.18) 0%, transparent 45%), linear-gradient(180deg, #F8F7FF 0%, #EFEFFF 100%)',
      }}
    >
      {/* Deep Cosmic Midnight-Purple Sidebar */}
      <aside
        className="w-full lg:w-[260px] text-white flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-white/10"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(113,53,245,0.32) 0%, transparent 55%), linear-gradient(180deg, #09081E 0%, #120B38 60%, #190F4B 100%)',
        }}
      >
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <WorkoraMark />
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-[#C6C4DF] hover:text-white"
            >
              <Compass className="w-3 h-3" />
              Browse
            </Link>
          </div>

          {/* User Avatar & Name */}
          <div className="px-5 py-4 flex items-center gap-3 border-b border-white/10">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#A56AFF] to-[#5419E8] flex items-center justify-center font-extrabold text-sm text-white shrink-0 ring-2 ring-white/20 overflow-hidden">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.fullName} className="w-full h-full object-cover" />
              ) : (
                (user.fullName || user.email).slice(0, 2).toUpperCase()
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">{user.fullName}</div>
              <div className="text-[11px] text-[#B49AFF] truncate">{user.email}</div>
            </div>
          </div>

          <div className="p-3.5">
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white shadow-[0_8px_20px_rgba(113,53,245,0.45)]'
                        : 'text-[#C6C4DF] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Need Help Card + Logout */}
        <div className="hidden lg:block p-4 space-y-3">
          <div className="p-4 rounded-2xl bg-white/[0.07] border border-white/15 backdrop-blur-md text-center space-y-2.5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8A45FF] to-[#5419E8] mx-auto flex items-center justify-center shadow-lg">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-white">Need Help?</div>
              <div className="text-[11px] text-[#C6C4DF] mt-0.5">Get in touch with our support team.</div>
            </div>
            <Link
              href="/contact"
              className="w-full py-2 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-[11px] font-bold inline-flex items-center justify-center gap-1 hover:opacity-95"
            >
              <span>Contact Support</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="w-full py-2 rounded-xl bg-white/[0.06] hover:bg-red-500/20 border border-white/10 text-xs font-semibold text-[#C6C4DF] hover:text-white flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Strip */}
        <header className="px-5 sm:px-8 pt-5 pb-2 flex items-center justify-end gap-3">
          <Link
            href="/dashboard/notifications"
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-sm flex items-center justify-center text-[#14132F] hover:text-[#7135F5] transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard/wallet"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E6DCFF] shadow-[0_8px_24px_-6px_rgba(113,53,245,0.2)] text-xs font-extrabold text-[#14132F] hover:border-[#7135F5] transition-all"
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#FFC95C] to-[#F59E0B] flex items-center justify-center text-white">
              <Coins className="w-3 h-3" />
            </span>
            <span>{user.walletBalance ?? 0} Credits</span>
          </Link>
        </header>

        <main className="flex-1 px-5 sm:px-8 pb-8 pt-2 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
