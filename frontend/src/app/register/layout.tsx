import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Create your free Workszy account to browse jobs, freelance projects, and internships.',
  alternates: { canonical: '/register' },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
