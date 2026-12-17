import type { Metadata } from 'next';
import PolicyLayout from '@/components/PolicyLayout';

export const metadata: Metadata = {
  title: 'Cancellation & Refund Policy',
  description: 'Learn about Workszy digital credit purchases, duplicate payment refunds, and cancellation terms.',
  alternates: { canonical: '/refund-policy' },
};

export default function RefundPolicyPage() {
  return (
    <PolicyLayout badge="Billing & Refunds" title="Cancellation &" highlight="Refund Policy">
      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">1. Digital Credit Purchases</h2>
        <p>
          Workszy (operated by <strong>Abhishek Gour</strong>) sells prepaid digital access credits (in INR ₹) that are added instantly to your Workszy account credit balance upon successful payment verification via our payment gateway. Credits are for platform feature access only and cannot be withdrawn as cash.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">2. Cancellation Policy</h2>
        <p>
          Because prepaid access credits are digital service goods delivered immediately upon payment confirmation, orders cannot be cancelled once credits have been added to your account balance.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">3. Eligible Refund Cases</h2>
        <p>
          You are eligible for a 100% refund in the following scenarios:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Your bank/UPI account was debited, but credits were not added to your Workszy account balance due to a technical failure.</li>
          <li>Duplicate payment was charged for the same order ID.</li>
          <li>A freelance project unlocked by you contained demonstrably invalid/unreachable contact details verified by our support team within 48 hours.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">4. Refund Processing Timeline</h2>
        <p>
          Approved refunds are initiated within <strong>3–5 business days</strong> back to the original payment method (UPI, Card, or Bank Account) via Razorpay. To request a refund, contact <strong>workszy.official@gmail.com</strong> with your Razorpay Payment ID and registered email.
        </p>
      </section>
    </PolicyLayout>
  );
}
