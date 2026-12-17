'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  ChevronRight,
  Headphones,
} from 'lucide-react';
import Navbar from '@/components/homepage/Navbar';
import Footer from '@/components/Footer';
import { apiFetch } from '@/services/api';

const CONTACT_CARDS = [
  {
    title: 'Chat with Us',
    subtitle: 'Get quick help from our support team.',
    icon: MessageCircle,
    href: '#contact-form',
  },
  {
    title: 'Email Us',
    subtitle: 'workszy.official@gmail.com',
    icon: Mail,
    href: 'mailto:workszy.official@gmail.com',
  },
  {
    title: 'Call Us',
    subtitle: '+91 98765 43210',
    icon: Phone,
    href: 'tel:+919876543210',
  },
  {
    title: 'Our Location',
    subtitle: 'Operated by Abhishek Gour • Indore, MP, India',
    icon: MapPin,
    href: '#contact-form',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await apiFetch('/user/support', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FF]">
      {/* Dark Cosmic Hero */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            'radial-gradient(circle at 75% 45%, rgba(113,53,245,0.52) 0%, transparent 48%), radial-gradient(circle at 20% 25%, rgba(67,56,202,0.38) 0%, transparent 45%), linear-gradient(125deg, #08091D 0%, #0B1030 48%, #15113F 100%)',
        }}
      >
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold text-[#E6DCFF]">
                <Headphones className="w-3.5 h-3.5 text-[#A56AFF]" />
                <span>Contact Us</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                Get in Touch with{' '}
                <span className="bg-gradient-to-r from-[#A56AFF] via-[#8A45FF] to-[#73C7FF] bg-clip-text text-transparent">
                  Workszy
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#C6C4DF] max-w-lg leading-relaxed">
                Have questions, feedback or need support? We&apos;re always here to help you grow your career and projects.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[440px] h-[250px] sm:h-[290px]"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 84% 82% at 50% 50%, #000 62%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 84% 82% at 50% 50%, #000 62%, transparent 100%)',
                }}
              >
                <Image
                  src="/images/workszy-contact-3d.webp"
                  alt="Contact Workszy 3D Support Illustration"
                  fill
                  priority
                  sizes="(max-width: 768px) 280px, 420px"
                  className="object-contain"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blended Lavender-White Contact Section */}
      <main
        id="contact-form"
        className="flex-1 relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 12% 20%, rgba(165,106,255,0.16) 0%, transparent 45%), radial-gradient(circle at 88% 80%, rgba(115,199,255,0.18) 0%, transparent 45%), linear-gradient(180deg, #F8F7FF 0%, #EFEFFF 100%)',
        }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-start relative z-10">
          {/* Left 4 Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {CONTACT_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.title}
                  href={card.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-white/80 backdrop-blur-xl border border-white shadow-[0_12px_32px_-10px_rgba(113,53,245,0.14)] hover:-translate-y-0.5 hover:border-[#B49AFF] transition-all group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F0ECFF] to-[#E6EFFF] text-[#6735E8] flex items-center justify-center shrink-0 shadow-inner">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-[#14132F]">{card.title}</div>
                      <div className="text-xs text-[#656783] truncate mt-0.5">{card.subtitle}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#656783] group-hover:text-[#7135F5] group-hover:translate-x-0.5 transition-all shrink-0" />
                </motion.a>
              );
            })}
          </div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 bg-white/85 backdrop-blur-2xl rounded-[28px] border border-white p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(113,53,245,0.18)]"
          >
            <h2 className="text-xl font-extrabold text-[#14132F]">Send us a Message</h2>
            <p className="text-xs text-[#656783] mt-1 mb-6">
              Fill in the details and we&apos;ll get back to you shortly.
            </p>

            {sent ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-extrabold text-[#14132F]">Message Received!</h3>
                <p className="text-sm text-[#656783]">Our support team will respond to your query soon.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#14132F] mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#7135F5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#14132F] mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#7135F5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#14132F] mb-1.5">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#7135F5]"
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Credits & Billing">Credits &amp; Billing</option>
                    <option value="Freelance Project Support">Freelance Project Support</option>
                    <option value="Job Listing Help">Job Listing Help</option>
                    <option value="Technical Support">Technical Support</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#14132F] mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Type your message here..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCFF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#7135F5]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#8A45FF] to-[#5720DC] text-white text-sm font-bold shadow-[0_10px_28px_rgba(113,53,245,0.4)] hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
