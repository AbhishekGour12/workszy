import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Browse Jobs, Freelance Projects & Internships',
  description:
    'Explore curated remote jobs, freelance projects, and internships on Workszy. Filter by category, work mode, and skills for free.',
  alternates: { canonical: '/opportunities' },
  openGraph: {
    title: 'Explore Opportunities on Workszy',
    description: 'Browse verified jobs, freelance projects, internships, and remote roles on Workszy.',
    url: '/opportunities',
  },
};

export default function OpportunitiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
