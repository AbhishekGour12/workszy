'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Unlock, Mail, Phone, ExternalLink, MessageCircle, ArrowRight } from 'lucide-react';
import { apiFetch } from '@/services/api';
import type { Opportunity } from '@/types';

interface UnlockedItem {
  unlockId: string;
  unlockedAt: string;
  pointsSpent: number;
  opportunity: Opportunity;
}

export default function UnlockedPage() {
  const [items, setItems] = useState<UnlockedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; data: UnlockedItem[] }>('/opportunities/unlocked')
      .then((res) => setItems(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">My Unlocked Opportunities</h1>
        <p className="text-sm text-[#64748B] mt-1">
          All opportunities you&apos;ve unlocked with direct client contact details.
        </p>
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-white border border-[#EAE8F4] animate-pulse" />
      ) : items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#EAE8F4] p-12 text-center">
          <Unlock className="w-10 h-10 text-[#6C3BF5]/40 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#111029]">No unlocked opportunities yet</h3>
          <p className="text-sm text-[#64748B] mt-1">
            Explore jobs and freelance projects and unlock direct contacts using credits.
          </p>
          <Link
            href="/opportunities"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6C3BF5] text-white text-sm font-semibold"
          >
            Browse Opportunities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => {
            const opp = item.opportunity;
            const pd = opp.privateDetails;
            return (
              <div
                key={item.unlockId}
                className="bg-white rounded-2xl border border-[#EAE8F4] p-6 workora-card-shadow space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        Unlocked • {item.pointsSpent} pts
                      </span>
                      <span className="text-xs text-[#64748B]">
                        on {new Date(item.unlockedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#111029] mt-2">{opp.title}</h2>
                    <p className="text-xs text-[#64748B]">
                      {pd?.clientName || opp.publicCompanyName} • {opp.opportunityType}
                    </p>
                  </div>

                  <Link
                    href={`/opportunities/${opp.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#EAE8F4] text-xs font-semibold text-[#111029] hover:border-[#6C3BF5] hover:text-[#6C3BF5]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {pd && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[#EAE8F4] text-xs">
                    {pd.email && (
                      <a
                        href={`mailto:${pd.email}`}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F8F9FE] border border-[#EAE8F4] font-medium text-[#111029]"
                      >
                        <Mail className="w-4 h-4 text-[#6C3BF5] shrink-0" />
                        <span className="truncate">{pd.email}</span>
                      </a>
                    )}
                    {pd.phone && (
                      <a
                        href={`tel:${pd.phone}`}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F8F9FE] border border-[#EAE8F4] font-medium text-[#111029]"
                      >
                        <Phone className="w-4 h-4 text-[#6C3BF5] shrink-0" />
                        <span>{pd.phone}</span>
                      </a>
                    )}
                    {pd.whatsapp && (
                      <a
                        href={`https://wa.me/${pd.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 font-semibold text-emerald-800"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    {pd.applicationUrl && (
                      <a
                        href={pd.applicationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#6C3BF5] text-white font-semibold"
                      >
                        <span>Apply Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
