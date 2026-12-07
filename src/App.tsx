/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BrandedLoader } from './components/PageShell';

const HomePage = lazy(() => import('./pages/HomePage'));
const ProtectionSupportPage = lazy(() => import('./pages/ProtectionSupportPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const JoinPage = lazy(() => import('./pages/JoinPage'));
const VisitHubPage = lazy(() => import('./pages/VisitHubPage'));

export default function App() {
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => setTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const blobPauseClass = tabVisible ? '' : 'anim-paused';

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen w-full max-w-full flex flex-col bg-[#F6F5F1] text-[#2F2F2F] overflow-x-clip">
          {/* Global Static Tiled Paper Texture & Max 3 Desktop Radial-Gradient Blobs (Zero Blur Filters) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          >
            <div className="hidden md:block">
              <div
                className={`animate-pastel-a ${blobPauseClass} absolute -top-44 -left-36 h-[34rem] w-[34rem] rounded-full`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(232,101,90,0.18) 0%, rgba(232,101,90,0) 70%)',
                }}
              />
              <div
                className={`animate-pastel-b ${blobPauseClass} absolute -top-36 -right-32 h-[36rem] w-[36rem] rounded-full`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(138,211,244,0.28) 0%, rgba(138,211,244,0) 70%)',
                }}
              />
              <div
                className={`animate-pastel-a ${blobPauseClass} absolute -bottom-36 -right-28 h-[32rem] w-[32rem] rounded-full`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,201,60,0.20) 0%, rgba(255,201,60,0) 70%)',
                }}
              />
            </div>

            {/* Static Pre-Rendered 4KB Grain PNG */}
            <div className="absolute inset-0 paper-grain-overlay" />
          </div>

          <div className="relative z-10 flex min-h-screen w-full max-w-full flex-col">
            <Navbar />

            <main className="flex-1 flex flex-col w-full max-w-full overflow-x-clip">
              <Suspense fallback={<BrandedLoader />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/protection-support" element={<ProtectionSupportPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/partners" element={<PartnersPage />} />
                  <Route path="/how-it-works" element={<HowItWorksPage />} />
                  <Route path="/join" element={<JoinPage />} />
                  <Route path="/visit-the-hub" element={<VisitHubPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>

            <Footer />
          </div>
        </div>
      </MotionConfig>
    </BrowserRouter>
  );
}
