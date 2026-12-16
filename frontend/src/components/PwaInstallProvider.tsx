'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Download, X, Share, Bell } from 'lucide-react';
import { apiFetch } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface PwaContextValue {
  canInstall: boolean;
  isIos: boolean;
  isStandalone: boolean;
  pushSupported: boolean;
  pushPermission: NotificationPermission | 'unsupported';
  pushSubscribed: boolean;
  triggerInstall: () => Promise<void>;
  enablePushNotifications: () => Promise<boolean>;
}

const PwaContext = createContext<PwaContextValue>({
  canInstall: false,
  isIos: false,
  isStandalone: false,
  pushSupported: false,
  pushPermission: 'unsupported',
  pushSubscribed: false,
  triggerInstall: async () => {},
  enablePushNotifications: async () => false,
});

export function usePwaInstall() {
  return useContext(PwaContext);
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function PwaInstallProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [pushDismissed, setPushDismissed] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [pushSupported, setPushSupported] = useState(false);
  const [pushPermission, setPushPermission] = useState<NotificationPermission | 'unsupported'>('unsupported');
  const [pushSubscribed, setPushSubscribed] = useState(false);

  const syncPushSubscription = useCallback(async () => {
    if (typeof window === 'undefined') return false;
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      return false;
    }
    if (Notification.permission !== 'granted') return false;

    try {
      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        const res = await apiFetch<{ success: boolean; data: { publicKey: string } }>('/public/push/vapid-key');
        const publicKey = res?.data?.publicKey;
        if (!publicKey) return false;

        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(publicKey),
        });
      }

      const json = subscription.toJSON();
      if (json.endpoint && json.keys?.p256dh && json.keys?.auth) {
        await apiFetch('/public/push/subscribe', {
          method: 'POST',
          body: JSON.stringify({
            endpoint: json.endpoint,
            keys: {
              p256dh: json.keys.p256dh,
              auth: json.keys.auth,
            },
          }),
        });
        setPushSubscribed(true);
        return true;
      }
    } catch {
      // Ignore network/permission failures silently
    }
    return false;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ('serviceWorker' in navigator) {
      const registerSw = () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
      };
      if ('requestIdleCallback' in window) {
        (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback(
          registerSw,
          { timeout: 2000 }
        );
      } else {
        setTimeout(registerSw, 1200);
      }
    }

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIos(/iphone|ipad|ipod/.test(ua));

    const hasPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    setPushSupported(hasPush);
    if (hasPush) {
      setPushPermission(Notification.permission);
      if (Notification.permission === 'granted') {
        syncPushSubscription();
      }
    }

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setDismissed(true);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [syncPushSubscription]);

  // Re-link push subscription whenever user logs in/out
  useEffect(() => {
    if (user && pushSupported && Notification.permission === 'granted') {
      syncPushSubscription();
    }
  }, [user, pushSupported, syncPushSubscription]);

  // Re-show the Install App banner every 5 minutes on mobile if dismissed
  useEffect(() => {
    if (!dismissed || isStandalone) return;
    const timer = setTimeout(() => {
      setDismissed(false);
    }, 5 * 60 * 1000);
    return () => clearTimeout(timer);
  }, [dismissed, isStandalone]);

  const triggerInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      if (res.outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsStandalone(true);
      }
      return;
    }
    setShowIosGuide(true);
  };

  const enablePushNotifications = async () => {
    if (!pushSupported) return false;
    try {
      const permission = await Notification.requestPermission();
      setPushPermission(permission);
      if (permission === 'granted') {
        const ok = await syncPushSubscription();
        setPushDismissed(true);
        return ok;
      }
    } catch {
      // Ignore permission request error
    }
    return false;
  };

  const canInstall = !isStandalone && (Boolean(deferredPrompt) || isIos);
  const showPushPrompt = pushSupported && pushPermission === 'default' && !pushDismissed;

  return (
    <PwaContext.Provider
      value={{
        canInstall,
        isIos,
        isStandalone,
        pushSupported,
        pushPermission,
        pushSubscribed,
        triggerInstall,
        enablePushNotifications,
      }}
    >
      {children}

      {/* Mobile Right-Corner Install App Banner (1-click WebAPK install when supported) */}
      {!isStandalone && !dismissed && (
        <div className="fixed bottom-20 right-3 md:bottom-5 md:left-5 md:right-auto z-40 flex items-center gap-2 bg-[#120B38]/95 backdrop-blur-xl border border-[#8A45FF]/45 rounded-2xl p-2.5 pr-3 shadow-[0_12px_32px_rgba(113,53,245,0.45)] text-white max-w-[295px]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8A45FF] to-[#5419E8] flex items-center justify-center font-extrabold text-sm shrink-0">
            W
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-extrabold leading-tight">Install Workszy App</div>
            <div className="text-[9px] text-[#C6C4DF] truncate">
              {deferredPrompt ? 'One-tap install, no download needed' : 'Fast mobile app experience'}
            </div>
          </div>
          <button
            type="button"
            onClick={triggerInstall}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-[10px] font-extrabold shrink-0"
          >
            <Download className="w-3 h-3" />
            <span>Install</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss install prompt"
            className="p-1 rounded-full text-white/70 hover:text-white shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Non-intrusive Push Notification Opt-in Pill */}
      {showPushPrompt && (isStandalone || dismissed) && (
        <div className="fixed bottom-20 right-3 md:bottom-5 md:right-5 z-40 flex items-center gap-2 bg-[#120B38]/95 backdrop-blur-xl border border-[#8A45FF]/45 rounded-2xl p-2.5 pr-3 shadow-[0_12px_32px_rgba(113,53,245,0.4)] text-white max-w-[295px]">
          <div className="w-8 h-8 rounded-xl bg-[#6338F5]/25 border border-[#8A45FF]/40 flex items-center justify-center text-[#A56AFF] shrink-0">
            <Bell className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-extrabold leading-tight">Job &amp; Alert Notifications</div>
            <div className="text-[9px] text-[#C6C4DF] truncate">Get instant alerts for new posts</div>
          </div>
          <button
            type="button"
            onClick={enablePushNotifications}
            className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-[10px] font-extrabold shrink-0"
          >
            Allow
          </button>
          <button
            type="button"
            onClick={() => setPushDismissed(true)}
            aria-label="Dismiss notification prompt"
            className="p-1 rounded-full text-white/70 hover:text-white shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* iOS / Fallback Browser Install Guide Modal */}
      {showIosGuide && (
        <div className="fixed inset-0 z-[110] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-sm w-full p-6 shadow-2xl border border-[#E6DCFF] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#14132F]">Install Workszy App</h3>
              <button onClick={() => setShowIosGuide(false)} className="p-1.5 rounded-full hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#656783] leading-relaxed">
              {isIos
                ? 'On iPhone/iPad Safari, tap the Share icon at the bottom of your screen, then choose "Add to Home Screen".'
                : 'Tap your browser menu (⋮) and select "Install app" or "Add to Home screen" to install Workszy directly without downloading any file.'}
            </p>
            <div className="p-3 rounded-2xl bg-[#F8F7FF] border border-[#EDE7FF] flex items-center gap-3 text-xs font-semibold text-[#5419E8]">
              <Share className="w-4 h-4 shrink-0" />
              <span>{isIos ? 'Share → Add to Home Screen' : 'Menu (⋮) → Install app'}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowIosGuide(false)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8A45FF] to-[#5419E8] text-white text-xs font-bold"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </PwaContext.Provider>
  );
}
