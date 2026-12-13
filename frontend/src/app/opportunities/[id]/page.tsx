'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  MapPin,
  Globe,
  Calendar,
  Briefcase,
  Users,
  Bookmark,
  Lock,
  Unlock,
  Mail,
  Phone,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Coins,
  Building2,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { apiFetch, ApiError } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { Opportunity } from '@/types';

export default function OpportunityDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { user, updateWalletBalance } = useAuth();

  const [opp, setOpp] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchDetail = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ success: boolean; data: Opportunity }>(`/opportunities/${id}`);
      setOpp(res.data);
    } catch {
      setOpp(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  const handleUnlock = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    if (!user) {
      router.push(`/login?redirect=/opportunities/${id}`);
      return;
    }

    setUnlocking(true);
    try {
      const res = await apiFetch<{
        success: boolean;
        alreadyUnlocked: boolean;
        message: string;
        data: { opportunity: Opportunity; walletBalance: number };
      }>(`/opportunities/${opp?.id || id}/unlock`, { method: 'POST' });

      setOpp(res.data.opportunity);
      updateWalletBalance(res.data.walletBalance);
      setSuccessMsg(res.message);
    } catch (err) {
      if (err instanceof ApiError && err.status === 402) {
        router.push(`/dashboard/wallet?insufficient=1&needed=${opp?.unlockCost || 10}`);
        return;
      }
      setErrorMsg(err instanceof Error ? err.message : 'Failed to unlock opportunity');
    } finally {
      setUnlocking(false);
    }
  };

  const handleToggleSave = async () => {
    if (!user) {
      router.push(`/login?redirect=/opportunities/${id}`);
      return;
    }
    if (!opp) return;
    try {
      const res = await apiFetch<{ success: boolean; saved: boolean }>(`/opportunities/${opp.id}/save`, {
        method: 'POST',
      });
      setOpp({ ...opp, isSaved: res.saved });
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FE]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/opportunities"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6C3BF5] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Opportunities</span>
        </Link>

        {loading ? (
          <div className="bg-white rounded-3xl border border-[#EAE8F4] p-8 h-96 animate-pulse" />
        ) : !opp ? (
          <div className="bg-white rounded-3xl border border-[#EAE8F4] p-12 text-center">
            <h2 className="text-xl font-bold text-[#111029]">Opportunity Not Found</h2>
            <p className="text-sm text-[#64748B] mt-2">This listing may have expired or been removed.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Details */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-3xl border border-[#EAE8F4] p-6 sm:p-8 workora-card-shadow">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#F3EEFF] text-[#6C3BF5] text-xs font-bold">
                        {opp.opportunityType}
                      </span>
                      {opp.employmentType && (
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-[#475569] text-xs font-semibold">
                          {opp.employmentType}
                        </span>
                      )}
                      {opp.category && (
                        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                          {opp.category.name}
                        </span>
                      )}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111029]">{opp.title}</h1>
                    <p className="text-sm text-[#64748B] mt-1 font-medium flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#6C3BF5]" />
                      {opp.publicCompanyName || 'Verified Client'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleSave}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                      opp.isSaved
                        ? 'border-[#6C3BF5] bg-[#F3EEFF] text-[#6C3BF5]'
                        : 'border-[#EAE8F4] text-[#475569] hover:border-[#6C3BF5]'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${opp.isSaved ? 'fill-[#6C3BF5]' : ''}`} />
                    <span>{opp.isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                {/* Meta Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 p-4 rounded-2xl bg-[#F8F9FE] border border-[#EAE8F4]">
                  <div>
                    <div className="text-[11px] text-[#64748B] font-medium">Salary / Budget</div>
                    <div className="text-sm font-bold text-[#111029] mt-0.5">
                      {opp.compensationText || 'Competitive'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#64748B] font-medium">Experience</div>
                    <div className="text-sm font-bold text-[#111029] mt-0.5">
                      {opp.experienceLevel || 'Any'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#64748B] font-medium">Work Mode</div>
                    <div className="text-sm font-bold text-[#111029] mt-0.5 capitalize flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-[#6C3BF5]" />
                      {opp.workMode.toLowerCase()}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#64748B] font-medium">Location</div>
                    <div className="text-sm font-bold text-[#111029] mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#6C3BF5]" />
                      {opp.location || 'Remote'}
                    </div>
                  </div>
                </div>

                {/* Skills */}
                {opp.skills?.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-sm font-bold text-[#111029] mb-2.5">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {opp.skills.map((skill) => (
                        <span
                          key={skill.id}
                          className="px-3 py-1 rounded-full bg-[#F3EEFF] text-[#6C3BF5] text-xs font-semibold"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Description */}
                <div className="mt-7 space-y-6 text-sm text-[#334155] leading-relaxed">
                  <div>
                    <h3 className="text-base font-bold text-[#111029] mb-2">Overview</h3>
                    <p className="whitespace-pre-line">{opp.description}</p>
                  </div>

                  {opp.responsibilities && (
                    <div>
                      <h3 className="text-base font-bold text-[#111029] mb-2">Responsibilities</h3>
                      <p className="whitespace-pre-line">{opp.responsibilities}</p>
                    </div>
                  )}

                  {opp.requirements && (
                    <div>
                      <h3 className="text-base font-bold text-[#111029] mb-2">Requirements</h3>
                      <p className="whitespace-pre-line">{opp.requirements}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Apply Card (Free for Jobs, Credit-Locked for Freelance Projects) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl border border-[#EAE8F4] p-6 workora-card-shadow sticky top-24">
                {!['FREELANCE', 'PROJECT'].includes(opp.opportunityType) ? (
                  <>
                    <div className="flex items-center justify-between pb-4 border-b border-[#EAE8F4]">
                      <div className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-emerald-600" />
                        <h2 className="text-base font-bold text-[#111029]">Apply on Company Website</h2>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        Free
                      </span>
                    </div>

                    <p className="text-xs text-[#475569] mt-4 leading-relaxed">
                      Job listings on Workora are completely free. Apply directly through the company&apos;s official website link below.
                    </p>

                    {opp.publicApplicationUrl ? (
                      <a
                        href={opp.publicApplicationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full mt-5 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] hover:opacity-95 text-white text-sm font-bold shadow-md shadow-[#6C3BF5]/25 transition-all"
                      >
                        <span>Apply on Company Website</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-[#64748B] text-center">
                        Company application link will be updated shortly.
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between pb-4 border-b border-[#EAE8F4]">
                      <div className="flex items-center gap-2">
                        {opp.isUnlocked ? (
                          <Unlock className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Lock className="w-5 h-5 text-[#6C3BF5]" />
                        )}
                        <h2 className="text-base font-bold text-[#111029]">
                          {opp.isUnlocked ? 'Unlocked Contact Details' : 'Direct Client Contact'}
                        </h2>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#F3EEFF] text-[#6C3BF5] text-xs font-bold">
                        {opp.unlockCost} pts
                      </span>
                    </div>

                    {errorMsg && (
                      <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {successMsg && (
                      <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{successMsg}</span>
                      </div>
                    )}

                    {opp.isUnlocked && opp.privateDetails ? (
                      <div className="mt-5 space-y-3.5 text-sm">
                        {opp.privateDetails.clientName && (
                          <div>
                            <div className="text-[11px] text-[#64748B]">Client / Company</div>
                            <div className="font-bold text-[#111029]">{opp.privateDetails.clientName}</div>
                          </div>
                        )}
                        {opp.privateDetails.contactPerson && (
                          <div>
                            <div className="text-[11px] text-[#64748B]">Contact Person</div>
                            <div className="font-semibold text-[#111029]">{opp.privateDetails.contactPerson}</div>
                          </div>
                        )}
                        {opp.privateDetails.email && (
                          <a
                            href={`mailto:${opp.privateDetails.email}`}
                            className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F8F9FE] border border-[#EAE8F4] hover:border-[#6C3BF5] transition-colors"
                          >
                            <Mail className="w-4 h-4 text-[#6C3BF5]" />
                            <span className="font-medium text-[#111029] truncate">{opp.privateDetails.email}</span>
                          </a>
                        )}
                        {opp.privateDetails.phone && (
                          <a
                            href={`tel:${opp.privateDetails.phone}`}
                            className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F8F9FE] border border-[#EAE8F4] hover:border-[#6C3BF5] transition-colors"
                          >
                            <Phone className="w-4 h-4 text-[#6C3BF5]" />
                            <span className="font-medium text-[#111029]">{opp.privateDetails.phone}</span>
                          </a>
                        )}
                        {opp.privateDetails.whatsapp && (
                          <a
                            href={`https://wa.me/${opp.privateDetails.whatsapp.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors"
                          >
                            <MessageCircle className="w-4 h-4 text-emerald-600" />
                            <span className="font-semibold">WhatsApp: {opp.privateDetails.whatsapp}</span>
                          </a>
                        )}
                        {opp.privateDetails.applicationUrl && (
                          <a
                            href={opp.privateDetails.applicationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#6C3BF5] hover:bg-[#5A29E4] text-white font-semibold transition-colors"
                          >
                            <span>Apply Directly</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        {opp.privateDetails.instructions && (
                          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                            <div className="font-bold mb-1">Instructions:</div>
                            <p>{opp.privateDetails.instructions}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="mt-5">
                        {/* Masked / Blurred Contact Preview */}
                        <div className="relative rounded-2xl bg-[#F8F9FE] border border-[#EAE8F4] p-4 overflow-hidden">
                          <div className="space-y-3 blur-[5px] select-none pointer-events-none opacity-70">
                            <div className="flex items-center gap-2 text-sm">
                              <Mail className="w-4 h-4" />
                              <span>hiring@verified-client.in</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="w-4 h-4" />
                              <span>+91 98XXX XX210</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <ExternalLink className="w-4 h-4" />
                              <span>https://client-portal.in/apply</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-[#475569] mt-4 leading-relaxed text-center">
                          Want to contact the client or apply directly? Unlock this freelance project using platform credits.
                        </p>

                        <button
                          type="button"
                          disabled={unlocking}
                          onClick={handleUnlock}
                          className="w-full mt-4 py-3.5 px-5 rounded-xl bg-[#6C3BF5] hover:bg-[#5A29E4] text-white text-sm font-bold shadow-md shadow-[#6C3BF5]/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                        >
                          <Unlock className="w-4 h-4" />
                          <span>
                            {unlocking ? 'Unlocking...' : `Unlock Contact Details (${opp.unlockCost} pts)`}
                          </span>
                        </button>

                        {user && (
                          <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#64748B]">
                            <Coins className="w-3.5 h-3.5 text-[#6C3BF5]" />
                            <span>Your balance: <strong className="text-[#111029]">{user.walletBalance ?? 0} pts</strong></span>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}

                <div className="mt-6 pt-4 border-t border-[#EAE8F4] space-y-2 text-xs text-[#64748B]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Openings
                    </span>
                    <span className="font-semibold text-[#111029]">{opp.openingsCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> Deadline
                    </span>
                    <span className="font-semibold text-[#111029]">
                      {opp.deadline ? new Date(opp.deadline).toLocaleDateString() : 'Open'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" /> Unlocks
                    </span>
                    <span className="font-semibold text-[#111029]">{opp.unlocksCount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
