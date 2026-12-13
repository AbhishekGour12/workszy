'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { apiFetch } from '@/services/api';

function VerifyContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const [status, setStatus] = useState<'loading' | 'ok' | 'err'>('loading');
  const [message, setMessage] = useState('Verifying your email...');

  useEffect(() => {
    if (!token) {
      setStatus('err');
      setMessage('Missing verification token.');
      return;
    }
    apiFetch<{ message: string }>(`/auth/verify-email?token=${encodeURIComponent(token)}`)
      .then((res) => {
        setStatus('ok');
        setMessage(res.message);
      })
      .catch((e) => {
        setStatus('err');
        setMessage(e instanceof Error ? e.message : 'Verification failed');
      });
  }, [token]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FE]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#EAE8F4] p-8 text-center workora-card-shadow space-y-4">
          <h1 className="text-2xl font-extrabold text-[#111029]">Email Verification</h1>
          <p className={`text-sm ${status === 'err' ? 'text-red-600' : 'text-[#475569]'}`}>{message}</p>
          <Link href="/login" className="inline-block px-6 py-2.5 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold">
            Continue to Login
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F9FE]" />}>
      <VerifyContent />
    </Suspense>
  );
}
