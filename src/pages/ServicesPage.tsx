import React from 'react';
import { INNER_ROUTES } from '../data/routesData';
import { InnerPageLayout } from '../components/PageShell';
import { ServicesSection } from '../components/ServicesSection';

const PAGE_META = INNER_ROUTES.find((r) => r.path === '/services')!;

export default function ServicesPage() {
  return (
    <InnerPageLayout meta={PAGE_META}>
      <ServicesSection />
    </InnerPageLayout>
  );
}
