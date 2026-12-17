import type { Metadata } from 'next';
import PolicyLayout from '@/components/PolicyLayout';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Review the Terms & Conditions for using the Workszy jobs, internships, and freelance marketplace.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <PolicyLayout badge="Legal Terms" title="Terms &" highlight="Conditions">
      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">1. Acceptance of Terms</h2>
        <p>
          By accessing or using Workszy (&quot;the Platform&quot;), owned and operated by <strong>Abhishek Gour</strong> in India, you agree to comply with and be bound by these Terms &amp; Conditions. If you do not agree, please discontinue use of the Platform.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">2. Platform Services</h2>
        <p>
          Workszy provides a digital marketplace connecting professionals, freelancers, and students with job openings, internships, remote roles, and freelance projects. Job listings are free to apply via external company websites. Verified freelance project client contact details are unlocked using prepaid Workszy Access Credits purchased in Indian Rupees (₹).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">3. User Accounts &amp; Conduct</h2>
        <p>
          You are responsible for maintaining the confidentiality of your login credentials and all activity under your account. Misuse of unlocked client contact details, spamming, or automated scraping is strictly prohibited and may result in account suspension.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">4. Payments &amp; Credits</h2>
        <p>
          All credit package purchases are billed in INR (₹) via Razorpay. Prepaid Access Credits have no cash value, cannot be withdrawn, transferred, or exchanged for currency, and are valid exclusively for unlocking eligible freelance project contact details on Workszy. Once a project is unlocked, its contact details remain accessible in your dashboard without duplicate charges.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">5. Governing Law &amp; Contact</h2>
        <p>
          These terms are governed by the laws of India, with jurisdiction in Indore, Madhya Pradesh. Legal Entity / Operator: <strong>Abhishek Gour</strong>. For questions or grievance redressal, reach us at <strong>workszy.official@gmail.com</strong>.
        </p>
      </section>
    </PolicyLayout>
  );
}
