import React from 'react';
import { HOME_ROUTE_META } from '../data/routesData';
import { usePageMetadata } from '../components/PageShell';
import { HeroSection } from '../components/HeroSection';
import { ExploreProgramSection } from '../components/ExploreProgramSection';

export default function HomePage() {
  usePageMetadata(HOME_ROUTE_META.documentTitle, HOME_ROUTE_META.description);

  return (
    <div className="page-transition-enter">
      <HeroSection />
      <ExploreProgramSection />
    </div>
  );
}
