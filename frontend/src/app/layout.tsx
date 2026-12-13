import type { Metadata, Viewport } from 'next';
import React, { Suspense } from 'react';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { PwaInstallProvider } from '@/components/PwaInstallProvider';
import MobileBottomNav from '@/components/MobileBottomNav';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Workora — Opportunities Within Reach | Jobs, Freelance & Internships',
  description:
    'Discover exciting job openings, freelance projects, internships, and remote opportunities. Unlock verified client contacts with Workora credits.',
  keywords: ['jobs', 'freelance projects', 'internships', 'remote work', 'workora'],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Workora',
  },
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#7135F5',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F7F8FF] text-[#11152F] pb-[68px] md:pb-0">
        <AuthProvider>
          <PwaInstallProvider>
            {children}
            <Suspense fallback={null}>
              <MobileBottomNav />
            </Suspense>
          </PwaInstallProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
