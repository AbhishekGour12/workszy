'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Search, Filter, RotateCcw, CreditCard, Coins } from 'lucide-react';
import { apiFetch } from '@/services/api';

interface PaymentRow {
  id: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  amountInr: number;
  creditsAmount: number;
  status: string;
  createdAt: string;
  user?: { email: string; profile?: { fullName?: string } };
  package?: { name: string };
}

interface TransactionRow {
  id: string;
  transactionType: string;
  amount: number;
  balanceAfter: number;
  description: string;
  createdAt: string;
  user?: { email: string; profile?: { fullName?: string } };
}

export default function AdminPaymentsPage() {
  const [tab, setTab] = useState<'payments' | 'ledger'>('payments');
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [transactions, setTransactions] = useState<TransactionRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [txTypeFilter, setTxTypeFilter] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const pParams = new URLSearchParams();
      if (q.trim()) pParams.set('q', q.trim());
      if (statusFilter) pParams.set('status', statusFilter);
      if (minAmount !== '') pParams.set('minAmount', minAmount);
      if (maxAmount !== '') pParams.set('maxAmount', maxAmount);
      if (dateFrom) pParams.set('dateFrom', dateFrom);
      if (dateTo) pParams.set('dateTo', dateTo);

      const tParams = new URLSearchParams();
      if (q.trim()) tParams.set('q', q.trim());
      if (txTypeFilter) tParams.set('type', txTypeFilter);
      if (dateFrom) tParams.set('dateFrom', dateFrom);
      if (dateTo) tParams.set('dateTo', dateTo);

      const [payRes, txRes] = await Promise.all([
        apiFetch<{ data: PaymentRow[] }>(`/admin/payments?${pParams.toString()}`),
        apiFetch<{ data: TransactionRow[] }>(`/admin/transactions?${tParams.toString()}`),
      ]);
      setPayments(payRes.data);
      setTransactions(txRes.data);
    } finally {
      setLoading(false);
    }
  }, [q, statusFilter, txTypeFilter, minAmount, maxAmount, dateFrom, dateTo]);

  useEffect(() => {
    loadData().catch(() => {});
  }, [loadData]);

  const resetFilters = () => {
    setQ('');
    setStatusFilter('');
    setTxTypeFilter('');
    setMinAmount('');
    setMaxAmount('');
    setDateFrom('');
    setDateTo('');
  };

  const totalPaidInr = payments.filter((p) => p.status === 'PAID').reduce((s, p) => s + p.amountInr, 0);
  const totalCreditsIssued = payments.filter((p) => p.status === 'PAID').reduce((s, p) => s + p.creditsAmount, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111029]">Payments &amp; Credit Ledger</h1>
          <p className="text-sm text-[#64748B]">All Razorpay orders, payment statuses, and credit wallet transactions.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-[#EAE8F4]">
          <button
            onClick={() => setTab('payments')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              tab === 'payments' ? 'bg-[#6C3BF5] text-white' : 'text-[#64748B]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" /> Payment Orders ({payments.length})
          </button>
          <button
            onClick={() => setTab('ledger')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              tab === 'ledger' ? 'bg-[#6C3BF5] text-white' : 'text-[#64748B]'
            }`}
          >
            <Coins className="w-3.5 h-3.5" /> Credit Ledger ({transactions.length})
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-4">
          <div className="text-xs text-[#64748B]">Filtered Paid Revenue</div>
          <div className="text-xl font-extrabold text-emerald-600 mt-1">₹{totalPaidInr}</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-4">
          <div className="text-xs text-[#64748B]">Credits Purchased (Paid)</div>
          <div className="text-xl font-extrabold text-[#6C3BF5] mt-1">{totalCreditsIssued} pts</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#EAE8F4] p-4">
          <div className="text-xs text-[#64748B]">Total Orders Shown</div>
          <div className="text-xl font-extrabold text-[#111029] mt-1">{payments.length}</div>
        </div>
      </div>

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search email, order ID, payment ID, description..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
            />
          </div>
          {tab === 'payments' ? (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
            >
              <option value="">All Statuses</option>
              <option value="PAID">PAID</option>
              <option value="CREATED">CREATED</option>
              <option value="FAILED">FAILED</option>
            </select>
          ) : (
            <select
              value={txTypeFilter}
              onChange={(e) => setTxTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
            >
              <option value="">All Types</option>
              <option value="CREDIT">CREDIT</option>
              <option value="DEBIT">DEBIT</option>
              <option value="ADMIN_ADJUSTMENT">ADMIN_ADJUSTMENT</option>
            </select>
          )}
          <input
            type="number"
            min={0}
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            placeholder="Min ₹"
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
          />
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            title="From Date"
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            title="To Date"
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-[#EAE8F4] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {tab === 'payments' ? (
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8F9FE] border-b border-[#EAE8F4] text-xs text-[#64748B]">
                <tr>
                  <th className="py-3.5 px-4">User</th>
                  <th className="py-3.5 px-4">Package</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Credits</th>
                  <th className="py-3.5 px-4">Order / Payment ID</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8F4]">
                {loading ? (
                  <tr><td colSpan={7} className="py-8 text-center text-xs text-[#64748B]">Loading payments...</td></tr>
                ) : payments.length === 0 ? (
                  <tr><td colSpan={7} className="py-8 text-center text-xs text-[#64748B]">No payment orders match filters.</td></tr>
                ) : (
                  payments.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#111029]">{p.user?.profile?.fullName || 'User'}</div>
                        <div className="text-xs text-[#64748B]">{p.user?.email}</div>
                      </td>
                      <td className="py-3 px-4 font-semibold">{p.package?.name || '-'}</td>
                      <td className="py-3 px-4 font-bold text-[#111029]">₹{p.amountInr}</td>
                      <td className="py-3 px-4 font-bold text-[#6C3BF5]">{p.creditsAmount} pts</td>
                      <td className="py-3 px-4 text-xs font-mono text-[#64748B]">
                        <div>{p.razorpayOrderId}</div>
                        {p.razorpayPaymentId && <div className="text-[11px]">{p.razorpayPaymentId}</div>}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            p.status === 'PAID'
                              ? 'bg-emerald-50 text-emerald-700'
                              : p.status === 'FAILED'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#64748B]">{new Date(p.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8F9FE] border-b border-[#EAE8F4] text-xs text-[#64748B]">
                <tr>
                  <th className="py-3.5 px-4">User</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Description</th>
                  <th className="py-3.5 px-4">Credits</th>
                  <th className="py-3.5 px-4">Balance After</th>
                  <th className="py-3.5 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8F4]">
                {loading ? (
                  <tr><td colSpan={6} className="py-8 text-center text-xs text-[#64748B]">Loading ledger...</td></tr>
                ) : transactions.length === 0 ? (
                  <tr><td colSpan={6} className="py-8 text-center text-xs text-[#64748B]">No transactions match filters.</td></tr>
                ) : (
                  transactions.map((t) => (
                    <tr key={t.id}>
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#111029]">{t.user?.profile?.fullName || 'User'}</div>
                        <div className="text-xs text-[#64748B]">{t.user?.email}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-[#6C3BF5] text-[11px] font-bold">
                          {t.transactionType}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#475569]">{t.description}</td>
                      <td className={`py-3 px-4 font-bold ${t.amount >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                        {t.amount >= 0 ? `+${t.amount}` : t.amount} pts
                      </td>
                      <td className="py-3 px-4 font-semibold">{t.balanceAfter} pts</td>
                      <td className="py-3 px-4 text-xs text-[#64748B]">{new Date(t.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
