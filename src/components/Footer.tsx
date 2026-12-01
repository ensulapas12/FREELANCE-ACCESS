import React, { useEffect, useState } from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PARTNER_AGENCIES, SITE_META } from '../data/programData';
import { NAV_ITEMS } from './Navbar';
import { WavyDivider } from './PosterPrimitives';

export const Footer: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <WavyDivider fill="#EAF4FC" />

      <footer className="relative overflow-hidden bg-gradient-to-br from-[#EAF4FC] via-[#FBE7A6]/65 to-[#E9F7EF] text-[#2F2F2F]">
        {/* Paper Grain Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 paper-grain-overlay"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Program Identity White Card */}
            <div className="md:col-span-5 min-w-0 rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white p-5 sm:p-6 shadow-[5px_5px_0_#2F2F2F] space-y-4">
              <div className="font-display text-2xl tracking-tight text-[#1F5FBF]">
                {SITE_META.brand}
              </div>
              <p className="text-sm font-bold leading-relaxed text-[#2F2F2F]/80">
                {SITE_META.tagline}
              </p>
              <span className="inline-block rounded-full border border-[#2F2F2F] bg-[#FBE7A6] px-3.5 py-1 text-xs font-black text-[#2F2F2F]">
                A proposed program of the {SITE_META.implementingPartner}
              </span>

              {/* Mini Partner Logos Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {PARTNER_AGENCIES.map((partner) => (
                  <div
                    key={partner.id}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2F2F2F]/25 bg-[#F6F5F1] p-1"
                    title={partner.shortName}
                  >
                    <img
                      src={partner.logoUrl}
                      alt={partner.logoAlt}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 min-w-0 space-y-3">
              <h3 className="font-display text-lg text-[#2F2F2F]">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {[...NAV_ITEMS, { id: 'join-community', label: 'Join Community', href: '#join-community' }].map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleQuickLink(e, item.id)}
                      className="inline-flex min-h-[36px] items-center text-sm font-extrabold text-[#2F2F2F]/80 hover:text-[#1F5FBF] hover:translate-x-0.5 transition-all"
                    >
                      → {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Placeholder */}
            <div className="md:col-span-4 min-w-0 space-y-3">
              <h3 className="font-display text-lg text-[#2F2F2F]">
                Contact Information
              </h3>
              <ul className="space-y-3 text-sm font-bold text-[#2F2F2F]">
                <li className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#8AD3F4]">
                    <Mail className="h-4 w-4 text-[#2F2F2F]" />
                  </span>
                  <span className="min-w-0 break-all sm:break-words">{SITE_META.email}</span>
                </li>
                <li className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C]">
                    <Phone className="h-4 w-4 text-[#2F2F2F]" />
                  </span>
                  <span className="min-w-0">{SITE_META.phone}</span>
                </li>
                <li className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#E8655A] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">{SITE_META.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-dashed border-[#2F2F2F]/20 pt-6 text-xs font-extrabold text-[#2F2F2F]/75 sm:flex-row">
            <p>© {SITE_META.copyrightYear} {SITE_META.brand}. All rights reserved.</p>
            <p>A proposed program for Freelancers in Naga City</p>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Pill Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] text-[#2F2F2F] shadow-[3px_3px_0_#2F2F2F] transition-transform hover:-translate-y-0.5 hover:bg-[#1E9E4A] hover:text-white active:scale-95"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
