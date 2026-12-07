import React from 'react';
import { INNER_ROUTES } from '../data/routesData';
import { InnerPageLayout } from '../components/PageShell';
import { JoinCommunitySection } from '../components/JoinCommunitySection';

const PAGE_META = INNER_ROUTES.find((r) => r.path === '/join')!;

export default function JoinPage() {
  return (
    <InnerPageLayout meta={PAGE_META}>
      <JoinCommunitySection />
    </InnerPageLayout>
  );
}
