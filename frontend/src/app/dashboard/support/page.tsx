'use client';

import React, { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

interface Ticket {
  id: string;
  subject: string;
  message: string;
  status: string;
  adminReply?: string;
  createdAt: string;
}

export default function DashboardSupportPage() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadTickets = () => {
    apiFetch<{ data: Ticket[] }>('/user/support')
      .then((res) => setTickets(res.data))
      .catch(() => {});
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      await apiFetch('/user/support', {
        method: 'POST',
        body: JSON.stringify({
          name: user.fullName,
          email: user.email,
          subject,
          message,
        }),
      });
      setSubject('');
      setMessage('');
      loadTickets();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">Support Center</h1>
        <p className="text-sm text-[#64748B] mt-1">Need help with credits or an opportunity? Open a ticket.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#EAE8F4] p-6 workora-card-shadow space-y-4">
        <input
          required
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
        />
        <textarea
          required
          rows={3}
          placeholder="Describe your issue..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? 'Submitting...' : 'Submit Ticket'}</span>
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-base font-bold text-[#111029]">Your Tickets</h2>
        {tickets.length === 0 ? (
          <p className="text-sm text-[#64748B]">No support tickets yet.</p>
        ) : (
          tickets.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl border border-[#EAE8F4] p-5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="font-bold text-sm text-[#111029]">{t.subject}</div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6C3BF5] text-[11px] font-bold">
                  {t.status}
                </span>
              </div>
              <p className="text-xs text-[#475569]">{t.message}</p>
              {t.adminReply && (
                <div className="mt-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                  <strong>Admin Reply:</strong> {t.adminReply}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
