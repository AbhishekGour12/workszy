'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Coins,
  Unlock,
  Bookmark,
  TrendingUp,
  Briefcase,
  Code2,
  Plus,
} from 'lucide-react';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { WalletTransaction, Opportunity } from '@/types';

const ACTIVITY_POINTS = [
  { day: 'Mon', val: 6 },
  { day: 'Tue', val: 8 },
  { day: 'Wed', val: 11 },
  { day: 'Thu', val: 8 },
  { day: 'Fri', val: 17 },
  { day: 'Sat', val: 14 },
  { day: 'Sun', val: 19 },
];

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState({
    walletBalance: 0,
    totalPurchased: 0,
    totalSpent: 0,
    unlockedCount: 0,
    savedCount: 0,
  });
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [recentOpps, setRecentOpps] = useState<Opportunity[]>([]);

  useEffect(() => {
    apiFetch<{ success: boolean; data: typeof summary }>('/user/summary')
      .then((r) => setSummary(r.data))
      .catch(() => {});

    apiFetch<{ success: boolean; data: { items: WalletTransaction[] } }>('/wallet/transactions?limit=5')
      .then((r) => setTransactions(r.data.items))
      .catch(() => {});

    apiFetch<{ success: boolean; data: { items: Opportunity[] } }>('/opportunities?limit=3')
      .then((r) => setRecentOpps(r.data.items))
      .catch(() => {});
  }, []);

  const firstName = (user?.fullName || 'there').split(' ')[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14132F]">
          Good Morning, {firstName}! 👋
        </h1>
        <p className="text-sm text-[#656783] mt-1">
          Discover new opportunities and grow your career today.
        </p>
      </div>

      {/* 4 Glass KPI Cards matching Reference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-5 shadow-[0_14px_34px_-12px_rgba(113,53,245,0.16)]"
        >
          <div className="w-10 h-10 rounded-xl bg-[#EDE7FF] text-[#6735E8] flex items-center justify-center mb-3">
            <Unlock className="w-5 h-5" />
          </div>
          <div className="text-2xl font-extrabold text-[#14132F]">{summary.unlockedCount}</div>
          <div className="text-xs font-medium text-[#656783] mt-0.5">Unlocked Projects</div>
          <div className="mt-3 inline-flex px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
            Active Contacts
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-5 shadow-[0_14px_34px_-12px_rgba(113,53,245,0.16)]"
        >
          <div className="w-10 h-10 rounded-xl bg-[#E6EFFF] text-[#4338CA] flex items-center justify-center mb-3">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="text-2xl font-extrabold text-[#14132F]">{summary.totalPurchased}</div>
          <div className="text-xs font-medium text-[#656783] mt-0.5">Credits Purchased</div>
          <div className="mt-3 inline-flex px-2.5 py-0.5 rounded-full bg-[#E6EFFF] text-[#4338CA] text-[11px] font-bold">
            Spent: {summary.totalSpent} pts
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-5 shadow-[0_14px_34px_-12px_rgba(113,53,245,0.16)]"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
            <Bookmark className="w-5 h-5" />
          </div>
          <div className="text-2xl font-extrabold text-[#14132F]">{summary.savedCount}</div>
          <div className="text-xs font-medium text-[#656783] mt-0.5">Saved Opportunities</div>
          <Link
            href="/dashboard/saved"
            className="mt-3 inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[11px] font-bold hover:underline"
          >
            View Saved →
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-5 shadow-[0_14px_34px_-12px_rgba(113,53,245,0.16)]"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F0ECFF] to-[#E6DCFF] text-[#6735E8] flex items-center justify-center mb-3">
            <Coins className="w-5 h-5" />
          </div>
          <div className="text-2xl font-extrabold text-[#14132F]">{summary.walletBalance}</div>
          <div className="text-xs font-medium text-[#656783] mt-0.5">Wallet Credits</div>
          <Link
            href="/dashboard/wallet"
            className="mt-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EDE7FF] text-[#5419E8] text-[11px] font-bold hover:bg-[#7135F5] hover:text-white transition-colors"
          >
            <Plus className="w-3 h-3" /> Add Credits
          </Link>
        </motion.div>
      </div>

      {/* My Activity Chart + Recommended for You */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white/85 backdrop-blur-xl rounded-[24px] border border-white p-6 shadow-[0_18px_45px_-14px_rgba(113,53,245,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-[#14132F]">My Activity</h2>
            <span className="px-3 py-1 rounded-full bg-[#F8F7FF] border border-[#E6DCFF] text-[11px] font-semibold text-[#656783]">
              Last 7 Days
            </span>
          </div>

          <div className="relative h-52 w-full pt-2">
            <svg viewBox="0 0 360 150" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="dashActivityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8A45FF" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#8A45FF" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {[30, 65, 100, 135].map((y) => (
                <line key={y} x1="20" y1={y} x2="350" y2={y} stroke="#EFEFFF" strokeWidth="1" />
              ))}
              <path
                d="M 28 112 C 60 105, 80 88, 125 82 C 165 76, 175 104, 210 70 C 245 36, 265 78, 295 66 C 318 56, 332 34, 345 26 L 345 135 L 28 135 Z"
                fill="url(#dashActivityFill)"
              />
              <path
                d="M 28 112 C 60 105, 80 88, 125 82 C 165 76, 175 104, 210 70 C 245 36, 265 78, 295 66 C 318 56, 332 34, 345 26"
                fill="none"
                stroke="#7135F5"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {[
                [28, 112],
                [80, 94],
                [125, 82],
                [175, 92],
                [235, 50],
                [295, 66],
                [345, 26],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#fff" stroke="#7135F5" strokeWidth="2.5" />
              ))}
            </svg>
            <div className="flex justify-between px-4 text-[11px] font-medium text-[#656783] -mt-3">
              {ACTIVITY_POINTS.map((p) => (
                <span key={p.day}>{p.day}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended for You */}
        <div className="lg:col-span-6 bg-white/85 backdrop-blur-xl rounded-[24px] border border-white p-6 shadow-[0_18px_45px_-14px_rgba(113,53,245,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-[#14132F]">Recommended for You</h2>
            <Link href="/opportunities" className="text-xs font-bold text-[#7135F5] hover:underline">
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {recentOpps.map((opp) => {
              const isProj = ['FREELANCE', 'PROJECT'].includes(opp.opportunityType);
              return (
                <Link
                  key={opp.id}
                  href={`/opportunities/${opp.id}`}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8F7FF] border border-[#EDE7FF] hover:border-[#7135F5] transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isProj ? 'bg-[#EDE7FF] text-[#6735E8]' : 'bg-[#14132F] text-white'
                      }`}
                    >
                      {isProj ? <Code2 className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#14132F] truncate group-hover:text-[#7135F5]">
                        {opp.title}
                      </div>
                      <div className="text-xs text-[#656783] truncate">
                        {opp.publicCompanyName || 'Verified Client'} • {opp.opportunityType}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      isProj ? 'bg-[#EDE7FF] text-[#6735E8]' : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {isProj ? `${opp.unlockCost} pts` : 'Free'}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white/85 backdrop-blur-xl rounded-[24px] border border-white p-6 shadow-[0_18px_45px_-14px_rgba(113,53,245,0.15)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-[#14132F]">Recent Wallet Transactions</h2>
          <Link href="/dashboard/wallet" className="text-xs font-bold text-[#7135F5] hover:underline">
            View Full Ledger →
          </Link>
        </div>
        {transactions.length === 0 ? (
          <p className="text-xs text-[#656783] py-4 text-center">No transactions recorded yet.</p>
        ) : (
          <div className="divide-y divide-[#EFEFFF]">
            {transactions.map((tx) => (
              <div key={tx.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <div className="font-semibold text-[#14132F]">{tx.description}</div>
                  <div className="text-xs text-[#656783]">{new Date(tx.createdAt).toLocaleString()}</div>
                </div>
                <span className={`font-extrabold ${tx.direction === 'CREDIT' ? 'text-emerald-600' : 'text-[#6735E8]'}`}>
                  {tx.direction === 'CREDIT' ? '+' : '-'}
                  {tx.amount} pts
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
