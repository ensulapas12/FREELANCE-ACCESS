/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndHubSection } from './components/AboutAndHubSection';
import { ServicesSection } from './components/ServicesSection';
import { PartnersSection } from './components/PartnersSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { OutcomesAndCommunitySection } from './components/OutcomesAndCommunitySection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedAgency, setPreselectedAgency] = useState<string>('');

  const handleRequestPartnerReferral = (agencyName: string) => {
    setPreselectedAgency(agencyName);
    const formEl = document.getElementById('community-signup-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full max-w-full flex flex-col bg-[#F6F5F1] text-[#2F2F2F] overflow-x-clip">
        {/* Global Paper Grain & Drifting Corner Pastel Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Top-Left Pink/Coral Airbrush Glow */}
          <div className="animate-pastel-a absolute -top-32 -left-28 h-[28rem] w-[28rem] rounded-full bg-[#E8655A]/22 blur-[110px]" />
          {/* Top-Right Sky Blue & Purple Tint Glow */}
          <div className="animate-pastel-b absolute -top-24 -right-24 h-[30rem] w-[30rem] rounded-full bg-[#8AD3F4]/35 blur-[120px]" />
          <div className="animate-pastel-a absolute top-40 right-16 h-72 w-72 rounded-full bg-[#C4B5FD]/25 blur-[110px]" />
          {/* Mid-Page Sunny Yellow Glow */}
          <div className="animate-pastel-b absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-[#FFC93C]/22 blur-[120px]" />
          {/* Bottom-Right Vibrant Mint/Green Glow */}
          <div className="animate-pastel-a absolute -bottom-24 -right-20 h-96 w-96 rounded-full bg-[#1E9E4A]/18 blur-[120px]" />
          {/* Subtle Paper Speckle Texture */}
          <div className="absolute inset-0 paper-grain-overlay" />
        </div>

        <div className="relative z-10 flex min-h-screen w-full max-w-full flex-col">
          <Navbar />

          <main className="flex-1 w-full max-w-full overflow-x-clip">
            <HeroSection />
            <AboutAndHubSection />
            <ServicesSection />
            <PartnersSection onRequestPartnerReferral={handleRequestPartnerReferral} />
            <HowItWorksSection />
            <OutcomesAndCommunitySection preselectedAgency={preselectedAgency} />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
