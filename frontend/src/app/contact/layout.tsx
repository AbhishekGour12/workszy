import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the Workszy team at workszy.official@gmail.com for support, partnerships, billing queries, or feedback.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Workszy',
    description: 'Reach out to Workszy support at workszy.official@gmail.com.',
    url: '/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
