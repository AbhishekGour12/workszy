'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiFetch } from '@/services/api';
import type { Category, Skill } from '@/types';

export default function AdminSettingsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newCategory, setNewCategory] = useState('');
  const [newSkill, setNewSkill] = useState('');

  // Admin Password Change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');
  const [pwLoading, setPwLoading] = useState(false);

  const loadData = useCallback(async () => {
    const res = await apiFetch<{ data: { categories: Category[]; skills: Skill[] } }>('/public/taxonomy');
    setCategories(res.data.categories);
    setSkills(res.data.skills);
  }, []);

  useEffect(() => {
    loadData().catch(() => {});
  }, [loadData]);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    await apiFetch('/admin/categories', { method: 'POST', body: JSON.stringify({ name: newCategory }) });
    setNewCategory('');
    await loadData();
  };

  const deleteCategory = async (id: string) => {
    if (!confirm('Delete this category?')) return;
    await apiFetch(`/admin/categories/${id}`, { method: 'DELETE' });
    await loadData();
  };

  const addSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    await apiFetch('/admin/skills', { method: 'POST', body: JSON.stringify({ name: newSkill }) });
    setNewSkill('');
    await loadData();
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    if (newPassword.length < 6) {
      setPwErr('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwErr('New password and confirmation do not match.');
      return;
    }
    setPwLoading(true);
    try {
      const res = await apiFetch<{ message: string }>('/auth/admin/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setPwMsg(res.message || 'Admin password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPwErr(err instanceof Error ? err.message : 'Failed to update password');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">Admin Settings &amp; Taxonomy</h1>
        <p className="text-sm text-[#64748B]">Change your admin password and manage platform categories &amp; skills.</p>
      </div>

      {/* Change Admin Password */}
      <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm max-w-2xl">
        <h2 className="text-base font-bold text-[#111029] mb-1 flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#6C3BF5]" />
          Change Admin Password
        </h2>
        <p className="text-xs text-[#64748B] mb-4">Update your admin login password securely.</p>

        {pwMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{pwMsg}</span>
          </div>
        )}
        {pwErr && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{pwErr}</span>
          </div>
        )}

        <form onSubmit={handleChangePassword} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current Password"
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
          />
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New Password (6+ chars)"
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
          />
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm New Password"
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
          />
          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={pwLoading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-xs font-bold disabled:opacity-60"
            >
              {pwLoading ? 'Updating...' : 'Update Admin Password'}
            </button>
          </div>
        </form>
      </div>

      {/* Categories & Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#111029]">Categories ({categories.length})</h2>
          <form onSubmit={addCategory} className="flex gap-2">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New category name..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#EAE8F4] text-sm"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold inline-flex items-center gap-1">
              <Plus className="w-4 h-4" /> Add
            </button>
          </form>
          <div className="space-y-2">
            {categories.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#F8F9FE] text-sm">
                <span className="font-semibold text-[#111029]">{c.name}</span>
                <button onClick={() => deleteCategory(c.id)} className="text-red-500 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#111029]">Skills ({skills.length})</h2>
          <form onSubmit={addSkill} className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="New skill name..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#EAE8F4] text-sm"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold inline-flex items-center gap-1">
              <Plus className="w-4 h-4" /> Add
            </button>
          </form>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s.id} className="px-3 py-1 rounded-full bg-[#F5F3FF] text-[#6C3BF5] text-xs font-semibold">
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
