import React from 'react';
import { INNER_ROUTES } from '../data/routesData';
import { InnerPageLayout } from '../components/PageShell';
import { ProtectionSupportSection } from '../components/ProtectionSupportSection';

const PAGE_META = INNER_ROUTES.find((r) => r.path === '/protection-support')!;

export default function ProtectionSupportPage() {
  return (
    <InnerPageLayout meta={PAGE_META} maxWidthClass="max-w-[1200px]">
      <ProtectionSupportSection />
    </InnerPageLayout>
  );
}
