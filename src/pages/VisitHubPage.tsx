import React from 'react';
import { INNER_ROUTES } from '../data/routesData';
import { InnerPageLayout } from '../components/PageShell';
import { VisitHubSection } from '../components/VisitHubSection';

const PAGE_META = INNER_ROUTES.find((r) => r.path === '/visit-the-hub')!;

export default function VisitHubPage() {
  return (
    <InnerPageLayout meta={PAGE_META}>
      <VisitHubSection />
    </InnerPageLayout>
  );
}
