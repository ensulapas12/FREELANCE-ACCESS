import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HUB_DETAILS,
  HUB_REGISTRATION_URL,
  PARTNER_AGENCIES,
  PartnerItem,
} from '../data/programData';
import { CutoutHeading, WavyDivider, useDesktopMotion } from './PosterPrimitives';
import { MobileCarouselDots, useSwipeCarousel } from './MobileCarouselDots';

export const PartnersSection: React.FC = () => {
  const desktopMotion = useDesktopMotion();
  const [selectedPartner, setSelectedPartner] = useState<PartnerItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const { scrollRef, activeIndex, handleScroll, scrollToIndex } = useSwipeCarousel(
    PARTNER_AGENCIES.length
  );

  const openPartnerModal = (
    partner: PartnerItem,
    el: HTMLButtonElement | null
  ) => {
    triggerRef.current = el;
    setSelectedPartner(partner);
  };

  const closePartnerModal = () => {
    setSelectedPartner(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  // Lock background scroll, manage focus trap & Escape key while modal is open
  useEffect(() => {
    if (!selectedPartner) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePartnerModal();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !modalRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedPartner]);

  return (
    <section
      id="partners"
      className="cv-section relative scroll-mt-24 bg-[#FFF6DC] pt-8 sm:pt-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-2">
          <CutoutHeading
            text="Stronger Partnerships, Better Opportunities"
            sizeClass="text-[clamp(1.6rem,6.2vw,2.75rem)]"
          />
          <p className="text-base font-semibold leading-relaxed text-[#2F2F2F]/80">
            Tap an agency to see its role in the program.
          </p>
        </div>

        {/* Mobile: horizontal swipe carousel (shorter vertical height, zero squeezed cards); Desktop: 4 + 3 badge-cards */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-5 sm:mt-7 -mx-4 px-4 pb-2 flex flex-nowrap items-stretch gap-3.5 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0 md:flex-wrap md:justify-center md:gap-4 md:overflow-visible md:pr-1 md:pb-1"
        >
          {PARTNER_AGENCIES.map((partner, idx) => (
            <motion.button
              key={partner.id}
              type="button"
              onClick={(e) => openPartnerModal(partner, e.currentTarget)}
              aria-haspopup="dialog"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.28,
                delay: desktopMotion ? idx * 0.05 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={desktopMotion ? { y: -5, scale: 1.02 } : undefined}
              className="group desktop-card-tilt flex w-[78vw] max-w-[300px] shrink-0 snap-center md:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] md:max-w-none min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border-[2.5px] border-[#2F2F2F] bg-white text-left shadow-[4px_4px_0_#2F2F2F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF]"
            >
              {/* Colored Top Bar */}
              <div
                className="h-2.5 w-full border-b-2 border-[#2F2F2F]"
                style={{ backgroundColor: partner.accentColor }}
              />

              <div className="flex flex-1 flex-col justify-between p-4 space-y-3 sm:space-y-4">
                <div className="min-w-0 space-y-2.5 sm:space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white p-1.5 shadow-[2px_2px_0_#2F2F2F]">
                      <img
                        src={partner.logoUrl}
                        alt={partner.logoAlt}
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#2F2F2F]/25 bg-[#F6F5F1] px-2.5 py-0.5 text-[13px] md:text-[11px] font-extrabold text-[#2F2F2F]/80 whitespace-nowrap">
                      {partner.category}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-1">
                    <h3 className="font-display text-lg text-[#2F2F2F] leading-snug break-words">
                      {partner.shortName}
                    </h3>
                    {partner.shortName !== partner.name && (
                      <p className="hidden md:block text-xs font-bold leading-snug text-[#2F2F2F]/60 break-words">
                        {partner.name}
                      </p>
                    )}
                    <p className="pt-0.5 sm:pt-1 text-sm font-bold leading-snug text-[#1F5FBF] line-clamp-2 md:line-clamp-none">
                      {partner.role}
                    </p>
                  </div>
                </div>

                {/* Small Yellow Arrow + VIEW DETAILS Footer */}
                <div className="flex items-center justify-between border-t border-[#2F2F2F]/15 pt-2.5">
                  <span className="text-[13px] md:text-xs font-black uppercase tracking-wider text-[#2F2F2F]">
                    VIEW DETAILS
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] transition-transform duration-150 md:group-hover:translate-x-0.5"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Mobile Carousel Dots */}
        <MobileCarouselDots
          total={PARTNER_AGENCIES.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          label="Partner agency slides"
        />
      </div>

      {/* Partner Next-Step Action Guide Modal (Bottom Sheet max 88vh on Mobile, Centered Pop-In Card on Desktop) */}
      <AnimatePresence>
        {selectedPartner && (
          <motion.div
            key="partner-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closePartnerModal}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2F2F2F]/70 p-0 sm:p-4"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="partner-modal-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 56, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 340, damping: 24 }}
              className="relative flex max-h-[88vh] sm:max-h-[90vh] w-full sm:max-w-2xl lg:max-w-3xl flex-col overflow-hidden rounded-t-[28px] rounded-b-none sm:rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white shadow-[0_-4px_24px_rgba(0,0,0,0.2)] sm:shadow-[8px_8px_0_#2F2F2F]"
            >
              {/* Colored Top Bar Matching Selected Card */}
              <div
                className="h-2.5 sm:h-3 w-full shrink-0 border-b-2 border-[#2F2F2F]"
                style={{ backgroundColor: selectedPartner.accentColor }}
              />

              {/* Mobile Drag Handle */}
              <div
                aria-hidden="true"
                className="sm:hidden mx-auto mt-2.5 mb-1 h-1.5 w-11 shrink-0 rounded-full bg-[#2F2F2F]/25"
              />

              {/* Scrollable Sheet Content */}
              <div className="flex-1 overflow-y-auto overscroll-contain">
                {/* Sticky Header on Mobile: Logo + Title + 44px Close X */}
                <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-2 border-[#2F2F2F]/12 bg-white px-4 py-3 sm:static sm:items-start sm:border-b-0 sm:px-6 sm:pt-6 sm:pb-0">
                  <div className="flex items-center sm:items-start gap-3 min-w-0 flex-1">
                    <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white p-1.5 shadow-[2px_2px_0_#2F2F2F]">
                      <img
                        src={selectedPartner.logoUrl}
                        alt={selectedPartner.logoAlt}
                        width={44}
                        height={44}
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="hidden sm:inline-flex items-center rounded-full border border-[#2F2F2F] bg-[#2F2F2F] px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
                        {selectedPartner.isHub
                          ? 'IMPLEMENTING PARTNER'
                          : 'NEXT-STEP ACTION GUIDE'}
                      </span>
                      <h3
                        id="partner-modal-title"
                        className="sm:mt-2 font-display text-lg sm:text-2xl text-[#2F2F2F] leading-tight break-words"
                      >
                        {selectedPartner.modalTitle}
                      </h3>
                      <p className="hidden sm:block mt-0.5 text-sm font-bold text-[#2F2F2F]/60 break-words">
                        {selectedPartner.name}
                      </p>
                    </div>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closePartnerModal}
                    aria-label="Close modal"
                    className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#F6F5F1] text-[#2F2F2F] transition-colors hover:bg-[#FFC93C] active:scale-[0.96]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-3 sm:pb-6 space-y-4 sm:space-y-5">
                  {/* Intro */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 sm:hidden">
                      <span className="inline-flex items-center rounded-full border border-[#2F2F2F] bg-[#2F2F2F] px-2.5 py-0.5 text-[13px] font-black uppercase tracking-wider text-white">
                        {selectedPartner.isHub
                          ? 'IMPLEMENTING PARTNER'
                          : 'NEXT-STEP ACTION GUIDE'}
                      </span>
                      <span className="text-[14px] font-bold text-[#2F2F2F]/70 break-words">
                        {selectedPartner.name}
                      </span>
                    </div>
                    <p className="text-base font-semibold leading-relaxed text-[#2F2F2F]/85">
                      {selectedPartner.modalIntro}
                    </p>
                  </div>

                  {/* Content Order: Recommended Next Steps (3 full-width cards), What to Prepare, Official Channel / Local Access & Desk */}
                  <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
                    {/* Recommended Next Steps */}
                    <div className="md:col-span-7 space-y-2.5 sm:space-y-3 min-w-0">
                      <h4 className="font-display text-lg text-[#2F2F2F]">
                        Recommended Next Steps
                      </h4>
                      <ol className="space-y-2.5">
                        {selectedPartner.steps.map((stepText, stepIdx) => (
                          <li
                            key={stepText}
                            className="flex w-full min-w-0 items-start gap-3 rounded-2xl border-2 border-[#2F2F2F] bg-[#F6F5F1] p-3.5"
                          >
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] font-display text-sm text-[#2F2F2F]">
                              {stepIdx + 1}
                            </span>
                            <span className="min-w-0 flex-1 text-[15px] sm:text-sm font-bold leading-snug text-[#2F2F2F]">
                              {stepText}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* What to Prepare + Official Channel / Local Access & Desk */}
                    <div className="md:col-span-5 space-y-3.5 min-w-0">
                      <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#FFF4CC] p-4 space-y-2.5">
                        <h4 className="font-display text-base text-[#2F2F2F]">
                          What to Prepare
                        </h4>
                        <ul className="space-y-2 text-[15px] sm:text-sm font-bold text-[#2F2F2F]">
                          <li className="flex items-start gap-2">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#2F2F2F] bg-[#1E9E4A] text-white">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="min-w-0 flex-1">
                              Your questions about {selectedPartner.prepareTopic}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#2F2F2F] bg-[#1E9E4A] text-white">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="min-w-0 flex-1">
                              A short description of your freelance work (optional)
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#2F2F2F] bg-[#1E9E4A] text-white">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="min-w-0 flex-1">
                              Confirm exact requirements on the agency&apos;s official website; each agency sets its own.
                            </span>
                          </li>
                        </ul>
                      </div>

                      {selectedPartner.isHub ? (
                        <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#EAF4FC] p-4 space-y-2.5">
                          <h4 className="font-display text-base text-[#2F2F2F]">
                            Local Access &amp; Desk
                          </h4>
                          <div className="flex items-start gap-2 text-[15px] sm:text-sm font-bold text-[#2F2F2F]">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E0583A]" />
                            <span className="min-w-0 flex-1">{HUB_DETAILS.address}</span>
                          </div>
                          <div className="flex items-start gap-2 text-[15px] sm:text-sm font-bold text-[#2F2F2F]">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1E9E4A]" />
                            <span className="min-w-0 flex-1">{HUB_DETAILS.hours}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#EAF4FC] p-4 space-y-2">
                          <h4 className="font-display text-base text-[#2F2F2F]">
                            Official Channel
                          </h4>
                          <div className="flex items-center gap-2 text-[15px] sm:text-sm font-bold text-[#1F5FBF] break-all">
                            <Globe className="h-4 w-4 shrink-0 text-[#1F5FBF]" />
                            <span>{selectedPartner.officialDomain}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Expected Outcome Yellow Note for SSS, PhilHealth, and Pag-IBIG Fund Only */}
                  {selectedPartner.hasBenefitOutcome && (
                    <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#FFF4CC] p-3.5 text-[15px] sm:text-sm font-bold leading-snug text-[#2F2F2F]">
                      Expected outcome: Better understanding of SSS, PhilHealth, and Pag-IBIG membership and benefits.
                    </div>
                  )}

                  {/* Footer Actions: Stacked Full Width on Mobile */}
                  <div className="flex flex-col md:flex-row flex-wrap items-stretch md:items-center justify-end gap-3 border-t-2 border-dashed border-[#2F2F2F]/15 pt-4">
                    <a
                      href={selectedPartner.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] md:min-h-[44px] w-full md:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#FFF4CC] px-4 md:px-5 py-2.5 text-[13px] md:text-xs font-black uppercase tracking-wide text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] transition-colors hover:bg-[#FFC93C] active:scale-[0.96] whitespace-nowrap"
                    >
                      <span>Visit official website</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>

                    <a
                      href={HUB_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] md:min-h-[44px] w-full md:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1E9E4A] px-4 md:px-5 py-2.5 text-[13px] md:text-xs font-black uppercase tracking-wide text-white shadow-[2px_2px_0_#2F2F2F] transition-colors hover:bg-[#17803b] active:scale-[0.96] whitespace-nowrap"
                    >
                      <span>Register at the Hub</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={closePartnerModal}
                      className="inline-flex min-h-[48px] md:min-h-[44px] w-full md:w-auto items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-4 md:px-5 py-2.5 text-[13px] md:text-xs font-black uppercase tracking-wide text-white shadow-[2px_2px_0_#FFC93C] transition-colors hover:bg-[#444444] active:scale-[0.96] whitespace-nowrap"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <WavyDivider fill="#F6F5F1" className="mt-8 sm:mt-12" />
    </section>
  );
};
