'use client';

import React, { Suspense, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithPopup } from 'firebase/auth';
import {
  Sparkles,
  Briefcase,
  Code2,
  GraduationCap,
  Globe,
  ShieldCheck,
  Zap,
  Users,
  ArrowRight,
  AlertCircle,
  Mail,
  Lock,
  ChevronDown,
} from 'lucide-react';
import { auth, googleProvider } from '@/lib/firebase';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { AuthUser } from '@/types';

function WorkoraWordmark({ darkText = false }: { darkText?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      <svg
        width="34"
        height="26"
        viewBox="0 0 36 28"
        fill="none"
        className="group-hover:scale-105 transition-transform drop-shadow-[0_4px_12px_rgba(113,53,245,0.5)]"
      >
        <defs>
          <linearGradient id="lw1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A56AFF" />
            <stop offset="100%" stopColor="#7135F5" />
          </linearGradient>
          <linearGradient id="lw2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#73C7FF" />
            <stop offset="100%" stopColor="#5720DC" />
          </linearGradient>
        </defs>
        <path
          d="M2.5 5.5C1.7 3.7 3 1.7 5 1.7C6.2 1.7 7.3 2.4 7.8 3.5L14.2 18.2L19.6 6.2C20.4 4.4 22.9 4.4 23.7 6.2L29.1 18.2L31.4 13C32.1 11.4 34.4 11.4 35.1 13L31.8 23.6C31 25.7 28.1 25.8 27.1 23.7L21.6 11.6L16.2 23.7C15.2 25.8 12.3 25.7 11.5 23.6L2.5 5.5Z"
          fill="url(#lw1)"
        />
        <path
          d="M22.5 4.2C23.3 2.5 25.7 2.5 26.5 4.2L33.5 19.8C34.3 21.6 33 23.6 31 23.6C29.8 23.6 28.7 22.9 28.2 21.8L21.8 7.5C21.4 6.4 21.7 5.1 22.5 4.2Z"
          fill="url(#lw2)"
          opacity="0.92"
        />
      </svg>
      <span className={`text-xl font-extrabold tracking-tight ${darkText ? 'text-[#14132F]' : 'text-white'}`}>
        Workora
      </span>
    </Link>
  );
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '';
  const { loginWithToken } = useAuth();

  const [googleLoading, setGoogleLoading] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailLoading, setEmailLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSuccessRedirect = (user: AuthUser) => {
    if (redirect) {
      router.push(redirect);
    } else if (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') {
      router.push('/admin');
    } else {
      router.push('/dashboard');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();

      const res = await apiFetch<{
        success: boolean;
        data: { token: string; user: AuthUser };
      }>('/auth/google', {
        method: 'POST',
        body: JSON.stringify({
          idToken,
          email: result.user.email,
          fullName: result.user.displayName,
          avatarUrl: result.user.photoURL,
        }),
      });

      loginWithToken(res.data.token, res.data.user);
      handleSuccessRedirect(res.data.user);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed';
      if (!msg.includes('popup-closed-by-user')) {
        setError(msg);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setEmailLoading(true);
    try {
      const res = await apiFetch<{
        success: boolean;
        data: { token: string; user: AuthUser };
      }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      loginWithToken(res.data.token, res.data.user);
      handleSuccessRedirect(res.data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row relative overflow-hidden bg-[#F4F1FF]">
      {/* LEFT DARK COSMIC PANEL (~55% to allow organic S-wave overlap) */}
      <div
        className="relative w-full lg:w-[56%] text-white px-6 sm:px-10 lg:pl-14 lg:pr-24 py-8 lg:py-10 flex flex-col justify-between overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 55% 60%, rgba(138, 69, 255, 0.58) 0%, transparent 52%), radial-gradient(circle at 12% 15%, rgba(113, 53, 245, 0.35) 0%, transparent 45%), linear-gradient(135deg, #09081E 0%, #171044 55%, #321C85 100%)',
        }}
      >
        {/* Exact Organic Double-S Curve Divider Matching Reference */}
        <svg
          className="hidden lg:block pointer-events-none absolute top-0 right-0 h-full w-32 text-[#F4F1FF] z-30"
          viewBox="0 0 140 900"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M140 0 L48 0 C 98 180, 12 380, 38 590 C 56 735, 118 820, 140 900 Z" />
        </svg>

        {/* Top Logo & Copy */}
        <div className="relative z-20 space-y-4 max-w-lg">
          <WorkoraWordmark />

          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#E6DCFF]">
              <Sparkles className="w-3.5 h-3.5 text-[#FFC95C]" />
              <span>Welcome Back</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] mt-3">
              Unlock a World of <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(90deg, #C4B5FD, #93C5FD, #A56AFF)' }}
              >
                Opportunities
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-[#C6C4DF] mt-2.5 leading-relaxed max-w-md">
              Find jobs, freelance projects, internships and remote work — all in one place.
            </p>
          </div>
        </div>

        {/* Center Exact Boy + Desk + Plant + Mug Scene with Floating Cards */}
        <div className="relative z-20 my-4 lg:my-1 h-[270px] sm:h-[310px] flex items-center justify-center">
          {/* Animated Orbiting Glass Cards */}
          <motion.div
            animate={{ x: [0, 7, 0], y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-2 left-2 sm:left-6 z-30 px-3.5 py-2 rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2 -rotate-6"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#8A45FF] to-[#5720DC] flex items-center justify-center text-white">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-bold">Jobs</span>
          </motion.div>

          <motion.div
            animate={{ x: [0, -5, 0], y: [0, 7, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-24 left-0 sm:left-2 z-30 px-3.5 py-2 rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2 -rotate-3"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#A56AFF] to-[#5720DC] flex items-center justify-center text-white">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-bold">Internships</span>
          </motion.div>

          <motion.div
            animate={{ x: [0, -7, 0], y: [0, -7, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-2 right-2 sm:right-8 z-30 px-3.5 py-2 rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2 rotate-3"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#73C7FF] to-[#7135F5] flex items-center justify-center text-white">
              <Code2 className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-bold leading-tight">
              Freelance<br />Projects
            </span>
          </motion.div>

          <motion.div
            animate={{ x: [0, 5, 0], y: [0, 8, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-28 right-0 sm:right-4 z-30 px-3.5 py-2 rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 shadow-xl flex items-center gap-2 rotate-2"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#73C7FF] to-[#4338CA] flex items-center justify-center text-white">
              <Globe className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-bold leading-tight">
              Remote<br />Work
            </span>
          </motion.div>

          {/* Extracted Exact Boy + Desk + Plant + Books + Workora Mug */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-20 w-[330px] sm:w-[440px] h-[220px] sm:h-[285px]"
          >
            <Image
              src="/images/workora-login-boy.png"
              alt="Workora Freelancer at Desk"
              fill
              unoptimized
              priority
              className="object-contain"
            />
          </motion.div>
        </div>

        {/* Bottom 3 Trust Badges */}
        <div className="relative z-20 pt-4 border-t border-white/10 grid grid-cols-3 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#A56AFF] shrink-0" />
            <div>
              <div className="font-bold text-white leading-tight">Trusted Platform</div>
              <div className="text-[10px] text-[#C6C4DF]">Verified opportunities</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#FFC95C] shrink-0" />
            <div>
              <div className="font-bold text-white leading-tight">Fast &amp; Secure</div>
              <div className="text-[10px] text-[#C6C4DF]">Start in seconds</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#73C7FF] shrink-0" />
            <div>
              <div className="font-bold text-white leading-tight">Growing Community</div>
              <div className="text-[10px] text-[#C6C4DF]">10K+ professionals</div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SOFT LAVENDER-WHITE LOGIN PANEL (44%) */}
      <div
        className="w-full lg:w-[44%] flex flex-col items-center justify-center px-5 sm:px-8 py-12 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(165, 106, 255, 0.16) 0%, transparent 45%), radial-gradient(circle at 20% 85%, rgba(115, 199, 255, 0.18) 0%, transparent 45%), linear-gradient(180deg, #F8F7FF 0%, #EFEFFF 100%)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-[420px] min-h-[450px] bg-white/90 backdrop-blur-2xl rounded-[30px] border border-white p-8 sm:p-10 shadow-[0_24px_60px_-15px_rgba(113,53,245,0.18)] text-center relative overflow-hidden flex flex-col justify-center"
        >
          {/* Sweeping Lavender Silk Wave at Bottom Inside Card (Exact Match to Reference) */}
          <svg
            className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-24 opacity-80"
            viewBox="0 0 420 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 45 C 110 10, 260 85, 420 35 L 420 100 L 0 100 Z"
              fill="url(#cardWaveGrad1)"
            />
            <path
              d="M0 68 C 140 90, 280 25, 420 65 L 420 100 L 0 100 Z"
              fill="url(#cardWaveGrad2)"
              opacity="0.7"
            />
            <defs>
              <linearGradient id="cardWaveGrad1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#EDE7FF" />
                <stop offset="100%" stopColor="#E6EFFF" />
              </linearGradient>
              <linearGradient id="cardWaveGrad2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D8CCFF" />
                <stop offset="100%" stopColor="#EFEBFF" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <WorkoraWordmark darkText />
            </div>

            <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#14132F]">
              Login to <span className="text-[#7135F5]">Workora</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#656783] mt-2 leading-relaxed max-w-xs mx-auto">
              Access your dashboard, saved projects and new opportunities.
            </p>

            {error && (
              <div className="mt-5 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 text-left">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              disabled={googleLoading}
              onClick={handleGoogleLogin}
              className="mt-8 w-full py-3.5 px-6 rounded-full bg-white border-2 border-[#E6DCFF] hover:border-[#7135F5] shadow-[0_10px_28px_-6px_rgba(113,53,245,0.22)] hover:-translate-y-0.5 transition-all flex items-center justify-between gap-3 group disabled:opacity-60"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>

              <span className="text-sm font-bold text-[#14132F]">
                {googleLoading ? 'Connecting with Google...' : 'Continue with Google'}
              </span>

              <ArrowRight className="w-4 h-4 text-[#7135F5] group-hover:translate-x-1 transition-transform shrink-0" />
            </button>

            <div className="mt-6 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F0ECFF] text-[#6735E8] text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Secure &amp; One-Click Login</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#09081E]" />}>
      <LoginContent />
    </Suspense>
  );
}
