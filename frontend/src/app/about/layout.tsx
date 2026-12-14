import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'About Workszy',
  description:
    'Learn about Workszy — our mission to connect freelancers, students, and professionals with verified jobs, internships, and direct client projects.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Workszy — Opportunities Within Reach',
    description:
      'Discover how Workszy connects talent with verified jobs, freelance projects, and internships without middlemen.',
    url: '/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
