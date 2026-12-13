'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Star,
  Search,
  Filter,
  RotateCcw,
  CheckSquare,
  ShieldAlert,
  Coins,
} from 'lucide-react';
import { apiFetch } from '@/services/api';
import type { Opportunity, Category, Skill } from '@/types';

const EMPTY_FORM = {
  categoryId: '',
  title: '',
  opportunityType: 'JOB',
  employmentType: 'Full-Time',
  shortDescription: '',
  description: '',
  responsibilities: '',
  requirements: '',
  experienceLevel: '1–3 Yrs Exp',
  compensationText: '',
  location: 'Remote',
  workMode: 'REMOTE',
  openingsCount: 1,
  deadline: '',
  publicCompanyName: '',
  privateClientName: '',
  privateContactPerson: '',
  privateEmail: '',
  privatePhone: '',
  privateWhatsapp: '',
  privateApplicationUrl: '',
  privateInstructions: '',
  unlockCost: 10,
  rating: 5,
  isFeatured: false,
  status: 'PUBLISHED',
  skillIds: [] as string[],
};

export default function OpportunityManager({
  mode = 'all',
}: {
  mode?: 'all' | 'projects';
}) {
  const isProjectsMode = mode === 'projects';
  const [items, setItems] = useState<Opportunity[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [q, setQ] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [workModeFilter, setWorkModeFilter] = useState('');
  const [featuredFilter, setFeaturedFilter] = useState('');
  const [minCredits, setMinCredits] = useState('');
  const [maxCredits, setMaxCredits] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Selection & Bulk Actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkStatus, setBulkStatus] = useState('');
  const [bulkFeatured, setBulkFeatured] = useState('');
  const [bulkUnlockCost, setBulkUnlockCost] = useState('');
  const [bulkRating, setBulkRating] = useState('');
  const [bulkBusy, setBulkBusy] = useState(false);

  // Modal Form
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [skillQuery, setSkillQuery] = useState('');
  const [addingSkill, setAddingSkill] = useState(false);

  const isFormFreelance = ['FREELANCE', 'PROJECT'].includes(form.opportunityType);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '100' });
      if (isProjectsMode) {
        params.set('types', typeFilter || 'FREELANCE,PROJECT');
      } else if (typeFilter) {
        params.set('type', typeFilter);
      }
      if (q.trim()) params.set('q', q.trim());
      if (statusFilter) params.set('status', statusFilter);
      if (workModeFilter) params.set('workMode', workModeFilter);
      if (featuredFilter) params.set('isFeatured', featuredFilter);
      if (minCredits !== '') params.set('minCredits', minCredits);
      if (maxCredits !== '') params.set('maxCredits', maxCredits);
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);

      const [oppRes, taxRes] = await Promise.all([
        apiFetch<{ data: { items: Opportunity[] } }>(`/admin/opportunities?${params.toString()}`),
        apiFetch<{ data: { categories: Category[]; skills: Skill[] } }>('/public/taxonomy'),
      ]);
      setItems(oppRes.data.items);
      setCategories(taxRes.data.categories);
      setSkills(taxRes.data.skills);
      setSelectedIds([]);
    } finally {
      setLoading(false);
    }
  }, [
    isProjectsMode,
    q,
    typeFilter,
    statusFilter,
    workModeFilter,
    featuredFilter,
    minCredits,
    maxCredits,
    dateFrom,
    dateTo,
  ]);

  useEffect(() => {
    loadData().catch(() => {});
  }, [loadData]);

  const resetFilters = () => {
    setQ('');
    setTypeFilter('');
    setStatusFilter('');
    setWorkModeFilter('');
    setFeaturedFilter('');
    setMinCredits('');
    setMaxCredits('');
    setDateFrom('');
    setDateTo('');
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === items.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(items.map((i) => i.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`Delete ${selectedIds.length} selected listing(s)? This cannot be undone.`)) return;
    setBulkBusy(true);
    try {
      const res = await apiFetch<{ message: string }>('/admin/opportunities/bulk-delete', {
        method: 'POST',
        body: JSON.stringify({ ids: selectedIds }),
      });
      setNotice(res.message);
      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Bulk delete failed');
    } finally {
      setBulkBusy(false);
    }
  };

  const handleBulkUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIds.length === 0) return;
    const updates: Record<string, unknown> = {};
    if (bulkStatus) updates.status = bulkStatus;
    if (bulkFeatured === 'true') updates.isFeatured = true;
    if (bulkFeatured === 'false') updates.isFeatured = false;
    if (bulkUnlockCost !== '') updates.unlockCost = Number(bulkUnlockCost);
    if (bulkRating !== '') updates.rating = Number(bulkRating);

    if (Object.keys(updates).length === 0) {
      alert('Choose at least one field to bulk update.');
      return;
    }

    setBulkBusy(true);
    try {
      const res = await apiFetch<{ message: string }>('/admin/opportunities/bulk-update', {
        method: 'POST',
        body: JSON.stringify({ ids: selectedIds, updates }),
      });
      setNotice(res.message);
      setBulkStatus('');
      setBulkFeatured('');
      setBulkUnlockCost('');
      setBulkRating('');
      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Bulk update failed');
    } finally {
      setBulkBusy(false);
    }
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      opportunityType: isProjectsMode ? 'FREELANCE' : 'JOB',
      employmentType: isProjectsMode ? 'Fixed Project' : 'Full-Time',
      unlockCost: isProjectsMode ? 15 : 10,
      categoryId: categories[0]?.id || '',
    });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (opp: Opportunity) => {
    setEditingId(opp.id);
    setForm({
      categoryId: opp.categoryId,
      title: opp.title,
      opportunityType: opp.opportunityType,
      employmentType: opp.employmentType || '',
      shortDescription: opp.shortDescription,
      description: opp.description,
      responsibilities: opp.responsibilities || '',
      requirements: opp.requirements || '',
      experienceLevel: opp.experienceLevel || '',
      compensationText: opp.compensationText || '',
      location: opp.location || '',
      workMode: opp.workMode,
      openingsCount: opp.openingsCount,
      deadline: opp.deadline ? opp.deadline.slice(0, 10) : '',
      publicCompanyName: opp.publicCompanyName || '',
      privateClientName: opp.privateDetails?.clientName || '',
      privateContactPerson: opp.privateDetails?.contactPerson || '',
      privateEmail: opp.privateDetails?.email || '',
      privatePhone: opp.privateDetails?.phone || '',
      privateWhatsapp: opp.privateDetails?.whatsapp || '',
      privateApplicationUrl: opp.privateDetails?.applicationUrl || '',
      privateInstructions: opp.privateDetails?.instructions || '',
      unlockCost: opp.unlockCost,
      rating: opp.rating ?? 5,
      isFeatured: opp.isFeatured,
      status: opp.status,
      skillIds: opp.skills.map((s) => s.id),
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        openingsCount: Number(form.openingsCount) || 1,
        unlockCost: Number(form.unlockCost) || 0,
        rating: Number(form.rating) || 5,
        deadline: form.deadline ? new Date(form.deadline).toISOString() : null,
      };
      if (editingId) {
        await apiFetch(`/admin/opportunities/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setNotice('Listing updated successfully.');
      } else {
        await apiFetch('/admin/opportunities', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setNotice('New listing published successfully.');
      }
      setModalOpen(false);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save listing');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this opportunity permanently?')) return;
    await apiFetch(`/admin/opportunities/${id}`, { method: 'DELETE' });
    setNotice('Listing deleted.');
    await loadData();
  };

  const toggleSkill = (id: string) => {
    setForm((prev) => ({
      ...prev,
      skillIds: prev.skillIds.includes(id)
        ? prev.skillIds.filter((s) => s !== id)
        : [...prev.skillIds, id],
    }));
  };

  const handleAddCustomSkill = async () => {
    const trimmed = skillQuery.trim();
    if (!trimmed) return;
    const existing = skills.find((s) => s.name.toLowerCase() === trimmed.toLowerCase());
    if (existing) {
      if (!form.skillIds.includes(existing.id)) {
        toggleSkill(existing.id);
      }
      setSkillQuery('');
      return;
    }
    setAddingSkill(true);
    try {
      const res = await apiFetch<{ data: Skill }>('/admin/skills', {
        method: 'POST',
        body: JSON.stringify({ name: trimmed }),
      });
      const created = res.data;
      setSkills((prev) => [...prev, created]);
      setForm((prev) => ({ ...prev, skillIds: [...prev.skillIds, created.id] }));
      setSkillQuery('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add skill');
    } finally {
      setAddingSkill(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111029]">
            {isProjectsMode ? 'Freelance Projects Manager' : 'Jobs & Opportunities Manager'}
          </h1>
          <p className="text-sm text-[#64748B]">
            {isProjectsMode
              ? 'Create, edit, bulk-update, set stars & unlock credits, and manage private client contact details for freelance projects.'
              : 'Upload jobs, internships, remote roles & projects with private client details, stars, and unlock credit pricing.'}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-sm font-bold shadow-md hover:opacity-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isProjectsMode ? 'Create Freelance Project' : 'Upload Job / Listing'}</span>
        </button>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center justify-between">
          <span>{notice}</span>
          <button onClick={() => setNotice('')} className="text-emerald-700 hover:opacity-70">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Comprehensive Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#EAE8F4] p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#111029] flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#6C3BF5]" />
            Search &amp; Filters
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#6C3BF5] hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search title, company, client, location..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#EAE8F4] text-xs focus:outline-none focus:ring-2 focus:ring-[#6C3BF5]"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
          >
            <option value="">{isProjectsMode ? 'All Project Types' : 'All Types'}</option>
            {!isProjectsMode && <option value="JOB">Job</option>}
            <option value="FREELANCE">Freelance</option>
            <option value="PROJECT">Project</option>
            {!isProjectsMode && <option value="INTERNSHIP">Internship</option>}
            {!isProjectsMode && <option value="REMOTE">Remote</option>}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
          >
            <option value="">All Statuses</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
            <option value="EXPIRED">Expired</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <select
            value={workModeFilter}
            onChange={(e) => setWorkModeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
          >
            <option value="">All Work Modes</option>
            <option value="REMOTE">Remote</option>
            <option value="ONSITE">Onsite</option>
            <option value="HYBRID">Hybrid</option>
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <select
            value={featuredFilter}
            onChange={(e) => setFeaturedFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
          >
            <option value="">Featured: Any</option>
            <option value="true">Featured Only</option>
            <option value="false">Standard Only</option>
          </select>
          <input
            type="number"
            min={0}
            value={minCredits}
            onChange={(e) => setMinCredits(e.target.value)}
            placeholder="Min Credits (pts)"
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
          />
          <input
            type="number"
            min={0}
            value={maxCredits}
            onChange={(e) => setMaxCredits(e.target.value)}
            placeholder="Max Credits (pts)"
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
          />
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            title="From Date"
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            title="To Date"
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
          />
        </div>
      </div>

      {/* Bulk Update & Multiple Delete Bar */}
      {selectedIds.length > 0 && (
        <form
          onSubmit={handleBulkUpdate}
          className="bg-[#12102E] text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg"
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            <CheckSquare className="w-4 h-4 text-[#A56AFF]" />
            <span>{selectedIds.length} selected</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={bulkStatus}
              onChange={(e) => setBulkStatus(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
            >
              <option value="" className="text-slate-900">Status (no change)</option>
              <option value="PUBLISHED" className="text-slate-900">Published</option>
              <option value="DRAFT" className="text-slate-900">Draft</option>
              <option value="EXPIRED" className="text-slate-900">Expired</option>
              <option value="ARCHIVED" className="text-slate-900">Archived</option>
            </select>

            <select
              value={bulkFeatured}
              onChange={(e) => setBulkFeatured(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
            >
              <option value="" className="text-slate-900">Featured (no change)</option>
              <option value="true" className="text-slate-900">Mark Featured</option>
              <option value="false" className="text-slate-900">Unmark Featured</option>
            </select>

            <input
              type="number"
              min={0}
              value={bulkUnlockCost}
              onChange={(e) => setBulkUnlockCost(e.target.value)}
              placeholder="Set Credits"
              className="w-28 px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white placeholder:text-slate-300"
            />

            <select
              value={bulkRating}
              onChange={(e) => setBulkRating(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
            >
              <option value="" className="text-slate-900">Stars (no change)</option>
              {[5, 4.5, 4, 3.5, 3, 2, 1].map((r) => (
                <option key={r} value={r} className="text-slate-900">{r} ★</option>
              ))}
            </select>

            <button
              type="submit"
              disabled={bulkBusy}
              className="px-3.5 py-1.5 rounded-lg bg-[#6C3BF5] text-white text-xs font-bold hover:opacity-90 disabled:opacity-50"
            >
              Bulk Update
            </button>

            <button
              type="button"
              disabled={bulkBusy}
              onClick={handleBulkDelete}
              className="px-3.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 disabled:opacity-50 inline-flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Bulk Delete
            </button>
          </div>
        </form>
      )}

      {/* Listings Table */}
      <div className="bg-white rounded-2xl border border-[#EAE8F4] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8F9FE] border-b border-[#EAE8F4] text-xs font-semibold text-[#64748B]">
              <tr>
                <th className="py-3.5 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={items.length > 0 && selectedIds.length === items.length}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-[#6C3BF5]"
                  />
                </th>
                <th className="py-3.5 px-3">Title &amp; Company</th>
                <th className="py-3.5 px-3">Type / Mode</th>
                <th className="py-3.5 px-3">Stars &amp; Credits</th>
                <th className="py-3.5 px-3">Client Contact (Private)</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Unlocks</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8F4]">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-xs text-[#64748B]">
                    Loading listings...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-xs text-[#64748B]">
                    No matching opportunities found. Try clearing filters or create a new listing.
                  </td>
                </tr>
              ) : (
                items.map((o) => (
                  <tr key={o.id} className={`hover:bg-slate-50/70 ${selectedIds.includes(o.id) ? 'bg-[#F6F3FF]' : ''}`}>
                    <td className="py-3.5 px-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(o.id)}
                        onChange={() => toggleSelect(o.id)}
                        className="rounded border-slate-300 text-[#6C3BF5]"
                      />
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-[#111029] flex items-center gap-1.5">
                        <span>{o.title}</span>
                        {o.isFeatured && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#64748B]">
                        {o.publicCompanyName || 'Confidential'} • {o.compensationText || 'Competitive'}
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-[#6C3BF5] text-xs font-bold">
                        {o.opportunityType}
                      </span>
                      <div className="text-[11px] text-[#64748B] mt-0.5">{o.workMode} • {o.location || 'Remote'}</div>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {o.rating ?? 5}
                        </span>
                        {['FREELANCE', 'PROJECT'].includes(o.opportunityType) ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EDE7FF] text-[#5419E8] text-xs font-bold">
                            <Coins className="w-3 h-3" />
                            {o.unlockCost} pts
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                            Free
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-xs text-[#475569]">
                      {['FREELANCE', 'PROJECT'].includes(o.opportunityType) ? (
                        <>
                          <div className="font-semibold text-[#111029]">
                            {o.privateDetails?.clientName || o.privateDetails?.contactPerson || '—'}
                          </div>
                          <div className="truncate max-w-[180px] text-[#64748B]">
                            {o.privateDetails?.email || o.privateDetails?.phone || o.privateDetails?.whatsapp || 'No contact set'}
                          </div>
                        </>
                      ) : (
                        <div className="truncate max-w-[180px] text-[#6C3BF5] font-medium">
                          {o.privateDetails?.applicationUrl || o.publicApplicationUrl || 'No apply URL'}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          o.status === 'PUBLISHED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : o.status === 'DRAFT'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-[#111029]">{o.unlocksCount}</td>
                    <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        onClick={() => openEdit(o)}
                        className="p-1.5 rounded-lg border border-[#EAE8F4] text-[#64748B] hover:text-[#6C3BF5]"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(o.id)}
                        className="p-1.5 rounded-lg border border-[#EAE8F4] text-red-500 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#111029]">
                  {editingId ? 'Edit Listing' : isProjectsMode ? 'Create Freelance Project' : 'Upload Job / Opportunity'}
                </h2>
                <p className="text-xs text-[#64748B]">
                  Configure public details, admin-decided stars &amp; unlock credits, and private client contacts.
                </p>
              </div>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              {/* Public Info */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6C3BF5] mb-3">
                  1. Public Information (Shown to Users)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Title (e.g. Build E-commerce Website) *"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <select
                    required
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <select
                    value={form.opportunityType}
                    onChange={(e) => setForm({ ...form, opportunityType: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm bg-white"
                  >
                    <option value="JOB">Job</option>
                    <option value="FREELANCE">Freelance</option>
                    <option value="PROJECT">Project</option>
                    <option value="INTERNSHIP">Internship</option>
                    <option value="REMOTE">Remote</option>
                  </select>
                  <select
                    value={form.workMode}
                    onChange={(e) => setForm({ ...form, workMode: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm bg-white"
                  >
                    <option value="REMOTE">Remote</option>
                    <option value="ONSITE">Onsite</option>
                    <option value="HYBRID">Hybrid</option>
                  </select>
                  <input
                    placeholder="Employment Type (Full-Time / Fixed Price)"
                    value={form.employmentType}
                    onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <input
                    placeholder="Salary / Budget (e.g. ₹40k – ₹70k)"
                    value={form.compensationText}
                    onChange={(e) => setForm({ ...form, compensationText: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <input
                    placeholder="Location (e.g. Remote, Bengaluru)"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <input
                    placeholder="Public Company / Client Display Name"
                    value={form.publicCompanyName}
                    onChange={(e) => setForm({ ...form, publicCompanyName: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <input
                    placeholder="Experience Level (e.g. 1-3 Yrs)"
                    value={form.experienceLevel}
                    onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <input
                    type="number"
                    min={1}
                    placeholder="Openings"
                    value={form.openingsCount}
                    onChange={(e) => setForm({ ...form, openingsCount: Number(e.target.value) })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Short Description (10+ chars) *"
                    value={form.shortDescription}
                    onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Full Description (10+ chars) *"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Responsibilities (optional)"
                    value={form.responsibilities}
                    onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Requirements (optional)"
                    value={form.requirements}
                    onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                  />
                </div>
              </div>

              {/* Monetization & Stars */}
              <div className="p-4 rounded-2xl bg-[#F6F3FF] border border-[#E5DBFF]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5419E8] mb-3">
                  2. Admin Pricing, Stars &amp; Visibility
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                  <div>
                    <label className="text-xs font-semibold text-[#111029] block mb-1">Unlock Cost (Credits)</label>
                    {isFormFreelance ? (
                      <input
                        type="number"
                        min={0}
                        value={form.unlockCost}
                        onChange={(e) => setForm({ ...form, unlockCost: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl border border-[#DCD2FF] bg-white text-sm font-bold"
                      />
                    ) : (
                      <div className="w-full px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-bold">
                        Free (0 Credits for Jobs)
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#111029] block mb-1">Stars Rating (1–5 ★)</label>
                    <select
                      value={form.rating}
                      onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-[#DCD2FF] bg-white text-sm font-bold"
                    >
                      {[5, 4.5, 4, 3.5, 3, 2.5, 2, 1].map((r) => (
                        <option key={r} value={r}>{r} ★</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#111029] block mb-1">Publication Status</label>
                    <select
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#DCD2FF] bg-white text-sm"
                    >
                      <option value="PUBLISHED">Published</option>
                      <option value="DRAFT">Draft</option>
                      <option value="EXPIRED">Expired</option>
                      <option value="ARCHIVED">Archived</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-2 py-2.5 px-3 rounded-xl bg-white border border-[#DCD2FF] text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    />
                    Featured Listing
                  </label>
                </div>
              </div>

              {/* Conditional Contact / Apply Link */}
              {isFormFreelance ? (
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-3 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4" />
                    3. Private Client Details (Unlocked Only After User Spends {form.unlockCost} Credits)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      placeholder="Private Client / Company Name"
                      value={form.privateClientName}
                      onChange={(e) => setForm({ ...form, privateClientName: e.target.value })}
                      className="px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-sm"
                    />
                    <input
                      placeholder="Contact Person Name"
                      value={form.privateContactPerson}
                      onChange={(e) => setForm({ ...form, privateContactPerson: e.target.value })}
                      className="px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-sm"
                    />
                    <input
                      type="email"
                      placeholder="Client Email"
                      value={form.privateEmail}
                      onChange={(e) => setForm({ ...form, privateEmail: e.target.value })}
                      className="px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-sm"
                    />
                    <input
                      placeholder="Client Phone Number"
                      value={form.privatePhone}
                      onChange={(e) => setForm({ ...form, privatePhone: e.target.value })}
                      className="px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-sm"
                    />
                    <input
                      placeholder="WhatsApp Number"
                      value={form.privateWhatsapp}
                      onChange={(e) => setForm({ ...form, privateWhatsapp: e.target.value })}
                      className="px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-sm"
                    />
                    <input
                      placeholder="Direct Application URL (https://...)"
                      value={form.privateApplicationUrl}
                      onChange={(e) => setForm({ ...form, privateApplicationUrl: e.target.value })}
                      className="px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-sm"
                    />
                    <textarea
                      rows={2}
                      placeholder="Private Instructions for Applicant"
                      value={form.privateInstructions}
                      onChange={(e) => setForm({ ...form, privateInstructions: e.target.value })}
                      className="sm:col-span-2 px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-sm"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                    3. Company Website / Direct Apply Link (Public &amp; Free)
                  </h3>
                  <input
                    placeholder="https://company.com/careers/apply"
                    value={form.privateApplicationUrl}
                    onChange={(e) => setForm({ ...form, privateApplicationUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm"
                  />
                </div>
              )}

              {/* Beautiful Multi-Select + Custom Skills Input */}
              <div className="p-4 rounded-2xl bg-[#F8F9FE] border border-[#EAE8F4] space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#111029]">
                    Required Skills (Multi-Select or Add Custom Skill)
                  </label>
                  <span className="text-[11px] font-semibold text-[#6C3BF5]">
                    {form.skillIds.length} selected
                  </span>
                </div>

                {/* Selected Skill Chips */}
                {form.skillIds.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {form.skillIds.map((sid) => {
                      const sk = skills.find((x) => x.id === sid);
                      if (!sk) return null;
                      return (
                        <span
                          key={sid}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-xs font-semibold shadow-sm"
                        >
                          <span>{sk.name}</span>
                          <button
                            type="button"
                            onClick={() => toggleSkill(sid)}
                            className="hover:opacity-75"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                )}

                {/* Search / Custom Add Input */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={skillQuery}
                      onChange={(e) => setSkillQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomSkill();
                        }
                      }}
                      placeholder="Search skills or type a new skill & press Add..."
                      className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#EAE8F4] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#6C3BF5]"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={addingSkill || !skillQuery.trim()}
                    onClick={handleAddCustomSkill}
                    className="px-3.5 py-2 rounded-xl bg-[#12102E] text-white text-xs font-bold hover:bg-[#6C3BF5] transition-colors disabled:opacity-40 inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{addingSkill ? 'Adding...' : 'Add Skill'}</span>
                  </button>
                </div>

                {/* Multi-select dropdown grid */}
                <div className="max-h-36 overflow-y-auto rounded-xl border border-[#EAE8F4] bg-white p-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {skills
                    .filter((s) => !skillQuery.trim() || s.name.toLowerCase().includes(skillQuery.toLowerCase()))
                    .map((s) => {
                      const selected = form.skillIds.includes(s.id);
                      return (
                        <button
                          type="button"
                          key={s.id}
                          onClick={() => toggleSkill(s.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold text-left flex items-center justify-between transition-colors ${
                            selected
                              ? 'bg-[#EDE7FF] text-[#5419E8]'
                              : 'hover:bg-slate-50 text-[#475569]'
                          }`}
                        >
                          <span className="truncate">{s.name}</span>
                          {selected && <span className="text-[10px] font-bold">✓</span>}
                        </button>
                      );
                    })}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#EAE8F4]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-sm font-bold disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
