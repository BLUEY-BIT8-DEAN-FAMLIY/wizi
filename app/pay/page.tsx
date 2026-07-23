import { Suspense } from 'react';
import type { Metadata } from 'next';
import { WiziPayCheckout } from '@/components/WiziPayCheckout';

export const metadata: Metadata = {
  title: 'WIZI PAY — Secure checkout',
  description: 'Complete your WIZI Pro subscription securely with WIZI PAY.',
};

export default function PayPage() {
  return (
    <section className="pt-24 min-h-screen">
      <Suspense fallback={<div className="py-24 text-center text-white/50">Loading checkout…</div>}>
        <WiziPayCheckout />
      </Suspense>
    </section>
  );
}
