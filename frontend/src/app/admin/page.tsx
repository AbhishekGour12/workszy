'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Briefcase,
  IndianRupee,
  Coins,
  Unlock,
  MessageSquare,
  TrendingUp,
  Star,
  ArrowUpRight,
} from 'lucide-react';
import { apiFetch } from '@/services/api';

interface AdminStats {
  kpis: {
    totalUsers: number;
    totalOpportunities: number;
    activeOpportunities: number;
    expiredOpportunities: number;
    totalRevenueInr: number;
    totalCreditsSold: number;
    totalCreditsConsumed: number;
    totalUnlocksCount: number;
    openTicketsCount: number;
  };
  charts: {
    opportunitiesByType: { name: string; value: number }[];
    opportunitiesByStatus: { name: string; value: number }[];
    paymentsTrend: { date: string; revenueInr: number; creditsSold: number; orders: number }[];
  };
  recentUsers: { id: string; email: string; status: string; createdAt: string; profile?: { fullName?: string } }[];
  recentPayments: {
    id: string;
    amountInr: number;
    creditsAmount: number;
    createdAt: string;
    user?: { email: string; profile?: { fullName?: string } };
    package?: { name: string };
  }[];
  topOpportunities: {
    id: string;
    title: string;
    opportunityType: string;
    unlocksCount: number;
    unlockCost: number;
    rating?: number;
    status: string;
  }[];
  recentUnlocks: {
    id: string;
    creditsSpent: number;
    createdAt: string;
    user?: { email: string; profile?: { fullName?: string } };
    opportunity?: { id: string; title: string; opportunityType: string; unlockCost: number; rating?: number };
  }[];
}

const TYPE_COLORS: Record<string, string> = {
  JOB: 'bg-[#6C3BF5]',
  FREELANCE: 'bg-blue-500',
  PROJECT: 'bg-emerald-500',
  INTERNSHIP: 'bg-amber-500',
  REMOTE: 'bg-cyan-500',
};

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminStats | null>(null);

  useEffect(() => {
    apiFetch<{ success: boolean; data: AdminStats }>('/admin/dashboard')
      .then((res) => setData(res.data))
      .catch(() => {});
  }, []);

  if (!data) {
    return <div className="h-96 rounded-2xl bg-white border border-[#EAE8F4] animate-pulse" />;
  }

  const kpis = [
    { label: 'Total Users', value: data.kpis.totalUsers, icon: Users, bg: 'bg-indigo-50 text-[#6C3BF5]', href: '/admin/users' },
    {
      label: 'Active / Total Listings',
      value: `${data.kpis.activeOpportunities} / ${data.kpis.totalOpportunities}`,
      icon: Briefcase,
      bg: 'bg-blue-50 text-blue-600',
      href: '/admin/opportunities',
    },
    { label: 'Total Revenue', value: `₹${data.kpis.totalRevenueInr}`, icon: IndianRupee, bg: 'bg-emerald-50 text-emerald-600', href: '/admin/payments' },
    {
      label: 'Credits Sold / Spent',
      value: `${data.kpis.totalCreditsSold} / ${data.kpis.totalCreditsConsumed}`,
      icon: Coins,
      bg: 'bg-amber-50 text-amber-600',
      href: '/admin/payments',
    },
    { label: 'Project Unlock Orders', value: data.kpis.totalUnlocksCount, icon: Unlock, bg: 'bg-purple-50 text-purple-600', href: '/admin/projects' },
    { label: 'Open Contact Queries', value: data.kpis.openTicketsCount, icon: MessageSquare, bg: 'bg-rose-50 text-rose-600', href: '/admin/queries' },
  ];

  const maxRev = Math.max(1, ...data.charts.paymentsTrend.map((d) => d.revenueInr));
  const totalOppType = Math.max(1, data.charts.opportunitiesByType.reduce((acc, c) => acc + c.value, 0));

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111029]">Admin Analytics &amp; Overview</h1>
          <p className="text-sm text-[#64748B] mt-0.5">Live platform metrics, revenue graphs, project orders, and marketplace activity.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/opportunities"
            className="px-4 py-2 rounded-xl bg-[#6C3BF5] text-white text-xs font-bold hover:opacity-95"
          >
            + Upload Job / Project
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Link
              key={k.label}
              href={k.href}
              className="bg-white rounded-2xl border border-[#EAE8F4] p-4 shadow-sm hover:border-[#6C3BF5]/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${k.bg}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#6C3BF5]" />
              </div>
              <div className="text-xl font-extrabold text-[#111029]">{k.value}</div>
              <div className="text-[11px] font-medium text-[#64748B] mt-0.5">{k.label}</div>
            </Link>
          );
        })}
      </div>

      {/* Graphs Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Credits Bar Graph */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-[#111029] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#6C3BF5]" />
                Revenue &amp; Credit Orders Trend
              </h2>
              <p className="text-xs text-[#64748B]">Recent paid credit package purchases (₹)</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
              ₹{data.kpis.totalRevenueInr} Total
            </span>
          </div>

          {data.charts.paymentsTrend.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-xs text-[#64748B] bg-slate-50 rounded-xl">
              No paid orders yet — revenue bars will populate as users purchase credits.
            </div>
          ) : (
            <div className="h-52 flex items-end gap-3 pt-4 border-b border-[#EAE8F4] pb-2">
              {data.charts.paymentsTrend.map((pt) => {
                const heightPct = Math.max(12, Math.round((pt.revenueInr / maxRev) * 100));
                return (
                  <div key={pt.date} className="flex-1 flex flex-col items-center gap-1.5 group">
                    <span className="text-[10px] font-bold text-[#111029] opacity-80 group-hover:opacity-100">
                      ₹{pt.revenueInr}
                    </span>
                    <div className="w-full max-w-[44px] h-36 bg-[#F3F1FC] rounded-t-xl flex items-end overflow-hidden">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="w-full bg-gradient-to-t from-[#5419E8] to-[#8A45FF] rounded-t-xl transition-all duration-500"
                        title={`${pt.date}: ₹${pt.revenueInr} (${pt.creditsSold} pts, ${pt.orders} orders)`}
                      />
                    </div>
                    <span className="text-[10px] text-[#64748B] font-medium">{pt.date.slice(5)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Listings Distribution by Type */}
        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#111029] mb-1">Listings by Category Type</h2>
            <p className="text-xs text-[#64748B] mb-5">Distribution across Jobs, Freelance &amp; Projects</p>
            <div className="space-y-3.5">
              {data.charts.opportunitiesByType.map((item) => {
                const pct = Math.round((item.value / totalOppType) * 100);
                return (
                  <div key={item.name}>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1">
                      <span className="text-[#111029]">{item.name}</span>
                      <span className="text-[#64748B]">{item.value} ({pct}%)</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#F3F1FC] overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full ${TYPE_COLORS[item.name] || 'bg-[#6C3BF5]'}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#EAE8F4] grid grid-cols-2 gap-2">
            {data.charts.opportunitiesByStatus.map((st) => (
              <div key={st.name} className="px-3 py-2 rounded-xl bg-[#F8F9FE] flex items-center justify-between text-xs">
                <span className="text-[#64748B] font-medium">{st.name}</span>
                <span className="font-bold text-[#111029]">{st.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project & Job Unlock Orders */}
      <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-[#111029]">Recent Project &amp; Job Unlock Orders</h2>
            <p className="text-xs text-[#64748B]">Users who spent credits to unlock client contact details</p>
          </div>
          <Link href="/admin/payments" className="text-xs font-bold text-[#6C3BF5] hover:underline">
            View Full Ledger →
          </Link>
        </div>
        {data.recentUnlocks.length === 0 ? (
          <p className="text-xs text-[#64748B] py-4">No unlock orders recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#EAE8F4] text-xs text-[#64748B]">
                  <th className="py-2.5 pr-4">User</th>
                  <th className="py-2.5 pr-4">Opportunity</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4">Stars</th>
                  <th className="py-2.5 pr-4">Credits Spent</th>
                  <th className="py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8F4]">
                {data.recentUnlocks.map((u) => (
                  <tr key={u.id}>
                    <td className="py-2.5 pr-4">
                      <div className="font-semibold text-[#111029]">{u.user?.profile?.fullName || 'User'}</div>
                      <div className="text-xs text-[#64748B]">{u.user?.email}</div>
                    </td>
                    <td className="py-2.5 pr-4 font-semibold text-[#111029]">{u.opportunity?.title || 'Deleted'}</td>
                    <td className="py-2.5 pr-4">
                      <span className="px-2 py-0.5 rounded-full bg-[#EDE7FF] text-[#5125D8] text-[10px] font-bold">
                        {u.opportunity?.opportunityType || '-'}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {u.opportunity?.rating ?? 5}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 font-bold text-[#6C3BF5]">{u.creditsSpent} pts</td>
                    <td className="py-2.5 text-xs text-[#64748B]">{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bottom 3 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#111029] mb-4">Recent Registrations</h2>
          <div className="space-y-3">
            {data.recentUsers.map((u) => (
              <div key={u.id} className="flex items-center justify-between text-sm border-b border-[#EAE8F4] pb-2 last:border-0">
                <div className="min-w-0">
                  <div className="font-semibold text-[#111029] truncate">{u.profile?.fullName || u.email}</div>
                  <div className="text-xs text-[#64748B] truncate">{u.email}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                  {u.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#111029] mb-4">Recent Credit Purchases</h2>
          {data.recentPayments.length === 0 ? (
            <p className="text-xs text-[#64748B] py-4">No payments recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {data.recentPayments.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm border-b border-[#EAE8F4] pb-2 last:border-0">
                  <div className="min-w-0">
                    <div className="font-semibold text-[#111029] truncate">
                      {p.user?.profile?.fullName || p.user?.email}
                    </div>
                    <div className="text-xs text-[#64748B]">{p.package?.name} ({p.creditsAmount} pts)</div>
                  </div>
                  <span className="font-bold text-emerald-600">₹{p.amountInr}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#111029] mb-4">Most Unlocked Listings</h2>
          <div className="space-y-3">
            {data.topOpportunities.map((o) => (
              <div key={o.id} className="flex items-center justify-between text-sm border-b border-[#EAE8F4] pb-2 last:border-0">
                <div className="min-w-0">
                  <div className="font-semibold text-[#111029] truncate">{o.title}</div>
                  <div className="text-xs text-[#64748B]">{o.opportunityType} • {o.unlockCost} pts • ★ {o.rating ?? 5}</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#6C3BF5] text-xs font-bold">
                  {o.unlocksCount} unlocks
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
