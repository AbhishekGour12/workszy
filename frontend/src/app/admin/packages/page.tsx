'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Pencil } from 'lucide-react';
import { apiFetch } from '@/services/api';
import type { CreditPackage } from '@/types';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<CreditPackage[]>([]);
  const [editing, setEditing] = useState<CreditPackage | null>(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    priceInr: 99,
    credits: 100,
    isPopular: false,
    isActive: true,
    sortOrder: 1,
  });

  const load = () => {
    apiFetch<{ data: CreditPackage[] }>('/admin/packages')
      .then((res) => setPackages(res.data))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiFetch(`/admin/packages/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(form),
      });
    } else {
      await apiFetch('/admin/packages', {
        method: 'POST',
        body: JSON.stringify(form),
      });
    }
    setEditing(null);
    setForm({ name: '', description: '', priceInr: 99, credits: 100, isPopular: false, isActive: true, sortOrder: 1 });
    load();
  };

  const startEdit = (pkg: CreditPackage) => {
    setEditing(pkg);
    setForm({
      name: pkg.name,
      description: pkg.description || '',
      priceInr: pkg.priceInr,
      credits: pkg.credits,
      isPopular: pkg.isPopular,
      isActive: pkg.isActive,
      sortOrder: pkg.sortOrder,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this credit package?')) return;
    await apiFetch(`/admin/packages/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">Credit Packages &amp; Pricing</h1>
        <p className="text-sm text-[#64748B] mt-1">Configure prepaid credit bundles and pricing.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#EAE8F4] p-6 workora-card-shadow space-y-4">
        <div className="text-sm font-bold text-[#111029]">
          {editing ? `Editing: ${editing.name}` : 'Add Credit Package'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-sm">
          <input
            required
            placeholder="Package Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4]"
          />
          <input
            type="number"
            required
            min={1}
            placeholder="Price (INR)"
            value={form.priceInr}
            onChange={(e) => setForm({ ...form, priceInr: Number(e.target.value) })}
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4]"
          />
          <input
            type="number"
            required
            min={1}
            placeholder="Credits"
            value={form.credits}
            onChange={(e) => setForm({ ...form, credits: Number(e.target.value) })}
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4]"
          />
          <input
            placeholder="Short description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4]"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-5 text-xs font-semibold">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isPopular}
                onChange={(e) => setForm({ ...form, isPopular: e.target.checked })}
              />
              Most Popular Badge
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              Active
            </label>
          </div>
          <div className="flex gap-2">
            {editing && (
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl border border-[#EAE8F4] text-xs font-semibold"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#6C3BF5] text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              {editing ? 'Update Package' : 'Create Package'}
            </button>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {packages.map((pkg) => (
          <div key={pkg.id} className="bg-white rounded-2xl border border-[#EAE8F4] p-5 workora-card-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#111029]">{pkg.name}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${pkg.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                  {pkg.isActive ? 'ACTIVE' : 'DISABLED'}
                </span>
              </div>
              <div className="text-2xl font-extrabold text-[#111029] mt-2">₹{pkg.priceInr}</div>
              <div className="text-sm font-semibold text-[#6C3BF5]">{pkg.credits} Credits</div>
            </div>
            <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#EAE8F4]">
              <button onClick={() => startEdit(pkg)} className="p-1.5 rounded-lg text-[#6C3BF5] hover:bg-[#F3EEFF]">
                <Pencil className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(pkg.id)} className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
