import React from 'react';
import { INNER_ROUTES } from '../data/routesData';
import { InnerPageLayout } from '../components/PageShell';
import { PartnersSection } from '../components/PartnersSection';

const PAGE_META = INNER_ROUTES.find((r) => r.path === '/partners')!;

export default function PartnersPage() {
  return (
    <InnerPageLayout meta={PAGE_META}>
      <PartnersSection />
    </InnerPageLayout>
  );
}
