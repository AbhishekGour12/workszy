import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ)',
  description:
    'Find answers about Workszy credits, verified job and freelance listings, Instamojo payments, and unlocking direct client contacts.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'Workszy FAQ',
    description: 'Answers to common questions about Workszy opportunities, credits, and accounts.',
    url: '/faq',
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
