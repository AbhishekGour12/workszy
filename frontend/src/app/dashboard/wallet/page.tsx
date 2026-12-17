'use client';

import React, { Suspense, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Coins,
  CheckCircle2,
  AlertCircle,
  Download,
  CreditCard,
  Crown,
  Check,
  ArrowRight,
  Zap,
  Users,
  Target,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { CreditPackage, Wallet, WalletTransaction } from '@/types';
import {
  useRazorpayCreditCheckout,
  RazorpayGatewayModals,
  downloadOrderReceipt,
  type PaymentOrderSummary,
} from '@/components/RazorpayCheckoutModal';

function WalletContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const insufficient = searchParams.get('insufficient');
  const needed = searchParams.get('needed');
  const paymentRequestId = searchParams.get('payment_request_id');
  const paymentId = searchParams.get('payment_id');
  const paymentStatus = searchParams.get('payment_status');
  const { updateWalletBalance } = useAuth();

  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [packages, setPackages] = useState<CreditPackage[]>([]);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [orders, setOrders] = useState<PaymentOrderSummary[]>([]);

  const loadWalletData = useCallback(async () => {
    try {
      const [wRes, pRes, tRes, oRes] = await Promise.all([
        apiFetch<{ data: Wallet }>('/wallet'),
        apiFetch<{ data: CreditPackage[] }>('/wallet/packages'),
        apiFetch<{ data: { items: WalletTransaction[] } }>('/wallet/transactions'),
        apiFetch<{ data: PaymentOrderSummary[] }>('/wallet/orders'),
      ]);
      setWallet(wRes.data);
      updateWalletBalance(wRes.data.balance);
      setPackages(pRes.data);
      setTransactions(tRes.data.items);
      setOrders(oRes.data);
    } catch {
      // ignore
    }
  }, [updateWalletBalance]);

  const {
    buyingId,
    errorMsg,
    startCheckout,
    verifyInstamojoPayment,
    sandboxSession,
    completeSandboxPayment,
    closeSandbox,
    confirmedPayment,
    setConfirmedPayment,
  } = useRazorpayCreditCheckout(loadWalletData);

  useEffect(() => {
    loadWalletData();
  }, [loadWalletData]);

  useEffect(() => {
    if (paymentRequestId && paymentId) {
      verifyInstamojoPayment(paymentRequestId, paymentId, paymentStatus).finally(() => {
        router.replace('/dashboard/wallet');
      });
    }
  }, [paymentRequestId, paymentId, paymentStatus, verifyInstamojoPayment, router]);

  return (
    <div className="space-y-8">
      {insufficient && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>
            You need at least <strong>{needed} pts</strong> to unlock that freelance project. Choose a credit package below to top up your wallet!
          </span>
        </div>
      )}

      {confirmedPayment && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>
            <strong>+{confirmedPayment.credits} credits</strong> added! New balance: <strong>{confirmedPayment.walletBalance} pts</strong>.
          </span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Cosmic Dark-Purple Credit Pricing Showcase */}
      <section
        className="rounded-[30px] p-6 sm:p-8 relative overflow-hidden shadow-[0_24px_65px_-18px_rgba(17,12,62,0.55)]"
        style={{
          background:
            'radial-gradient(circle at 12% 72%, rgba(138,69,255,0.45) 0%, transparent 45%), radial-gradient(circle at 85% 20%, rgba(115,199,255,0.28) 0%, transparent 45%), linear-gradient(135deg, #09081E 0%, #160D42 50%, #24126B 100%)',
        }}
      >
        <div className="text-center max-w-2xl mx-auto relative z-10 mb-7">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#FFE18D] mb-3">
            <Crown className="w-3.5 h-3.5" />
            <span>Workszy Credits</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Unlock More Opportunities with{' '}
            <span className="bg-gradient-to-r from-[#B49AFF] to-[#73C7FF] bg-clip-text text-transparent">
              Workszy Credits
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-[#C6C4DF] mt-2">
            Choose a credit package and pay securely via Razorpay (UPI, Cards, Netbanking, Wallets).
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch relative z-10">
          {/* 3D Glossy Wallet + Floating Coins */}
          <div className="hidden xl:flex xl:col-span-2 items-center justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-40 h-44"
            >
              <svg viewBox="0 0 180 190" className="w-full h-full drop-shadow-[0_18px_36px_rgba(113,53,245,0.65)]">
                <defs>
                  <linearGradient id="walletBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B49AFF" />
                    <stop offset="55%" stopColor="#7135F5" />
                    <stop offset="100%" stopColor="#4338CA" />
                  </linearGradient>
                  <linearGradient id="coinGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE18D" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <ellipse cx="90" cy="172" rx="68" ry="10" fill="#8A45FF" opacity="0.35" />
                <circle cx="132" cy="42" r="20" fill="url(#coinGoldGrad)" />
                <text x="125" y="48" fill="#fff" fontSize="16" fontWeight="bold">★</text>
                <circle cx="145" cy="92" r="14" fill="url(#coinGoldGrad)" />
                <rect x="20" y="65" width="115" height="92" rx="22" fill="url(#walletBodyGrad)" />
                <rect x="85" y="96" width="56" height="30" rx="12" fill="#4C1D95" stroke="#C4B5FD" strokeWidth="2" />
                <circle cx="102" cy="111" r="6" fill="#FFE18D" />
                <text x="42" y="122" fill="#fff" fontSize="24" fontWeight="900">W</text>
              </svg>
            </motion.div>
          </div>

          {/* 4 Credit Packages */}
          <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-4 flex flex-col justify-between relative transition-transform hover:-translate-y-1 ${
                  pkg.isPopular
                    ? 'bg-gradient-to-b from-[#7C3AED] to-[#4C1D95] text-white border border-[#B49AFF]/60 shadow-[0_18px_40px_rgba(113,53,245,0.5)]'
                    : 'bg-white/95 backdrop-blur-xl text-[#14132F] border border-white'
                }`}
              >
                {pkg.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#6338F5] border border-white/30 text-white text-[10px] font-extrabold whitespace-nowrap shadow-md">
                    Most Popular
                  </span>
                )}
                <div>
                  <div className="text-base font-extrabold">{pkg.name}</div>
                  <p className={`text-[11px] mt-1 leading-snug ${pkg.isPopular ? 'text-[#E6DCFF]' : 'text-[#656783]'}`}>
                    {pkg.description || 'Unlock client contact details.'}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-2xl font-extrabold">₹{pkg.priceInr}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        pkg.isPopular ? 'bg-white/20 text-white' : 'bg-[#EDE7FF] text-[#6735E8]'
                      }`}
                    >
                      {pkg.credits} Credits
                    </span>
                  </div>
                  <ul className={`mt-3 space-y-1.5 text-[11px] ${pkg.isPopular ? 'text-[#EDE7FF]' : 'text-[#475569]'}`}>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Unlock client details</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Direct WhatsApp &amp; Email</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Never expires</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={buyingId === pkg.id}
                  onClick={() => startCheckout(pkg)}
                  className={`mt-4 w-full py-2.5 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center gap-1 transition-all disabled:opacity-60 ${
                    pkg.isPopular
                      ? 'bg-white text-[#5419E8] hover:bg-[#F8F7FF]'
                      : 'border border-[#D8CCFF] text-[#6735E8] hover:bg-[#7135F5] hover:text-white'
                  }`}
                >
                  <span>{buyingId === pkg.id ? 'Opening...' : 'Buy Credits'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Why Use Credits Sidebar Card */}
          <div className="xl:col-span-3 bg-white/92 backdrop-blur-xl rounded-2xl border border-white p-5 text-[#14132F] flex flex-col justify-between">
            <div>
              <div className="text-sm font-extrabold flex items-center gap-1.5 mb-4">
                <Zap className="w-4 h-4 text-[#FFC95C] fill-[#FFC95C]" />
                <span>Why Use Credits?</span>
              </div>
              <div className="space-y-3 text-xs font-semibold text-[#334155]">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#EDE7FF] text-[#6735E8] flex items-center justify-center shrink-0">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <span>Access verified client contacts</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#E6EFFF] text-[#4338CA] flex items-center justify-center shrink-0">
                    <Target className="w-3.5 h-3.5" />
                  </div>
                  <span>Apply to high-quality projects</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <span>Get direct &amp; fast responses</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span>Secure &amp; transparent usage</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#EFEFFF] text-[11px] text-[#656783]">
              Balance: <strong className="text-[#6735E8]">{wallet?.balance ?? 0} pts</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Wallet Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-5 shadow-sm">
          <div className="text-xs text-[#656783]">Available Balance</div>
          <div className="text-2xl font-extrabold text-[#14132F] mt-1 flex items-center gap-2">
            <Coins className="w-5 h-5 text-[#7135F5]" />
            <span>{wallet?.balance ?? 0} pts</span>
          </div>
        </div>
        <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-5 shadow-sm">
          <div className="text-xs text-[#656783]">Total Credits Purchased</div>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">{wallet?.totalPurchased ?? 0} pts</div>
        </div>
        <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-5 shadow-sm">
          <div className="text-xs text-[#656783]">Total Credits Used</div>
          <div className="text-2xl font-extrabold text-[#7135F5] mt-1">{wallet?.totalSpent ?? 0} pts</div>
        </div>
      </div>

      {/* Payment Orders & Receipts */}
      <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-6 shadow-sm">
        <h2 className="text-base font-extrabold text-[#14132F] mb-4 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-[#7135F5]" />
          Payment History &amp; Receipts
        </h2>
        {orders.length === 0 ? (
          <p className="text-sm text-[#656783] py-4">No credit purchases yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#EFEFFF] text-xs text-[#656783]">
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Package</th>
                  <th className="py-2.5 pr-4">Amount</th>
                  <th className="py-2.5 pr-4">Credits</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFFF]">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 pr-4 text-xs text-[#656783]">{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 pr-4 font-semibold text-[#14132F]">{o.package?.name || 'Package'}</td>
                    <td className="py-3 pr-4 font-bold">₹{o.amountInr}</td>
                    <td className="py-3 pr-4 text-[#7135F5] font-bold">+{o.creditsAmount} pts</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          o.status === 'PAID' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      {o.status === 'PAID' && (
                        <button
                          onClick={() => downloadOrderReceipt(o)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7135F5] hover:underline"
                        >
                          <Download className="w-3.5 h-3.5" /> Receipt
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Credit Ledger */}
      <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white p-6 shadow-sm">
        <h2 className="text-base font-extrabold text-[#14132F] mb-4">Credit Transaction Ledger</h2>
        {transactions.length === 0 ? (
          <p className="text-sm text-[#656783] py-4">No credit activity recorded yet.</p>
        ) : (
          <div className="divide-y divide-[#EFEFFF]">
            {transactions.map((tx) => (
              <div key={tx.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <div className="font-semibold text-[#14132F]">{tx.description}</div>
                  <div className="text-xs text-[#656783]">{new Date(tx.createdAt).toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className={`font-extrabold ${tx.direction === 'CREDIT' ? 'text-emerald-600' : 'text-[#7135F5]'}`}>
                    {tx.direction === 'CREDIT' ? '+' : '-'}
                    {tx.amount} pts
                  </div>
                  <div className="text-[11px] text-[#656783]">Bal: {tx.balanceAfter} pts</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <RazorpayGatewayModals
        sandboxSession={sandboxSession}
        onConfirmSandbox={completeSandboxPayment}
        onCloseSandbox={closeSandbox}
        confirmedPayment={confirmedPayment}
        onCloseConfirmed={() => setConfirmedPayment(null)}
      />
    </div>
  );
}

export default function WalletPage() {
  return (
    <Suspense fallback={<div className="h-64 bg-white/80 rounded-2xl animate-pulse" />}>
      <WalletContent />
    </Suspense>
  );
}
