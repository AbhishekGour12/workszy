'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Building2,
  Wallet as WalletIcon,
  CheckCircle2,
  Download,
  Lock,
  Loader2,
} from 'lucide-react';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { CreditPackage } from '@/types';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
    };
  }
}

export interface PaymentOrderSummary {
  id: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  amountInr: number;
  creditsAmount: number;
  status: string;
  receiptNumber?: string;
  createdAt: string;
  package?: { name: string };
}

interface SandboxSession {
  orderId: string;
  pkg: CreditPackage;
}

interface ConfirmedState {
  packageName: string;
  credits: number;
  amountInr: number;
  walletBalance: number;
  order?: PaymentOrderSummary;
}

export function useRazorpayCreditCheckout(onSuccess?: () => Promise<void> | void) {
  const router = useRouter();
  const { user, updateWalletBalance } = useAuth();
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [sandboxSession, setSandboxSession] = useState<SandboxSession | null>(null);
  const [confirmedPayment, setConfirmedPayment] = useState<ConfirmedState | null>(null);

  const loadRazorpayScript = useCallback(
    () =>
      new Promise<boolean>((resolve) => {
        if (typeof window !== 'undefined' && window.Razorpay) return resolve(true);
        const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
        if (existing) {
          existing.addEventListener('load', () => resolve(true), { once: true });
          existing.addEventListener('error', () => resolve(false), { once: true });
          return;
        }
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      }),
    []
  );

  useEffect(() => {
    loadRazorpayScript();
  }, [loadRazorpayScript]);

  const startCheckout = async (pkg: CreditPackage) => {
    setErrorMsg('');
    if (!user) {
      router.push(`/login?redirect=/dashboard/wallet?package=${pkg.id}`);
      return;
    }

    setBuyingId(pkg.id);
    try {
      const orderRes = await apiFetch<{
        success: boolean;
        data: {
          orderId: string;
          amount: number;
          currency: string;
          keyId: string;
          isDemoMode: boolean;
        };
      }>('/wallet/create-order', {
        method: 'POST',
        body: JSON.stringify({
          packageId: pkg.id,
          idempotencyKey: `${pkg.id}-${Date.now()}`,
        }),
      });

      const { orderId, amount, currency, keyId, isDemoMode } = orderRes.data;

      if (isDemoMode) {
        // Open interactive Razorpay-style Gateway Modal when Razorpay keys are not yet configured in .env
        setSandboxSession({ orderId, pkg });
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setErrorMsg('Failed to load Razorpay Checkout. Please check your internet connection.');
        setBuyingId(null);
        return;
      }

      const rzp = new window.Razorpay({
        key: keyId,
        amount,
        currency,
        name: 'Workszy',
        description: `${pkg.name} — ${pkg.credits} Credits`,
        order_id: orderId,
        prefill: {
          name: user.fullName || '',
          email: user.email || '',
        },
        retry: { enabled: true, max_count: 3 },
        modal: {
          confirm_close: true,
          escape: true,
          backdropclose: false,
          ondismiss: () => setBuyingId(null),
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await apiFetch<{
              message: string;
              data: { walletBalance: number; order: PaymentOrderSummary };
            }>('/wallet/verify-payment', {
              method: 'POST',
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });
            updateWalletBalance(verifyRes.data.walletBalance);
            setConfirmedPayment({
              packageName: pkg.name,
              credits: pkg.credits,
              amountInr: pkg.priceInr,
              walletBalance: verifyRes.data.walletBalance,
              order: verifyRes.data.order,
            });
            if (onSuccess) await onSuccess();
          } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Payment verification failed');
          } finally {
            setBuyingId(null);
          }
        },
        theme: { color: '#7135F5' },
      });

      rzp.on('payment.failed', (resp) => {
        setErrorMsg(resp.error?.description || 'Payment failed. Please try again.');
        setBuyingId(null);
      });

      rzp.open();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to initiate payment');
      setBuyingId(null);
    }
  };

  const completeSandboxPayment = async () => {
    if (!sandboxSession) return;
    const { orderId, pkg } = sandboxSession;
    try {
      const verifyRes = await apiFetch<{
        success: boolean;
        message: string;
        data: { walletBalance: number; order: PaymentOrderSummary };
      }>('/wallet/verify-payment', {
        method: 'POST',
        body: JSON.stringify({
          razorpayOrderId: orderId,
          razorpayPaymentId: `pay_rzp_${Date.now()}`,
          razorpaySignature: 'demo_signature',
        }),
      });
      updateWalletBalance(verifyRes.data.walletBalance);
      setSandboxSession(null);
      setBuyingId(null);
      setConfirmedPayment({
        packageName: pkg.name,
        credits: pkg.credits,
        amountInr: pkg.priceInr,
        walletBalance: verifyRes.data.walletBalance,
        order: verifyRes.data.order,
      });
      if (onSuccess) await onSuccess();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Payment verification failed');
      setSandboxSession(null);
      setBuyingId(null);
    }
  };

  const closeSandbox = () => {
    setSandboxSession(null);
    setBuyingId(null);
  };

  return {
    buyingId,
    errorMsg,
    setErrorMsg,
    startCheckout,
    sandboxSession,
    completeSandboxPayment,
    closeSandbox,
    confirmedPayment,
    setConfirmedPayment,
  };
}

export function downloadOrderReceipt(order: PaymentOrderSummary) {
  const content = [
    'WORKSZY PAYMENT RECEIPT',
    '=======================',
    `Receipt No: ${order.receiptNumber || order.id}`,
    `Date: ${new Date(order.createdAt).toLocaleString()}`,
    `Package: ${order.package?.name || 'Credit Package'}`,
    `Credits Added: ${order.creditsAmount} pts`,
    `Amount Paid: INR ${order.amountInr}`,
    `Payment ID: ${order.razorpayPaymentId || 'N/A'}`,
    `Order ID: ${order.razorpayOrderId}`,
    `Status: ${order.status}`,
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${order.receiptNumber || 'workora-receipt'}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export function RazorpayGatewayModals({
  sandboxSession,
  onConfirmSandbox,
  onCloseSandbox,
  confirmedPayment,
  onCloseConfirmed,
}: {
  sandboxSession: SandboxSession | null;
  onConfirmSandbox: () => Promise<void>;
  onCloseSandbox: () => void;
  confirmedPayment: ConfirmedState | null;
  onCloseConfirmed: () => void;
}) {
  const { user } = useAuth();
  const [method, setMethod] = useState<'upi' | 'card' | 'netbanking' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState('success@razorpay');
  const [processing, setProcessing] = useState(false);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    try {
      await new Promise((r) => setTimeout(r, 700));
      await onConfirmSandbox();
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      {/* Interactive Razorpay-style Checkout Modal (when live keys aren't in .env yet) */}
      <AnimatePresence>
        {sandboxSession && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="bg-white w-full sm:max-w-[440px] rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-2xl border border-[#E6DCFF]"
            >
              {/* Razorpay Header */}
              <div
                className="p-5 text-white flex items-center justify-between"
                style={{ background: 'linear-gradient(135deg, #09081E 0%, #5419E8 100%)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center font-extrabold text-lg">
                    W
                  </div>
                  <div>
                    <div className="text-sm font-extrabold">Workszy Credits</div>
                    <div className="text-[11px] text-[#E6DCFF]">
                      {sandboxSession.pkg.name} • {sandboxSession.pkg.credits} Credits
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-lg font-extrabold">₹{sandboxSession.pkg.priceInr}</div>
                    <div className="text-[10px] text-[#C6C4DF]">Razorpay Checkout</div>
                  </div>
                  <button
                    type="button"
                    onClick={onCloseSandbox}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <form onSubmit={handlePay} className="p-5 space-y-4">
                <div className="px-3 py-2 rounded-xl bg-[#F8F7FF] border border-[#EDE7FF] flex items-center justify-between text-[11px] text-[#656783]">
                  <span className="truncate">{user?.email}</span>
                  <span className="font-mono text-[10px] text-[#6735E8]">{sandboxSession.orderId.slice(0, 16)}</span>
                </div>

                {/* Payment Method Tabs */}
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: 'upi' as const, label: 'UPI / QR', icon: Smartphone },
                    { id: 'card' as const, label: 'Card', icon: CreditCard },
                    { id: 'netbanking' as const, label: 'Bank', icon: Building2 },
                    { id: 'wallet' as const, label: 'Wallet', icon: WalletIcon },
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = method === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMethod(m.id)}
                        className={`py-2.5 px-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 transition-all ${
                          active
                            ? 'bg-[#EDE7FF] border-[#7135F5] text-[#5419E8]'
                            : 'bg-white border-[#EAE8F4] text-[#656783]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>

                {method === 'upi' && (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
                      {['GPay', 'PhonePe', 'Paytm'].map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setUpiId(`${app.toLowerCase()}@okaxis`)}
                          className="py-2 rounded-xl border border-[#EAE8F4] hover:border-[#7135F5] text-[#14132F]"
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#14132F] mb-1">UPI ID / VPA</label>
                      <input
                        type="text"
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] text-sm focus:outline-none focus:ring-2 focus:ring-[#7135F5]"
                      />
                    </div>
                  </div>
                )}

                {method === 'card' && (
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      required
                      defaultValue="4111 1111 1111 1111"
                      placeholder="Card Number"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] text-sm"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        defaultValue="12/28"
                        placeholder="MM/YY"
                        className="px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] text-sm"
                      />
                      <input
                        type="password"
                        required
                        defaultValue="123"
                        placeholder="CVV"
                        className="px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] text-sm"
                      />
                    </div>
                  </div>
                )}

                {method === 'netbanking' && (
                  <select className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] text-sm bg-white">
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>State Bank of India</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                )}

                {method === 'wallet' && (
                  <select className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] text-sm bg-white">
                    <option>Amazon Pay</option>
                    <option>PhonePe Wallet</option>
                    <option>Paytm Wallet</option>
                    <option>Freecharge</option>
                  </select>
                )}

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-sm font-bold shadow-[0_10px_24px_rgba(113,53,245,0.4)] hover:opacity-95 flex items-center justify-center gap-2 disabled:opacity-60 min-h-[44px]"
                >
                  {processing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Payment...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Pay ₹{sandboxSession.pkg.priceInr} Securely</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#656783]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>256-bit Secured • Razorpay Sandbox Mode (Add live keys in .env anytime)</span>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payment Confirmed Celebration Modal */}
      {confirmedPayment && (
        <div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[28px] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#E6DCFF] text-center relative"
          >
            <button
              onClick={onCloseConfirmed}
              className="absolute right-4 top-4 p-2 rounded-full hover:bg-slate-100 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-[#14132F]">Payment Confirmed!</h3>
            <p className="text-xs text-[#656783] mt-1">
              {confirmedPayment.packageName} • ₹{confirmedPayment.amountInr}
            </p>
            <div className="mt-5 p-4 rounded-2xl bg-[#F8F7FF] border border-[#EDE7FF] grid grid-cols-2 gap-3">
              <div>
                <div className="text-[11px] text-[#656783]">Credits Added</div>
                <div className="text-lg font-extrabold text-emerald-600">+{confirmedPayment.credits} pts</div>
              </div>
              <div>
                <div className="text-[11px] text-[#656783]">New Balance</div>
                <div className="text-lg font-extrabold text-[#7135F5]">{confirmedPayment.walletBalance} pts</div>
              </div>
            </div>
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              {confirmedPayment.order && (
                <button
                  type="button"
                  onClick={() => confirmedPayment.order && downloadOrderReceipt(confirmedPayment.order)}
                  className="flex-1 py-3 rounded-xl border border-[#D8CCFF] text-[#6735E8] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> Download Receipt
                </button>
              )}
              <button
                type="button"
                onClick={onCloseConfirmed}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-xs font-bold"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
