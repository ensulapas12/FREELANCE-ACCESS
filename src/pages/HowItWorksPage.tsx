import React from 'react';
import { INNER_ROUTES } from '../data/routesData';
import { InnerPageLayout } from '../components/PageShell';
import { HowItWorksSection } from '../components/HowItWorksSection';

const PAGE_META = INNER_ROUTES.find((r) => r.path === '/how-it-works')!;

export default function HowItWorksPage() {
  return (
    <InnerPageLayout meta={PAGE_META}>
      <HowItWorksSection />
    </InnerPageLayout>
  );
}
