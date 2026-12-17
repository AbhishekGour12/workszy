import type { Metadata } from 'next';
import PolicyLayout from '@/components/PolicyLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read how Workszy collects, protects, and uses your personal data and account information.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <PolicyLayout badge="Data Protection" title="Privacy" highlight="Policy">
      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">1. Information We Collect</h2>
        <p>
          When you register or sign in with Google on Workszy (operated by <strong>Abhishek Gour</strong>), we collect your name, email address, profile photo, and optional profile details such as phone number, skills, resume, and portfolio links.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">2. Payment Information Security</h2>
        <p>
          All credit purchases are processed securely through Instamojo. Workszy does not store your full debit/credit card numbers, CVV, UPI PIN, or netbanking passwords on its servers. We only retain order IDs, payment IDs, and transaction receipts for billing and support auditing.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">3. How We Use Your Data</h2>
        <p>
          Your information is used to authenticate your session, manage your prepaid access credit balance, display your unlocked freelance contacts, send important account/payment notifications, and provide customer support.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">4. Data Sharing &amp; Deletion</h2>
        <p>
          We do not sell personal data to third parties. You may request account review or deletion anytime by contacting <strong>Abhishek Gour</strong> at <strong>workszy.official@gmail.com</strong> or submitting a request via our Contact Us page.
        </p>
      </section>
    </PolicyLayout>
  );
}
