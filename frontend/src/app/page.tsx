

import HomeClient from '@/components/HomeClient';
import { DEFAULT_PACKAGES, DEFAULT_STATS, DEFAULT_TESTIMONIALS } from '@/data/homepage';
import { DEMO_OPPORTUNITIES } from '@/data/opportunities';
import type { CreditPackage, Opportunity, Testimonial } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function getHomepageData() {
  try {
    const res = await fetch(`${API_BASE}/public/homepage`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const data = await getHomepageData();

  const latestJobs: Opportunity[] = data?.latestJobs?.length
    ? data.latestJobs
    : DEMO_OPPORTUNITIES.filter((o) => o.opportunityType === 'JOB');
  const freelanceProjects: Opportunity[] = data?.freelanceProjects?.length
    ? data.freelanceProjects
    : DEMO_OPPORTUNITIES.filter((o) => o.opportunityType === 'FREELANCE');
  const latestInternships: Opportunity[] = data?.latestInternships?.length
    ? data.latestInternships
    : DEMO_OPPORTUNITIES.filter((o) => o.opportunityType === 'INTERNSHIP');
  const packages: CreditPackage[] = data?.packages?.length ? data.packages : DEFAULT_PACKAGES;
  const testimonials: Testimonial[] = data?.settings?.testimonials?.length
    ? data.settings.testimonials
    : DEFAULT_TESTIMONIALS;
  const stats: { label: string; value: string }[] =
    data?.settings?.site_general?.heroStats || DEFAULT_STATS;

  return (
    <HomeClient
      latestJobs={latestJobs}
      freelanceProjects={freelanceProjects}
      latestInternships={latestInternships}
      packages={packages}
      testimonials={testimonials}
      stats={stats}
    />
  );
}
