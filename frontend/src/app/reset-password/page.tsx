'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { apiFetch } from '@/services/api';

function ResetContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await apiFetch<{ message: string }>('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, password }),
      });
      setMsg(res.message);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Failed to reset password');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FE]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#EAE8F4] p-8 workora-card-shadow">
          <h1 className="text-2xl font-extrabold text-[#111029] text-center">Set New Password</h1>
          {msg ? (
            <div className="mt-6 text-center space-y-4">
              <p className="text-sm text-emerald-700 bg-emerald-50 p-3 rounded-xl">{msg}</p>
              <Link href="/login" className="inline-block px-6 py-2.5 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold">
                Go to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {err && <p className="text-xs text-red-600">{err}</p>}
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New password (min 6 chars)"
                className="w-full px-4 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold"
              >
                Update Password
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F9FE]" />}>
      <ResetContent />
    </Suspense>
  );
}
