'use client';

import React, { useEffect, useState } from 'react';
import { Upload, CheckCircle2, KeyRound } from 'lucide-react';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export default function ProfilePage() {
  const { refreshUser } = useAuth();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    location: '',
    skillsText: '',
    portfolioUrl: '',
    linkedinUrl: '',
    bio: '',
  });
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [pwMsg, setPwMsg] = useState('');

  useEffect(() => {
    apiFetch<{
      data: {
        profile?: {
          fullName?: string;
          phone?: string;
          location?: string;
          skills?: string[];
          portfolioUrl?: string;
          linkedinUrl?: string;
          bio?: string;
          resumeUrl?: string;
        };
      };
    }>('/user/profile')
      .then((res) => {
        const p = res.data.profile;
        if (p) {
          setForm({
            fullName: p.fullName || '',
            phone: p.phone || '',
            location: p.location || '',
            skillsText: (p.skills || []).join(', '),
            portfolioUrl: p.portfolioUrl || '',
            linkedinUrl: p.linkedinUrl || '',
            bio: p.bio || '',
          });
          setResumeUrl(p.resumeUrl || null);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      await apiFetch('/user/profile', {
        method: 'PUT',
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          location: form.location,
          skills: form.skillsText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          portfolioUrl: form.portfolioUrl,
          linkedinUrl: form.linkedinUrl,
          bio: form.bio,
        }),
      });
      await refreshUser();
      setMsg('Profile updated successfully!');
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('resume', file);
    const res = await apiFetch<{ data: { resumeUrl: string } }>('/user/upload-resume', {
      method: 'POST',
      body: fd,
    });
    setResumeUrl(res.data.resumeUrl);
    setMsg('Resume uploaded!');
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg('');
    try {
      const res = await apiFetch<{ message: string }>('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify(pwForm),
      });
      setPwMsg(res.message);
      setPwForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPwMsg(err instanceof Error ? err.message : 'Failed to update password');
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">Profile &amp; Resume</h1>
        <p className="text-sm text-[#64748B] mt-1">Keep your details up to date for faster applications.</p>
      </div>

      {msg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{msg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#EAE8F4] p-6 workora-card-shadow space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Full Name</label>
            <input
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Phone Number</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Location</label>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Skills (comma separated)</label>
            <input
              value={form.skillsText}
              onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
              placeholder="React, Next.js, Node.js"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Portfolio URL</label>
            <input
              value={form.portfolioUrl}
              onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
              placeholder="https://yourportfolio.dev"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">LinkedIn URL</label>
            <input
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/in/..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Bio</label>
          <textarea
            rows={3}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#EAE8F4] text-xs font-semibold text-[#111029] cursor-pointer hover:border-[#6C3BF5]">
            <Upload className="w-4 h-4 text-[#6C3BF5]" />
            <span>{resumeUrl ? 'Replace Resume (PDF/DOCX)' : 'Upload Resume (PDF/DOCX)'}</span>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="hidden" />
          </label>
          {resumeUrl && (
            <span className="text-xs text-emerald-700 font-medium">Resume uploaded</span>
          )}

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-[#6C3BF5] hover:bg-[#5A29E4] text-white text-sm font-bold"
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>

      {/* Change Password */}
      <form onSubmit={handlePasswordChange} className="bg-white rounded-2xl border border-[#EAE8F4] p-6 workora-card-shadow space-y-4">
        <div className="flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-[#6C3BF5]" />
          <h2 className="text-base font-bold text-[#111029]">Change Password</h2>
        </div>
        {pwMsg && <p className="text-xs text-[#6C3BF5] font-semibold">{pwMsg}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="password"
            required
            placeholder="Current password"
            value={pwForm.currentPassword}
            onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="New password"
            value={pwForm.newPassword}
            onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
          />
        </div>
        <button type="submit" className="px-5 py-2 rounded-xl bg-[#111029] text-white text-xs font-bold">
          Update Password
        </button>
      </form>
    </div>
  );
}
