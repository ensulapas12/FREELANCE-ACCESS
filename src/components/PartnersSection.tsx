import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PARTNER_AGENCIES, PartnerAgency } from '../data/programData';
import { CutoutHeading, WavyDivider } from './PosterPrimitives';

type PartnerFilter = 'all' | 'civic' | 'social' | 'skills';

const FILTER_OPTIONS: { id: PartnerFilter; label: string }[] = [
  { id: 'all', label: 'All Partners (7)' },
  { id: 'civic', label: 'City & Labor' },
  { id: 'social', label: 'Social Protection' },
  { id: 'skills', label: 'Digital & Skills' },
];

const CATEGORY_LABELS: Record<PartnerAgency['category'], string> = {
  civic: 'City & Labor',
  social: 'Social Protection',
  skills: 'Digital & Skills',
};

const PartnerLogo: React.FC<{
  logoUrl: string;
  logoAlt: string;
  shortName: string;
  sizeClass?: string;
}> = ({ logoUrl, logoAlt, shortName, sizeClass = 'h-14 w-14' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#2F2F2F] bg-white p-1.5 shadow-[2px_2px_0_#2F2F2F] transition-transform duration-150 group-hover:scale-105`}
    >
      {!failed ? (
        <img
          src={logoUrl}
          alt={logoAlt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="font-display text-xs text-[#2F2F2F]">
          {shortName.slice(0, 4).toUpperCase()}
        </span>
      )}
    </div>
  );
};

interface PartnersSectionProps {
  onRequestPartnerReferral: (agencyName: string) => void;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({
  onRequestPartnerReferral,
}) => {
  const [filter, setFilter] = useState<PartnerFilter>('all');
  const [selectedPartnerId, setSelectedPartnerId] = useState<string | null>(null);

  const visiblePartners =
    filter === 'all'
      ? PARTNER_AGENCIES
      : PARTNER_AGENCIES.filter((p) => p.category === filter);

  const selectedPartner = selectedPartnerId
    ? PARTNER_AGENCIES.find((p) => p.id === selectedPartnerId) || null
    : null;

  useEffect(() => {
    if (!selectedPartner) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPartnerId(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedPartner]);

  const handleSelectPartner = (partner: PartnerAgency) => {
    setSelectedPartnerId(partner.id);
  };

  const marqueeNames = [...PARTNER_AGENCIES, ...PARTNER_AGENCIES];

  return (
    <section id="partners" className="relative overflow-hidden bg-[#FFF6DC] pt-10 pb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between min-w-0">
          <div className="max-w-2xl min-w-0 space-y-3">
            <span className="inline-block rounded-full bg-[#1F5FBF] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white border-2 border-[#2F2F2F]">
              Government &amp; Institutional Partnerships
            </span>
            <CutoutHeading
              text="Stronger Partnerships, Better Opportunities"
              sizeClass="text-[clamp(1.75rem,7vw,2.75rem)]"
            />
            <p className="text-base font-semibold leading-relaxed text-[#2F2F2F]/80">
              Click any partner badge below to view the exact next steps, requirements, and inquiry channels to avail their services.
            </p>
          </div>

          {/* Interactive Segmented Filter Control (scrolls horizontally on narrow screens) */}
          <div className="w-full lg:w-auto min-w-0 max-w-full pb-1 pr-1">
            <div
              role="tablist"
              aria-label="Filter partner agencies by focus"
              className="flex w-full lg:w-auto max-w-full items-center gap-1.5 overflow-x-auto snap-x snap-mandatory rounded-full border-2 border-[#2F2F2F] bg-white p-1.5 shadow-[3px_3px_0_#2F2F2F] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {FILTER_OPTIONS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[44px] snap-start rounded-full px-4 py-2 text-xs font-black whitespace-nowrap shrink-0 transition-all duration-150 ${
                      isActive
                        ? 'bg-[#2F2F2F] text-white'
                        : 'text-[#2F2F2F]/75 hover:bg-[#FBE7A6]/60 hover:text-[#2F2F2F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clickable Partner Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 pb-2 pr-1">
          {visiblePartners.map((partner, idx) => {
            const isSelected = selectedPartner?.id === partner.id;
            return (
              <motion.button
                key={partner.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: idx * 0.05 }}
                whileHover={{ y: -5, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectPartner(partner)}
                aria-pressed={isSelected}
                className={`group relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-[26px] border-[2.5px] border-[#2F2F2F] text-left transition-all duration-150 ${
                  isSelected
                    ? 'bg-[#FBE7A6] shadow-[6px_6px_0_#2F2F2F]'
                    : 'bg-white shadow-[4px_4px_0_#2F2F2F] hover:shadow-[6px_6px_0_#2F2F2F]'
                }`}
              >
                <div
                  className="h-2.5 w-full border-b-2 border-[#2F2F2F]"
                  style={{ backgroundColor: partner.accentColor }}
                />

                <div className="flex flex-1 w-full min-w-0 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <PartnerLogo
                        logoUrl={partner.logoUrl}
                        logoAlt={partner.logoAlt}
                        shortName={partner.shortName}
                      />
                      <span className="rounded-full border border-[#2F2F2F]/25 bg-[#F6F5F1] px-2.5 py-0.5 text-[11px] font-extrabold text-[#2F2F2F]">
                        {CATEGORY_LABELS[partner.category]}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg text-[#2F2F2F] leading-snug">
                      {partner.shortName}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold text-[#2F2F2F]/65">
                      {partner.name}
                    </p>
                    <p className="mt-2.5 text-sm font-bold text-[#1F5FBF]">
                      {partner.role}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t-2 border-dashed border-[#2F2F2F]/15 flex items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-[#2F2F2F]">
                      {isSelected ? 'Viewing Next Steps' : 'How to Inquire / Avail'}
                    </span>
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#2F2F2F] transition-colors ${
                        isSelected
                          ? 'bg-[#2F2F2F] text-white'
                          : 'bg-[#FFC93C] text-[#2F2F2F] group-hover:bg-[#2F2F2F] group-hover:text-white'
                      }`}
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

      </div>

      {/* Pop-up Next-Step Partnership Inquiry & Availment Guide Modal */}
      <AnimatePresence>
        {selectedPartner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedPartnerId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F2F2F]/55 p-3 sm:p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-modal-title"
          >
            <motion.div
              key={selectedPartner.id}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] sm:rounded-[32px] border-[3px] border-[#2F2F2F] bg-white shadow-[8px_8px_0_#2F2F2F]"
            >
              <div
                className="h-3 w-full border-b-2 border-[#2F2F2F]"
                style={{ backgroundColor: selectedPartner.accentColor }}
              />

              <div className="space-y-6 p-4 sm:p-8 min-w-0">
                {/* Top Guide Banner */}
                <div className="flex items-start justify-between gap-3 border-b-2 border-dashed border-[#2F2F2F]/15 pb-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 min-w-0">
                    <PartnerLogo
                      logoUrl={selectedPartner.logoUrl}
                      logoAlt={selectedPartner.logoAlt}
                      shortName={selectedPartner.shortName}
                      sizeClass="h-14 w-14 sm:h-16 sm:w-16"
                    />
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#2F2F2F] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#FFC93C]">
                        Next-Step Action Guide
                      </span>
                      <h3
                        id="partner-modal-title"
                        className="mt-1 font-display text-xl sm:text-3xl text-[#2F2F2F] leading-tight break-words"
                      >
                        How to Avail {selectedPartner.shortName} Support
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-[#2F2F2F]/70">
                        {selectedPartner.name}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPartnerId(null)}
                    aria-label="Close partner guide"
                    className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#F6F5F1] text-[#2F2F2F] hover:bg-[#FFC93C] transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="text-sm sm:text-base font-bold leading-relaxed text-[#2F2F2F]">
                  {selectedPartner.nextSteps.summary}
                </p>

                {/* Step-by-Step + Checklist Split */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-3 min-w-0">
                    <h4 className="font-display text-lg text-[#1F5FBF]">
                      Recommended Next Steps
                    </h4>
                    <ol className="space-y-3">
                      {selectedPartner.nextSteps.steps.map((stepText, sIdx) => (
                        <li
                          key={stepText}
                          className="flex items-start gap-3.5 rounded-2xl border-2 border-[#2F2F2F] bg-[#F6F5F1] p-4"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] font-display text-sm text-[#2F2F2F] tabular-nums">
                            {sIdx + 1}
                          </span>
                          <span className="text-sm font-bold leading-relaxed text-[#2F2F2F]">
                            {stepText}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
                    <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#FBE7A6]/75 p-5">
                      <div className="flex items-center gap-2 font-display text-base text-[#2F2F2F]">
                        <FileText className="h-4 w-4 text-[#E0583A]" />
                        <span>What to Prepare</span>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {selectedPartner.nextSteps.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2 text-sm font-bold text-[#2F2F2F]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E9E4A]" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#EAF4FC] p-5">
                      <div className="flex items-center gap-2 font-display text-base text-[#2F2F2F]">
                        <MapPin className="h-4 w-4 text-[#1F5FBF]" />
                        <span>Local Access &amp; Desk</span>
                      </div>
                      <p className="mt-2 text-sm font-bold leading-relaxed text-[#2F2F2F]">
                        {selectedPartner.nextSteps.deskInfo}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Modal Action Buttons */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 border-t-2 border-dashed border-[#2F2F2F]/15 pt-5">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={selectedPartner.nextSteps.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#FBE7A6] px-5 py-2.5 text-xs font-black uppercase tracking-wide text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] transition-transform hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
                    >
                      <span>{selectedPartner.nextSteps.officialLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        const agencyName = selectedPartner.shortName;
                        setSelectedPartnerId(null);
                        onRequestPartnerReferral(agencyName);
                      }}
                      className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1E9E4A] px-5 py-2.5 text-xs font-black uppercase tracking-wide text-white shadow-[2px_2px_0_#2F2F2F] transition-transform hover:-translate-y-0.5 hover:bg-[#1F5FBF] active:scale-95 whitespace-nowrap"
                    >
                      <span>Inquire via Hub Form</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPartnerId(null)}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-6 py-2.5 text-xs font-black uppercase tracking-wide text-white hover:bg-[#1F5FBF] active:scale-95 transition-all whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Infinite Horizontal Marquee of Real Partner Logos on White Rounded Badges */}
      <div className="mt-12 w-full max-w-full overflow-hidden border-y-2 border-[#2F2F2F] bg-white py-5">
        <div className="w-full max-w-full overflow-hidden" aria-label="Partner institutions ticker">
          <div className="animate-marquee flex items-center gap-8 px-4">
            {marqueeNames.map((partner, index) => (
              <button
                key={`${partner.id}-${index}`}
                type="button"
                onClick={() => handleSelectPartner(partner)}
                className="flex min-h-[44px] items-center gap-3 rounded-full border-2 border-[#2F2F2F]/15 bg-[#F6F5F1] px-4 py-1.5 whitespace-nowrap shrink-0 transition-colors hover:border-[#2F2F2F] hover:bg-[#FBE7A6]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-1 border border-[#2F2F2F]/20">
                  <img
                    src={partner.logoUrl}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="font-display text-sm text-[#2F2F2F]">
                  {partner.shortName}
                </span>
                <span className="text-xs font-bold text-[#2F2F2F]/65">
                  · {partner.role}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <WavyDivider fill="#F6F5F1" className="mt-6" />
    </section>
  );
};
