import { AppShell } from '@/components/AppShell';
import { Hero } from '@/components/Hero';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { APIMarketplace } from '@/components/APIMarketplace';
import { HowItWorks } from '@/components/HowItWorks';

export default function Home() {
  return (
    <AppShell>
      <Hero />
      <FeaturesGrid />
      <APIMarketplace />
      <HowItWorks />
    </AppShell>
  );
}
