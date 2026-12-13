'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '@/types';

export default function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-[#F9F7FF] to-[#F0ECFF]/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#8A45FF]/50" />
            <span className="px-4 py-1 rounded-full bg-white/85 border border-[#E6DCFF] text-[#6735E8] text-xs font-bold shadow-sm">
              Got Questions?
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#8A45FF]/50" />
          </div>
          <h2 className="text-3xl sm:text-[34px] font-extrabold text-[#14132F]">
            Frequently Asked{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(90deg, #A56AFF, #6338FF, #7AABFF)' }}
            >
              Questions
            </span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="bg-white/80 backdrop-blur-xl rounded-[20px] border border-[#E6DCFF] overflow-hidden shadow-[0_8px_28px_-12px_rgba(20,19,47,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#14132F]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#7135F5] transition-transform shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-[#656783] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
