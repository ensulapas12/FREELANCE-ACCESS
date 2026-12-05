import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT, PARTNER_AGENCIES, SITE_META } from '../data/programData';

export const Footer: React.FC = () => {
  const phoneHref = `tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-[#FFF6DC] via-[#F6F5F1] to-[#E6F6EC] text-[#2F2F2F] pb-safe-footer md:pb-8">
      {/* Subtle Paper Grain Speckle Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain-overlay"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-2 sm:px-6 md:pt-8 md:pb-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          {/* Left: White Rounded Sticker Card (full width on mobile, sized to content on desktop) */}
          <div className="w-full lg:w-fit lg:max-w-lg rounded-[24px] sm:rounded-[32px] border-[2.5px] border-[#2F2F2F] bg-white p-4 sm:p-6 shadow-[4px_4px_0_#2F2F2F] md:shadow-[6px_6px_0_#2F2F2F] space-y-3 sm:space-y-3.5">
            <div className="font-display text-2xl sm:text-[1.75rem] leading-none tracking-tight text-[#1F5FBF]">
              {SITE_META.brand}
            </div>

            <p className="text-[15px] sm:text-base font-semibold leading-snug text-[#2F2F2F]/75">
              {SITE_META.tagline}
            </p>

            <div>
              <span className="inline-flex items-center rounded-full border border-[#2F2F2F] bg-[#FFF4CC] px-3.5 py-1 text-[13px] md:text-xs font-extrabold text-[#2F2F2F]">
                {SITE_META.footerLabel}
              </span>
            </div>

            <div
              aria-label="Coordinating partner agencies"
              className="flex flex-wrap items-center gap-2 pt-0.5"
            >
              {PARTNER_AGENCIES.map((partner) => (
                <div
                  key={partner.id}
                  title={partner.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2F2F2F]/20 bg-white p-1"
                >
                  <img
                    src={partner.logoUrl}
                    alt={partner.logoAlt}
                    width={24}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact Information */}
          <div className="min-w-0 lg:pt-2 lg:pr-8 space-y-2.5 sm:space-y-3.5">
            <h3 className="font-display text-xl text-[#2F2F2F]">
              Contact Information
            </h3>

            <ul className="space-y-2 sm:space-y-2.5">
              <li className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#8AD3F4] text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F]">
                  <Mail className="h-5 w-5" />
                </span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-[44px] items-center text-base font-bold text-[#2F2F2F] hover:text-[#1F5FBF] hover:underline break-all"
                >
                  {CONTACT.email}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F]">
                  <Phone className="h-5 w-5" />
                </span>
                <a
                  href={phoneHref}
                  className="inline-flex min-h-[44px] items-center text-base font-bold text-[#2F2F2F] hover:text-[#1F5FBF] hover:underline whitespace-nowrap"
                >
                  {CONTACT.phone}
                </a>
              </li>

              <li className="flex items-center gap-3 text-base font-bold text-[#2F2F2F]">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#E8655A] text-white shadow-[2px_2px_0_#2F2F2F]">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="inline-flex min-h-[44px] items-center">
                  {CONTACT.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Program Label Bar */}
        <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 border-t-2 border-dashed border-[#2F2F2F]/20 pt-4 text-sm font-bold text-[#2F2F2F]/80 text-center sm:text-left">
          <span>&copy; 2026 FREELANCE ACCESS. All rights reserved.</span>
          <span>{SITE_META.footerLabel}</span>
        </div>
      </div>
    </footer>
  );
};
