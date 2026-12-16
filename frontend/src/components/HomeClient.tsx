'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import HeroSection from './homepage/HeroSection';
import type { CreditPackage, Opportunity, Testimonial } from '@/types';

const ExploreOpportunities = dynamic(() => import('./homepage/ExploreOpportunities'));
const LatestOpportunities = dynamic(() => import('./homepage/LatestOpportunities'));
const CreditsPromotion = dynamic(() => import('./homepage/CreditsPromotion'));
const WhyChooseWorkora = dynamic(() => import('./homepage/WhyChooseWorkora'));
const HowItWorks = dynamic(() => import('./homepage/HowItWorks'));
const CreditPackagesSection = dynamic(() => import('./homepage/CreditPackagesSection'));
const TestimonialsSection = dynamic(() => import('./homepage/TestimonialsSection'));
const CTASection = dynamic(() => import('./homepage/CTASection'));
const Footer = dynamic(() => import('./Footer'));

interface HomeClientProps {
  latestJobs: Opportunity[];
  freelanceProjects: Opportunity[];
  latestInternships: Opportunity[];
  packages: CreditPackage[];
  testimonials: Testimonial[];
  stats: { label: string; value: string }[];
}

export default function HomeClient({
  latestJobs,
  freelanceProjects,
  latestInternships,
  packages,
  testimonials,
  stats,
}: HomeClientProps) {
  const combinedOpportunities: Opportunity[] = [];
  const maxLen = Math.max(latestJobs.length, freelanceProjects.length, latestInternships.length);
  for (let i = 0; i < maxLen; i++) {
    if (latestJobs[i]) combinedOpportunities.push(latestJobs[i]);
    if (freelanceProjects[i]) combinedOpportunities.push(freelanceProjects[i]);
    if (latestInternships[i]) combinedOpportunities.push(latestInternships[i]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7FF] text-[#14132F] overflow-x-clip">
      <main className="flex-1">
        {/* SECTION 1: Dark Hero, Transparent Navbar, Search & Overlapping Statistics Strip */}
        <HeroSection stats={stats} />

        {/* SECTION 2: Light Lavender-Blue Explore Opportunities Category Cards */}
        <ExploreOpportunities />

        {/* SECTION 3: Latest Opportunities (58%) + Workszy Credits Promotion (42%) */}
        <section
          className="relative py-12 pb-16 overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 14% 75%, rgba(165, 106, 255, 0.2) 0%, transparent 48%), radial-gradient(circle at 85% 20%, rgba(115, 199, 255, 0.22) 0%, transparent 50%), linear-gradient(135deg, #E4EEFF 0%, #F7F5FF 50%, #E7E1FF 100%)',
          }}
        >
          <div className="pointer-events-none absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-[#8A45FF]/10 blur-3xl" />
          <div className="pointer-events-none absolute top-10 right-1/3 w-64 h-64 rounded-full bg-[#73C7FF]/15 blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
              <div className="lg:col-span-7 min-w-0">
                <LatestOpportunities opportunities={combinedOpportunities} />
              </div>
              <div className="lg:col-span-5 min-w-0">
                <CreditsPromotion />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Why Choose Workszy (3x2 Frosted Glass Cards) */}
        <WhyChooseWorkora />

        {/* SECTION 5: How Workszy Works (3 Numbered Steps) */}
        <HowItWorks />

        {/* SECTION 6: Dark Cosmic Credit Packages */}
        <CreditPackagesSection packages={packages} />

        {/* SECTION 7: Testimonials */}
        <TestimonialsSection testimonials={testimonials} />

        {/* SECTION 8: Call-To-Action Banner */}
        <CTASection />
      </main>

      {/* SECTION 9: Footer */}
      <Footer />
    </div>
  );
}
