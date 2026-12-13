'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/homepage/Navbar';
import CreditPackagesSection from '@/components/homepage/CreditPackagesSection';
import Footer from '@/components/Footer';
import { apiFetch } from '@/services/api';
import type { CreditPackage } from '@/types';

const FALLBACK_PACKAGES: CreditPackage[] = [
  { id: 'pkg-1', name: 'Starter', slug: 'starter', description: 'Get started and explore freelance projects.', priceInr: 99, credits: 100, isPopular: false, isActive: true, sortOrder: 1 },
  { id: 'pkg-2', name: 'Basic', slug: 'basic', description: 'More credits for active freelancers.', priceInr: 199, credits: 250, isPopular: true, isActive: true, sortOrder: 2 },
  { id: 'pkg-3', name: 'Standard', slug: 'standard', description: 'Best value for professionals.', priceInr: 499, credits: 700, isPopular: false, isActive: true, sortOrder: 3 },
  { id: 'pkg-4', name: 'Premium', slug: 'premium', description: 'Maximum access for serious freelancers.', priceInr: 999, credits: 1600, isPopular: false, isActive: true, sortOrder: 4 },
];

export default function PricingPage() {
  const [packages, setPackages] = useState<CreditPackage[]>(FALLBACK_PACKAGES);

  useEffect(() => {
    apiFetch<{ data: CreditPackage[] }>('/wallet/packages')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setPackages(res.data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#09081E]">
      <Navbar />
      <main className="flex-1">
        <CreditPackagesSection packages={packages} />
      </main>
      <Footer />
    </div>
  );
}
