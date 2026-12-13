'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { apiFetch } from '@/services/api';
import type { FAQItem } from '@/types';

export default function FaqPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    apiFetch<{ success: boolean; data: { faqs?: FAQItem[] } }>('/public/settings')
      .then((res) => setFaqs(res.data.faqs || []))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FE]">
      <Navbar />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-14">
        <div className="text-center mb-10">
          <span className="px-3.5 py-1 rounded-full bg-[#F3EEFF] text-[#6C3BF5] text-xs font-bold">
            Help Center
          </span>
          <h1 className="text-3xl font-extrabold text-[#111029] mt-3">Frequently Asked Questions</h1>
          <p className="text-sm text-[#64748B] mt-2">
            Answers to common questions about credits, unlocking contacts, and payments.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question} className="bg-white rounded-2xl border border-[#EAE8F4] overflow-hidden workora-card-shadow">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#111029]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#6C3BF5] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#64748B] leading-relaxed">{faq.answer}</div>
                )}
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
