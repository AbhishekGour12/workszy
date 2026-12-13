'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { apiFetch } from '@/services/api';
import type { Opportunity } from '@/types';

export default function SavedPage() {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSaved = () => {
    apiFetch<{ success: boolean; data: Opportunity[] }>('/opportunities/saved')
      .then((res) => setItems(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleUnsave = async (id: string) => {
    await apiFetch(`/opportunities/${id}/save`, { method: 'POST' });
    setItems((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">Saved Opportunities</h1>
        <p className="text-sm text-[#64748B] mt-1">Bookmarked jobs and projects for quick access.</p>
      </div>

      {loading ? (
        <div className="h-40 rounded-2xl bg-white border border-[#EAE8F4] animate-pulse" />
      ) : items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#EAE8F4] p-12 text-center">
          <Bookmark className="w-10 h-10 text-[#6C3BF5]/40 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#111029]">No saved opportunities</h3>
          <Link
            href="/opportunities"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6C3BF5] text-white text-sm font-semibold"
          >
            Explore Opportunities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((opp) => (
            <div key={opp.id} className="bg-white rounded-2xl border border-[#EAE8F4] p-5 workora-card-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6C3BF5] text-xs font-bold">
                    {opp.unlockCost} pts
                  </span>
                  <button
                    type="button"
                    onClick={() => handleUnsave(opp.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="text-base font-bold text-[#111029] mt-3">{opp.title}</h2>
                <p className="text-xs text-[#64748B] mt-1">{opp.publicCompanyName || opp.opportunityType}</p>
                <p className="text-xs text-[#475569] mt-2 line-clamp-2">{opp.shortDescription}</p>
              </div>
              <Link
                href={`/opportunities/${opp.id}`}
                className="mt-4 inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl bg-[#6C3BF5] text-white text-xs font-semibold"
              >
                <span>View Opportunity</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
