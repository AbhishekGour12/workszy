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

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://workszy.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Workszy — Opportunities Within Reach | Jobs, Freelance & Internships',
    template: '%s | Workszy',
  },
  description:
    'Discover verified job openings, freelance projects, internships, and remote opportunities across India and globally. Unlock direct client contacts with Workszy credits.',
  applicationName: 'Workszy',
  authors: [{ name: 'Workszy', url: siteUrl }],
  creator: 'Workszy',
  publisher: 'Workszy',
  keywords: [
    'Workszy',
    'workszy.in',
    'jobs in India',
    'freelance projects',
    'remote jobs',
    'internships',
    'verified client contacts',
    'hiring marketplace',
    'developer jobs',
    'design freelance',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Workszy',
    title: 'Workszy — Opportunities Within Reach | Jobs, Freelance & Internships',
    description:
      'Discover verified job openings, freelance projects, internships, and remote opportunities. Unlock direct client contacts with Workszy credits.',
    images: [
      {
        url: '/images/workszy-hero-freelancer.webp',
        width: 1200,
        height: 630,
        alt: 'Workszy — Jobs, Freelance Projects & Internships',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workszy — Opportunities Within Reach | Jobs, Freelance & Internships',
    description:
      'Discover verified job openings, freelance projects, internships, and remote opportunities on Workszy.',
    images: ['/images/workszy-hero-freelancer.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Workszy',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/logo.svg', type: 'image/svg+xml' },
    ],
    apple: '/icons/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#7135F5',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Workszy',
        url: siteUrl,
        logo: `${siteUrl}/logo.svg`,
        email: 'workszy.official@gmail.com',
      },
      {
        '@type': 'WebSite',
        name: 'Workszy',
        url: siteUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${siteUrl}/opportunities?search={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F7F8FF] text-[#11152F] pb-[68px] md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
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
