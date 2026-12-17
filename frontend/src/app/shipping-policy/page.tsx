import type { Metadata } from 'next';
import PolicyLayout from '@/components/PolicyLayout';

export const metadata: Metadata = {
  title: 'Shipping & Digital Delivery Policy',
  description: 'Workszy is a 100% digital marketplace. Learn how credits and opportunity unlocks are delivered instantly.',
  alternates: { canonical: '/shipping-policy' },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout badge="Digital Fulfillment" title="Shipping &amp; Digital" highlight="Delivery Policy">
      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">1. Nature of Services</h2>
        <p>
          Workszy (operated by <strong>Abhishek Gour</strong>) is a 100% digital career and freelance marketplace platform. No physical goods or courier shipments are sold or dispatched.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">2. Instant Digital Delivery</h2>
        <p>
          Upon successful payment confirmation through Instamojo, purchased Workszy Access Credits are delivered <strong>instantly (within seconds)</strong> to your authenticated Workszy account balance, along with a downloadable payment receipt in your dashboard.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold text-[#14132F]">3. Delayed Credit Delivery</h2>
        <p>
          In rare cases of bank/UPI network delays, Instamojo webhook confirmation automatically updates your credit balance as soon as the payment is captured (typically within 5–15 minutes). If credits still do not appear, please contact <strong>workszy.official@gmail.com</strong> with your Order ID.
        </p>
      </section>
    </PolicyLayout>
  );
}
