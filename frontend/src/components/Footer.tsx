'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, ArrowRight, Send } from 'lucide-react';
import { WorkoraLogo } from './Navbar';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-[#11152F] text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-[#6338F5]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 w-[320px] h-[320px] rounded-full bg-blue-500/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-4">
            <WorkoraLogo darkText={false} />
            <p className="text-xs font-semibold text-[#A78BFA] tracking-wide">
              Opportunities Within Reach.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              A curated marketplace connecting ambitious professionals with verified jobs, internships, and freelance projects.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#6338F5] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#6338F5] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#6338F5] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
              <a
                href="#x"
                aria-label="X"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#6338F5] flex items-center justify-center text-slate-300 hover:text-white transition-colors text-xs font-bold"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="text-sm font-bold text-white mb-4">Quick Links</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/opportunities?type=JOB" className="hover:text-white transition-colors">Find Jobs</Link></li>
              <li><Link href="/opportunities?type=FREELANCE" className="hover:text-white transition-colors">Freelance Projects</Link></li>
              <li><Link href="/opportunities?type=INTERNSHIP" className="hover:text-white transition-colors">Internships</Link></li>
              <li><Link href="/opportunities?type=REMOTE" className="hover:text-white transition-colors">Remote Jobs</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Workszy</Link></li>
            </ul>
          </div>

          {/* For Users */}
          <div>
            <p className="text-sm font-bold text-white mb-4">For Users</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/dashboard" className="hover:text-white transition-colors">User Dashboard</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing &amp; Credits (₹)</Link></li>
              <li><Link href="/dashboard/wallet" className="hover:text-white transition-colors">Buy Credits</Link></li>
              <li><Link href="/dashboard/unlocked" className="hover:text-white transition-colors">Unlocked Contacts</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact &amp; Support</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <p className="text-sm font-bold text-white mb-4">Contact Us</p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <a href="mailto:workszy.official@gmail.com" className="hover:text-white transition-colors">
                  workszy.official@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A78BFA]" />
                <span>Indore, MP, India</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#6338F5] to-[#5125D8] hover:opacity-95 text-white text-xs font-semibold shadow-md shadow-[#6338F5]/25 transition-all"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-sm font-bold text-white mb-2">Stay Updated</p>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Receive weekly curated jobs and freelance project alerts.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6338F5]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="p-2.5 rounded-xl bg-[#6338F5] hover:bg-[#5125D8] text-white transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 mt-2">Thanks for subscribing!</p>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Workszy (Operated by Abhishek Gour). All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund &amp; Cancellation</Link>
            <span>•</span>
            <Link href="/shipping-policy" className="hover:text-white transition-colors">Digital Delivery Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
