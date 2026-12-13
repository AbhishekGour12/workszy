'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  Search,
  Coins,
  UserCheck,
  UserX,
  X,
  Filter,
  RotateCcw,
  CheckSquare,
  Trash2,
  Eye,
} from 'lucide-react';
import { apiFetch } from '@/services/api';

interface AdminUserRow {
  id: string;
  email: string;
  status: 'ACTIVE' | 'SUSPENDED';
  isVerified: boolean;
  createdAt: string;
  lastLoginAt?: string | null;
  role: { name: string };
  profile?: { fullName?: string; phone?: string; location?: string };
  wallet?: { balance: number; totalPurchased: number; totalSpent: number };
}

interface UserDetailResponse {
  user: AdminUserRow;
  unlocks: { id: string; creditsSpent: number; createdAt: string; opportunity?: { title: string; opportunityType: string } }[];
  payments: { id: string; amountInr: number; creditsAmount: number; status: string; createdAt: string }[];
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Selection & Bulk
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [notice, setNotice] = useState('');

  // Modals
  const [adjustUser, setAdjustUser] = useState<AdminUserRow | null>(null);
  const [adjustAmount, setAdjustAmount] = useState(50);
  const [adjustReason, setAdjustReason] = useState('Promotional bonus credits');
  const [detailModal, setDetailModal] = useState<UserDetailResponse | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '100' });
      if (q.trim()) params.set('q', q.trim());
      if (statusFilter) params.set('status', statusFilter);
      if (roleFilter) params.set('role', roleFilter);
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);

      const res = await apiFetch<{ data: { items: AdminUserRow[] } }>(`/admin/users?${params.toString()}`);
      setUsers(res.data.items);
      setSelectedIds([]);
    } finally {
      setLoading(false);
    }
  }, [q, statusFilter, roleFilter, dateFrom, dateTo]);

  useEffect(() => {
    loadUsers().catch(() => {});
  }, [loadUsers]);

  const resetFilters = () => {
    setQ('');
    setStatusFilter('');
    setRoleFilter('');
    setDateFrom('');
    setDateTo('');
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === users.length) setSelectedIds([]);
    else setSelectedIds(users.map((u) => u.id));
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkAction = async (action: 'ACTIVATE' | 'SUSPEND' | 'DELETE') => {
    if (selectedIds.length === 0) return;
    if (action === 'DELETE' && !confirm(`Delete ${selectedIds.length} selected user(s)?`)) return;
    try {
      const res = await apiFetch<{ message: string }>('/admin/users/bulk-action', {
        method: 'POST',
        body: JSON.stringify({ ids: selectedIds, action }),
      });
      setNotice(res.message);
      await loadUsers();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Bulk action failed');
    }
  };

  const toggleStatus = async (id: string) => {
    await apiFetch(`/admin/users/${id}/toggle-status`, { method: 'PATCH' });
    await loadUsers();
  };

  const openDetail = async (id: string) => {
    const res = await apiFetch<{ data: UserDetailResponse }>(`/admin/users/${id}`);
    setDetailModal(res.data);
  };

  const handleAdjustCredits = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustUser) return;
    await apiFetch('/admin/credit-adjustments', {
      method: 'POST',
      body: JSON.stringify({
        userId: adjustUser.id,
        amount: Number(adjustAmount),
        reason: adjustReason,
      }),
    });
    setNotice(`Credits adjusted for ${adjustUser.email}`);
    setAdjustUser(null);
    await loadUsers();
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111029]">User Management</h1>
        <p className="text-sm text-[#64748B]">Search, filter by date/role/status, bulk manage accounts, and adjust wallet credits.</p>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center justify-between">
          <span>{notice}</span>
          <button onClick={() => setNotice('')}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Filters Bar */}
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
              placeholder="Search by user name or email..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#EAE8F4] text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#EAE8F4] text-xs bg-white"
          >
            <option value="">All Roles</option>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
            <option value="SUPER_ADMIN">SUPER_ADMIN</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} title="Joined From" className="px-2 py-2 rounded-xl border border-[#EAE8F4] text-xs" />
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} title="Joined To" className="px-2 py-2 rounded-xl border border-[#EAE8F4] text-xs" />
          </div>
        </div>
      </div>

      {/* Bulk Bar */}
      {selectedIds.length > 0 && (
        <div className="bg-[#12102E] text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-[#A56AFF]" />
            {selectedIds.length} user(s) selected
          </span>
          <div className="flex items-center gap-2">
            <button onClick={() => handleBulkAction('ACTIVATE')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-xs font-bold">
              Bulk Activate
            </button>
            <button onClick={() => handleBulkAction('SUSPEND')} className="px-3 py-1.5 rounded-lg bg-amber-600 text-xs font-bold">
              Bulk Suspend
            </button>
            <button onClick={() => handleBulkAction('DELETE')} className="px-3 py-1.5 rounded-lg bg-red-600 text-xs font-bold inline-flex items-center gap-1">
              <Trash2 className="w-3.5 h-3.5" /> Bulk Delete
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#EAE8F4] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8F9FE] border-b border-[#EAE8F4] text-xs text-[#64748B]">
              <tr>
                <th className="py-3.5 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={users.length > 0 && selectedIds.length === users.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="py-3.5 px-3">User</th>
                <th className="py-3.5 px-3">Role</th>
                <th className="py-3.5 px-3">Wallet (Bal / Bought / Spent)</th>
                <th className="py-3.5 px-3">Joined</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8F4]">
              {loading ? (
                <tr><td colSpan={7} className="py-8 text-center text-xs text-[#64748B]">Loading users...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={7} className="py-8 text-center text-xs text-[#64748B]">No users found.</td></tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-4">
                      <input type="checkbox" checked={selectedIds.includes(u.id)} onChange={() => toggleSelect(u.id)} />
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-[#111029]">{u.profile?.fullName || u.email}</div>
                      <div className="text-xs text-[#64748B]">{u.email}</div>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-[#6C3BF5] text-xs font-bold">
                        {u.role.name}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-xs font-semibold text-[#111029]">
                      <span className="text-[#6C3BF5] font-bold">{u.wallet?.balance ?? 0} pts</span>
                      <span className="text-[#64748B]"> • +{u.wallet?.totalPurchased ?? 0} / -{u.wallet?.totalSpent ?? 0}</span>
                    </td>
                    <td className="py-3.5 px-3 text-xs text-[#64748B]">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          u.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        onClick={() => openDetail(u.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-[#EAE8F4] text-xs font-semibold text-[#111029] hover:border-[#6C3BF5] inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                      <button
                        onClick={() => setAdjustUser(u)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#F5F3FF] text-[#6C3BF5] text-xs font-bold hover:bg-[#EDE9FE] inline-flex items-center gap-1"
                      >
                        <Coins className="w-3.5 h-3.5" /> Credits
                      </button>
                      {u.role.name !== 'SUPER_ADMIN' && (
                        <button
                          onClick={() => toggleStatus(u.id)}
                          className={`p-1.5 rounded-lg border border-[#EAE8F4] ${
                            u.status === 'ACTIVE' ? 'text-red-500 hover:bg-red-50' : 'text-emerald-600 hover:bg-emerald-50'
                          }`}
                          title={u.status === 'ACTIVE' ? 'Suspend User' : 'Activate User'}
                        >
                          {u.status === 'ACTIVE' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjust Credits Modal */}
      {adjustUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-[#111029]">Adjust Credits</h2>
              <button onClick={() => setAdjustUser(null)}><X className="w-5 h-5" /></button>
            </div>
            <p className="text-xs text-[#64748B] mb-4">
              User: <span className="font-bold text-[#111029]">{adjustUser.email}</span> (Current balance:{' '}
              {adjustUser.wallet?.balance ?? 0} pts)
            </p>
            <form onSubmit={handleAdjustCredits} className="space-y-4">
              <div>
                <label className="text-xs font-bold block mb-1">Amount (+ to add, - to deduct)</label>
                <input
                  type="number"
                  required
                  value={adjustAmount}
                  onChange={(e) => setAdjustAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold block mb-1">Audit Reason</label>
                <input
                  type="text"
                  required
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8F4] text-sm"
                />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#6C3BF5] text-white text-sm font-bold">
                Apply Credit Adjustment
              </button>
            </form>
          </div>
        </div>
      )}

      {/* User Detail Modal */}
      {detailModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-[#111029]">{detailModal.user.profile?.fullName || detailModal.user.email}</h2>
                <p className="text-xs text-[#64748B]">{detailModal.user.email} • {detailModal.user.role.name}</p>
              </div>
              <button onClick={() => setDetailModal(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#F8F9FE]">
                <div className="text-lg font-extrabold text-[#6C3BF5]">{detailModal.user.wallet?.balance ?? 0}</div>
                <div className="text-[11px] text-[#64748B]">Balance</div>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F9FE]">
                <div className="text-lg font-extrabold text-[#111029]">{detailModal.unlocks.length}</div>
                <div className="text-[11px] text-[#64748B]">Unlocked</div>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F9FE]">
                <div className="text-lg font-extrabold text-emerald-600">{detailModal.payments.length}</div>
                <div className="text-[11px] text-[#64748B]">Orders</div>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase text-[#64748B] mb-2">Unlocked Opportunities</h3>
              {detailModal.unlocks.length === 0 ? (
                <p className="text-xs text-[#64748B]">No unlocked opportunities.</p>
              ) : (
                <div className="space-y-1.5">
                  {detailModal.unlocks.map((u) => (
                    <div key={u.id} className="p-2.5 rounded-xl bg-[#F8F9FE] flex justify-between text-xs">
                      <span className="font-semibold">{u.opportunity?.title} ({u.opportunity?.opportunityType})</span>
                      <span className="font-bold text-[#6C3BF5]">{u.creditsSpent} pts</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
