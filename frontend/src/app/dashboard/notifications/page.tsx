'use client';

import React, { useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { apiFetch } from '@/services/api';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>([]);

  const load = () => {
    apiFetch<{ data: NotificationItem[] }>('/user/notifications')
      .then((res) => setItems(res.data))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const markAllRead = async () => {
    await apiFetch('/user/notifications/all/read', { method: 'PATCH' });
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111029]">Notifications</h1>
          <p className="text-sm text-[#64748B] mt-1">Updates on your wallet, unlocks, and account.</p>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#EAE8F4] text-xs font-semibold text-[#6C3BF5]"
        >
          <CheckCheck className="w-4 h-4" />
          Mark all read
        </button>
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EAE8F4] p-10 text-center text-sm text-[#64748B]">
            No notifications yet.
          </div>
        ) : (
          items.map((n) => (
            <div
              key={n.id}
              className={`bg-white rounded-2xl border p-4 flex items-start gap-3.5 ${
                n.isRead ? 'border-[#EAE8F4]' : 'border-[#6C3BF5]/40 bg-[#F3EEFF]/20'
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-[#F3EEFF] text-[#6C3BF5] flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-[#111029]">{n.title}</div>
                <p className="text-xs text-[#475569] mt-0.5">{n.message}</p>
                <div className="text-[11px] text-[#64748B] mt-1">
                  {new Date(n.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
