'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Search, Filter, RotateCcw, Trash2, MessageSquare, X, CheckSquare } from 'lucide-react';
import { apiFetch } from '@/services/api';

interface SupportTicket {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  adminReply?: string | null;
  createdAt: string;
}

export default function AdminQueriesPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeTicket, setActiveTicket] = useState<SupportTicket | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replyStatus, setReplyStatus] = useState<SupportTicket['status']>('RESOLVED');
  const [notice, setNotice] = useState('');

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set('q', q.trim());
      if (statusFilter) params.set('status', statusFilter);
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);
      const res = await apiFetch<{ data: SupportTicket[] }>(`/admin/support?${params.toString()}`);
      setTickets(res.data);
      setSelectedIds([]);
    } finally {
      setLoading(false);
    }
  }, [q, statusFilter, dateFrom, dateTo]);

  useEffect(() => {
    loadTickets().catch(() => {});
  }, [loadTickets]);

  const resetFilters = () => {
    setQ('');
    setStatusFilter('');
    setDateFrom('');
    setDateTo('');
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`Delete ${selectedIds.length} selected contact queries?`)) return;
    const res = await apiFetch<{ message: string }>('/admin/support/bulk-delete', {
      method: 'POST',
      body: JSON.stringify({ ids: selectedIds }),
    });
    setNotice(res.message);
    await loadTickets();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this query?')) return;
    await apiFetch(`/admin/support/${id}`, { method: 'DELETE' });
    setNotice('Contact query deleted.');
    await loadTickets();
  };

  const handleUpdateReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicket) return;
    await apiFetch(`/admin/support/${activeTicket.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: replyStatus, adminReply: replyText }),
    });
    setNotice('Query updated successfully.');
    setActiveTicket(null);
    await loadTickets();
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">Contact Queries &amp; Support</h1>
        <p className="text-sm text-[#64748B]">View, filter, reply to, and manage user contact form submissions.</p>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center justify-between">
          <span>{notice}</span>
          <button onClick={() => setNotice('')}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#EAE8F4] p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#111029] flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#6C3BF5]" />
            Search &amp; Filters
          </span>
          <button onClick={resetFilters} className="text-xs font-semibold text-[#6C3BF5] hover:underline flex items-center gap-1">
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, email, subject, message..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
          >
            <option value="">All Statuses</option>
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} title="From Date" className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs" />
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} title="To Date" className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs" />
        </div>
      </div>

      {selectedIds.length > 0 && (
        <div className="bg-[#12102E] text-white rounded-2xl p-4 flex items-center justify-between">
          <span className="text-xs font-bold flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-[#A56AFF]" /> {selectedIds.length} query(ies) selected
          </span>
          <button onClick={handleBulkDelete} className="px-3.5 py-1.5 rounded-lg bg-red-600 text-xs font-bold inline-flex items-center gap-1">
            <Trash2 className="w-3.5 h-3.5" /> Bulk Delete
          </button>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#EAE8F4] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8F9FE] border-b border-[#EAE8F4] text-xs text-[#64748B]">
              <tr>
                <th className="py-3.5 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={tickets.length > 0 && selectedIds.length === tickets.length}
                    onChange={() => setSelectedIds(selectedIds.length === tickets.length ? [] : tickets.map((t) => t.id))}
                  />
                </th>
                <th className="py-3.5 px-3">Sender</th>
                <th className="py-3.5 px-3">Subject &amp; Message</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8F4]">
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-xs text-[#64748B]">Loading queries...</td></tr>
              ) : tickets.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-xs text-[#64748B]">No contact queries found.</td></tr>
              ) : (
                tickets.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-4">
                      <input type="checkbox" checked={selectedIds.includes(t.id)} onChange={() => toggleSelect(t.id)} />
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-[#111029]">{t.name}</div>
                      <div className="text-xs text-[#64748B]">{t.email}</div>
                    </td>
                    <td className="py-3.5 px-3 max-w-md">
                      <div className="font-semibold text-[#111029]">{t.subject}</div>
                      <div className="text-xs text-[#64748B] line-clamp-2">{t.message}</div>
                      {t.adminReply && (
                        <div className="mt-1 text-[11px] text-[#6C3BF5] font-medium">Reply: {t.adminReply}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          t.status === 'RESOLVED' || t.status === 'CLOSED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : t.status === 'IN_PROGRESS'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-xs text-[#64748B]">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        onClick={() => {
                          setActiveTicket(t);
                          setReplyText(t.adminReply || '');
                          setReplyStatus(t.status);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-[#F5F3FF] text-[#6C3BF5] text-xs font-bold inline-flex items-center gap-1"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Reply
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="p-1.5 rounded-lg border border-[#EAE8F4] text-red-500 hover:bg-red-50"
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

      {activeTicket && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#111029]">Respond to Query</h2>
              <button onClick={() => setActiveTicket(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-3 rounded-xl bg-[#F8F9FE] text-xs space-y-1">
              <div className="font-bold text-[#111029]">{activeTicket.subject}</div>
              <div className="text-[#64748B]">From: {activeTicket.name} ({activeTicket.email})</div>
              <p className="text-[#334155] pt-1">{activeTicket.message}</p>
            </div>
            <form onSubmit={handleUpdateReply} className="space-y-3">
              <select
                value={replyStatus}
                onChange={(e) => setReplyStatus(e.target.value as SupportTicket['status'])}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm bg-white"
              >
                <option value="OPEN">OPEN</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
                <option value="CLOSED">CLOSED</option>
              </select>
              <textarea
                rows={4}
                placeholder="Write admin reply / resolution notes..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
              />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold">
                Save Response &amp; Status
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
