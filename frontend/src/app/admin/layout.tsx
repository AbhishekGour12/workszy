'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  FolderKanban,
  Users,
  Package,
  CreditCard,
  MessageSquare,
  Settings,
  LogOut,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { WorkoraLogo } from '@/components/Navbar';

const ADMIN_NAV = [
  { label: 'Overview & Graphs', href: '/admin', icon: LayoutDashboard },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Jobs & Listings', href: '/admin/opportunities', icon: Briefcase },
  { label: 'Freelance Projects', href: '/admin/projects', icon: FolderKanban },
  { label: 'Payments & Orders', href: '/admin/payments', icon: CreditCard },
  { label: 'Contact Queries', href: '/admin/queries', icon: MessageSquare },
  { label: 'Credit Packages', href: '/admin/packages', icon: Package },
  { label: 'Settings & Password', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const isLoginRoute = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginRoute) return;
    if (!loading) {
      if (!user) {
        router.push('/admin/login');
      } else if (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN') {
        router.push('/dashboard');
      }
    }
  }, [loading, user, router, isLoginRoute]);

  if (isLoginRoute) {
    return <>{children}</>;
  }

  if (loading || !user || (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FE]">
        <div className="w-8 h-8 border-4 border-[#6C3BF5] border-t-transparent rounded-full animate-spin" />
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
      <aside
        className="w-full lg:w-[260px] text-white flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-white/10"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(113,53,245,0.34) 0%, transparent 55%), linear-gradient(180deg, #09081E 0%, #120B38 60%, #190F4B 100%)',
        }}
      >
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <WorkoraLogo darkText={false} />
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-[10px] font-extrabold shadow-md">
              <ShieldCheck className="w-3 h-3" />
              ADMIN
            </span>
          </div>

          <div className="p-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs text-[#C6C4DF] hover:text-white mb-4 px-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Website</span>
            </Link>

            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
              {ADMIN_NAV.map((item) => {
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

        <div className="hidden lg:block p-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <div className="text-sm font-bold truncate">{user.fullName}</div>
              <div className="text-xs text-slate-400 truncate">{user.role}</div>
            </div>
            <button
              onClick={() => {
                logout();
                router.push('/');
              }}
              title="Logout"
              className="p-2 rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
    </div>
  );
}
