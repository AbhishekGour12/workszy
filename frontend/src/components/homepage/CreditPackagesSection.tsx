'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import type { CreditPackage } from '@/types';
import { useRazorpayCreditCheckout, RazorpayGatewayModals } from '@/components/RazorpayCheckoutModal';

const PACKAGE_PERKS = [
  ['Basic access', 'Standard support'],
  ['More opportunities', 'Priority support'],
  ['Premium access', 'Priority support'],
  ['Unlimited access', 'VIP support'],
];

function PurpleGem3D({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className}>
      <defs>
        <linearGradient id="gemTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#7135F5" />
        </linearGradient>
        <linearGradient id="gemSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A45FF" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
      </defs>
      <polygon points="32,6 54,20 54,44 32,58 10,44 10,20" fill="url(#gemSide)" />
      <polygon points="32,6 54,20 32,30 10,20" fill="url(#gemTop)" />
      <polygon points="32,30 54,20 54,44 32,58" fill="#5720DC" opacity="0.7" />
    </svg>
  );
}

export default function CreditPackagesSection({ packages }: { packages: CreditPackage[] }) {
  const {
    buyingId,
    errorMsg,
    startCheckout,
    sandboxSession,
    completeSandboxPayment,
    closeSandbox,
    confirmedPayment,
    setConfirmedPayment,
  } = useRazorpayCreditCheckout();

  return (
    <section
      className="py-16 relative overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(circle at 50% 18%, rgba(113, 53, 245, 0.42) 0%, transparent 55%), radial-gradient(circle at 12% 85%, rgba(115, 199, 255, 0.22) 0%, transparent 45%), linear-gradient(135deg, #09081E 0%, #150D3A 52%, #24115C 100%)',
      }}
    >
      {/* Sweeping Dark Silk Wave Lines */}
      <svg className="pointer-events-none absolute inset-0 w-full h-full opacity-35" viewBox="0 0 1200 500" fill="none" preserveAspectRatio="none">
        <path d="M-80 140 C 300 40, 820 260, 1280 90" stroke="rgba(165, 106, 255, 0.35)" strokeWidth="1.8" />
        <path d="M-80 410 C 380 280, 760 470, 1280 310" stroke="rgba(115, 199, 255, 0.28)" strokeWidth="2" />
      </svg>

      {/* Faceted 3D Purple Crystal Gems */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [10, 16, 10] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-8 left-6 sm:left-16 w-14 h-14 drop-shadow-[0_0_24px_rgba(138,69,255,0.65)]"
      >
        <PurpleGem3D className="w-full h-full" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0], rotate: [-14, -8, -14] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 right-6 sm:right-16 w-12 h-12 drop-shadow-[0_0_24px_rgba(115,199,255,0.55)]"
      >
        <PurpleGem3D className="w-full h-full" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#C6C4DF] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#A56AFF]" />
            <span>Flexible Plans</span>
          </span>
          <h2 className="text-2xl sm:text-[36px] font-extrabold mt-3 leading-tight">
            Unlock More Opportunities <br className="hidden sm:block" />
            with Workora Credits
          </h2>
          <p className="text-xs sm:text-sm text-[#C6C4DF] mt-2">
            Choose a credit package and get access to exclusive client contacts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5">
          {packages.slice(0, 4).map((pkg, idx) => {
            const isPopular = idx === 1 || pkg.isPopular;
            const perks = PACKAGE_PERKS[idx] || PACKAGE_PERKS[0];

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className={`relative rounded-[24px] p-6 flex flex-col justify-between backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#2B1B6E]/90 to-[#140E3A]/95 border-2 border-[#8A45FF] shadow-[0_20px_50px_rgba(113,53,245,0.45)]'
                    : 'bg-white/[0.06] border border-white/15 hover:border-white/30'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white text-[11px] font-bold shadow-md whitespace-nowrap">
                    Most Popular
                  </span>
                )}

                <div className="text-center">
                  <div className="text-sm font-semibold text-[#C6C4DF]">{pkg.name}</div>
                  <div className="text-4xl font-extrabold text-white mt-2">₹{pkg.priceInr}</div>
                  <div className="text-xs font-semibold text-[#B49AFF] mt-1">{pkg.credits} Credits</div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-left text-xs text-[#C6C4DF]">
                    {perks.map((perk) => (
                      <div key={perk} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#73C7FF] shrink-0" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={buyingId === pkg.id}
                  onClick={() => startCheckout(pkg)}
                  className={`mt-6 w-full py-2.5 rounded-xl text-center text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-60 min-h-[44px] ${
                    isPopular
                      ? 'bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white shadow-lg shadow-[#7135F5]/40 hover:opacity-95'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                  }`}
                >
                  <span>{buyingId === pkg.id ? 'Opening Razorpay...' : 'Buy Now'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {errorMsg && (
          <p className="mt-4 text-center text-xs text-red-300 font-semibold">{errorMsg}</p>
        )}
      </div>

      <RazorpayGatewayModals
        sandboxSession={sandboxSession}
        onConfirmSandbox={completeSandboxPayment}
        onCloseSandbox={closeSandbox}
        confirmedPayment={confirmedPayment}
        onCloseConfirmed={() => setConfirmedPayment(null)}
      />
    </section>
  );
}
