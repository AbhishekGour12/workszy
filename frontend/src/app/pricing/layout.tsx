import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Pricing & Credit Packages',
  description:
    'View transparent Workszy credit packages in INR. Browsing opportunities is 100% free — use credits only to unlock verified client contacts.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Workszy Pricing & Credit Packages',
    description: 'Affordable pay-as-you-go credit packs to unlock verified client emails, phones, and direct links.',
    url: '/pricing',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
