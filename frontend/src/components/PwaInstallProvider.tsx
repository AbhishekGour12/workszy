'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Download, X, Share } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface PwaContextValue {
  canInstall: boolean;
  isIos: boolean;
  isStandalone: boolean;
  triggerInstall: () => Promise<void>;
}

const PwaContext = createContext<PwaContextValue>({
  canInstall: false,
  isIos: false,
  isStandalone: false,
  triggerInstall: async () => {},
});

export function usePwaInstall() {
  return useContext(PwaContext);
}

export function PwaInstallProvider({ children }: { children: React.ReactNode }) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIos(/iphone|ipad|ipod/.test(ua));

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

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
      }
      return;
    }
    if (isIos) {
      setShowIosGuide(true);
      return;
    }
    setShowIosGuide(true);
  };

  const canInstall = !isStandalone && (Boolean(deferredPrompt) || isIos);

  return (
    <PwaContext.Provider value={{ canInstall, isIos, isStandalone, triggerInstall }}>
      {children}

      {/* Mobile Right-Corner Install App Banner (re-appears every 5 minutes if dismissed) */}
      {!isStandalone && !dismissed && (
        <div className="fixed bottom-20 right-3 md:bottom-5 md:left-5 md:right-auto z-40 flex items-center gap-2 bg-[#120B38]/95 backdrop-blur-xl border border-[#8A45FF]/45 rounded-2xl p-2.5 pr-3 shadow-[0_12px_32px_rgba(113,53,245,0.45)] text-white max-w-[270px]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8A45FF] to-[#5419E8] flex items-center justify-center font-extrabold text-sm shrink-0">
            W
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-extrabold leading-tight">Install Workora App</div>
            <div className="text-[9px] text-[#C6C4DF] truncate">Fast mobile app experience</div>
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

      {/* iOS / Browser Install Guide Modal */}
      {showIosGuide && (
        <div className="fixed inset-0 z-[110] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-sm w-full p-6 shadow-2xl border border-[#E6DCFF] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#14132F]">Install Workora App</h3>
              <button onClick={() => setShowIosGuide(false)} className="p-1.5 rounded-full hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#656783] leading-relaxed">
              {isIos
                ? 'On iPhone/iPad Safari, tap the Share icon at the bottom of your screen, then choose "Add to Home Screen".'
                : 'Open your browser menu (⋮) and select "Install app" or "Add to Home screen" to use Workora like a native app.'}
            </p>
            <div className="p-3 rounded-2xl bg-[#F8F7FF] border border-[#EDE7FF] flex items-center gap-3 text-xs font-semibold text-[#5419E8]">
              <Share className="w-4 h-4 shrink-0" />
              <span>Share → Add to Home Screen</span>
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
