import type { Metadata } from 'next';
import React from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const res = await fetch(`${API_BASE}/public/opportunities/${id}`, { next: { revalidate: 300 } });
    if (res.ok) {
      const json = await res.json();
      const opp = json?.data;
      if (opp?.title) {
        const title = opp.publicCompanyName
          ? `${opp.title} at ${opp.publicCompanyName}`
          : opp.title;
        const description =
          opp.shortDescription ||
          `Apply to ${opp.title} on Workszy. Unlock verified client contact details directly.`;
        return {
          title,
          description,
          alternates: { canonical: `/opportunities/${id}` },
          openGraph: {
            title: `${title} | Workszy`,
            description,
            url: `/opportunities/${id}`,
          },
        };
      }
    }
  } catch {
    // Fall back to default metadata if API is unreachable during build/render
  }

  return {
    title: 'Opportunity Details',
    description: 'View verified job, internship, or freelance project details on Workszy.',
    alternates: { canonical: `/opportunities/${id}` },
  };
}

export default function OpportunityDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
