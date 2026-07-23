import { Hero } from '@/components/Hero';
import { TrustStrip } from '@/components/TrustStrip';
import { FeatureGrid } from '@/components/FeatureGrid';
import { HowItWorks } from '@/components/HowItWorks';
import { AIDemo } from '@/components/AIDemo';
import { CommunitySection } from '@/components/CommunitySection';
import { Testimonials } from '@/components/Testimonials';
import { PricingSection } from '@/components/PricingSection';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeatureGrid />
      <HowItWorks />
      <AIDemo />
      <CommunitySection />
      <Testimonials />
      <PricingSection />
      <FAQ />
      <CTA />
    </>
  );
}
