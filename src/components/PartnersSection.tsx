import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  X,
} from 'lucide-react';
import {
  HUB_DETAILS,
  HUB_REGISTRATION_URL,
  PARTNER_AGENCIES,
  PartnerItem,
} from '../data/programData';
import { MobileCarouselDots, useSwipeCarousel } from './MobileCarouselDots';

const renderPartnerStep = (stepText: string): React.ReactNode => {
  const target = HUB_DETAILS.registerDisplayUrl;
  const index = stepText.indexOf(target);
  if (index === -1) return stepText;

  const before = stepText.slice(0, index);
  const after = stepText.slice(index + target.length);

  return (
    <>
      {before}
      <a
        href={HUB_REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="rounded-sm text-[#1F5FBF] underline decoration-2 underline-offset-2 transition-colors hover:text-[#1E9E4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5FBF]"
      >
        {target}
      </a>
      {after}
    </>
  );
};

export const PartnersSection: React.FC = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const partnerIdParam = new URLSearchParams(search).get('partner');
  const selectedPartner =
    PARTNER_AGENCIES.find((p) => p.id === partnerIdParam) ?? null;

  const [sheetDragY, setSheetDragY] = useState(0);
  const [showScrollFade, setShowScrollFade] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const didTouchSwipeRef = useRef(false);
  const scrollIdleTimerRef = useRef<number | null>(null);
  const sheetDragStartYRef = useRef<number | null>(null);
  const pushedModalEntryRef = useRef(false);
  const wasOpenRef = useRef(false);

  const updateScrollFade = useCallback(() => {
    const el = scrollBodyRef.current;
    if (!el) {
      setShowScrollFade(false);
      return;
    }
    setShowScrollFade(el.scrollHeight - el.scrollTop - el.clientHeight > 6);
  }, []);

  const { scrollRef, activeIndex, handleScroll, scrollToIndex } = useSwipeCarousel(
    PARTNER_AGENCIES.length
  );

  const openPartnerModal = (
    partner: PartnerItem,
    el: HTMLButtonElement | null
  ) => {
    triggerRef.current = el;
    setSheetDragY(0);
    pushedModalEntryRef.current = true;
    navigate(`/partners?partner=${encodeURIComponent(partner.id)}`);
  };

  const closePartnerModal = useCallback(() => {
    setSheetDragY(0);
    sheetDragStartYRef.current = null;
    if (pushedModalEntryRef.current) {
      pushedModalEntryRef.current = false;
      navigate(-1);
    } else {
      navigate('/partners', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    return () => {
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
    };
  }, []);

  // Restore focus cleanly when modal closes (including via Browser Back)
  useEffect(() => {
    if (wasOpenRef.current && !selectedPartner) {
      pushedModalEntryRef.current = false;
      setSheetDragY(0);
      sheetDragStartYRef.current = null;
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
    wasOpenRef.current = Boolean(selectedPartner);
  }, [selectedPartner]);

  // iOS-Safari-safe fixed scroll lock, focus trap, and Esc close
  useEffect(() => {
    if (!selectedPartner) return;

    const scrollY = window.scrollY;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyWidth = document.body.style.width;
    const prevBodyOverflow = document.body.style.overflow;

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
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

      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.width = prevBodyWidth;
      document.body.style.overflow = prevBodyOverflow;

      const prevScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };
  }, [selectedPartner, closePartnerModal]);

  // Show bottom scroll fade only when scrollable body content remains below
  useEffect(() => {
    if (!selectedPartner) {
      setShowScrollFade(false);
      return;
    }

    const el = scrollBodyRef.current;
    if (!el) return;
    el.scrollTop = 0;

    const rafId = window.requestAnimationFrame(updateScrollFade);
    const settleTimer = window.setTimeout(updateScrollFade, 60);
    window.addEventListener('resize', updateScrollFade);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScrollFade);
      observer.observe(el);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('resize', updateScrollFade);
      observer?.disconnect();
    };
  }, [selectedPartner, updateScrollFade]);

  // Tablet-sheet (640-767px) swipe-down on drag handle; disabled on mobile full-screen (<640px) and desktop (>=768px)
  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType === 'mouse' ||
      window.innerWidth < 640 ||
      window.innerWidth >= 768
    ) {
      return;
    }
    if ((e.target as HTMLElement).closest('button, a')) return;
    sheetDragStartYRef.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (sheetDragStartYRef.current === null || e.pointerType === 'mouse') return;
    const delta = e.clientY - sheetDragStartYRef.current;
    setSheetDragY(delta > 0 ? delta : 0);
  };

  const handleHeaderPointerUp = () => {
    if (sheetDragStartYRef.current === null) return;
    if (sheetDragY >= 56) {
      closePartnerModal();
    } else {
      setSheetDragY(0);
    }
    sheetDragStartYRef.current = null;
  };

  const modalPortal =
    typeof document !== 'undefined' && selectedPartner
      ? createPortal(
          <div
            onClick={closePartnerModal}
            className="partner-modal-backdrop"
          >
            <div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="partner-modal-title"
              onClick={(e) => e.stopPropagation()}
              style={
                sheetDragY > 0
                  ? { transform: `translate3d(0, ${sheetDragY}px, 0)` }
                  : undefined
              }
              className="partner-modal-dialog"
            >
              {/* Pinned Compact Header */}
              <div
                onPointerDown={handleHeaderPointerDown}
                onPointerMove={handleHeaderPointerMove}
                onPointerUp={handleHeaderPointerUp}
                onPointerCancel={handleHeaderPointerUp}
                className="partner-modal-header relative z-10 shrink-0 bg-white sm:touch-none md:touch-auto"
              >
                <div
                  className="h-2 md:h-2.5 w-full border-b-2 border-[#2F2F2F]"
                  style={{ backgroundColor: selectedPartner.accentColor }}
                />

                <div
                  aria-hidden="true"
                  className="hidden sm:block md:hidden mx-auto mt-2 mb-0.5 h-1 w-9 rounded-full bg-[#2F2F2F]/30"
                />

                <div className="flex items-start justify-between gap-2.5 md:gap-3 border-b-2 border-[#2F2F2F]/12 px-4 py-2 sm:py-2.5 md:px-6 md:pt-3.5 md:pb-3">
                  <div className="flex items-start gap-2.5 md:gap-3.5 min-w-0 flex-1">
                    <div className="flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white p-1 md:p-1.5 shadow-[2px_2px_0_#2F2F2F]">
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
                      <span className="inline-flex items-center rounded-full border border-[#2F2F2F] bg-[#2F2F2F] px-2 md:px-3 py-0.5 text-[11px] leading-none font-black uppercase tracking-wider text-white">
                        {selectedPartner.isHub
                          ? 'IMPLEMENTING PARTNER'
                          : 'NEXT-STEP ACTION GUIDE'}
                      </span>
                      <h2
                        id="partner-modal-title"
                        className="mt-1 md:mt-1.5 font-display text-[17px] leading-[1.25] line-clamp-2 md:line-clamp-none md:text-2xl md:leading-tight text-[#2F2F2F] break-words"
                      >
                        {selectedPartner.modalTitle}
                      </h2>
                      <p className="hidden md:block mt-0.5 text-sm font-bold text-[#2F2F2F]/65 break-words">
                        {selectedPartner.name}
                      </p>
                    </div>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closePartnerModal}
                    aria-label="Close modal"
                    className="-mr-1 -mt-0.5 md:mr-0 md:mt-0 inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#1F5FBF]"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#F6F5F1] text-[#2F2F2F] transition-colors hover:bg-[#FFC93C] active:scale-[0.96]">
                      <X className="h-[18px] w-[18px] md:h-5 md:w-5" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Strictly Clipped Scrollable Body Wrapper with Dynamic Bottom Scroll Cue Fade */}
              <div className="relative flex flex-1 min-h-0 flex-col overflow-hidden bg-white">
                <div
                  ref={scrollBodyRef}
                  onScroll={updateScrollFade}
                  className="partner-scroll-area flex-1 min-h-0 overflow-y-auto overscroll-contain bg-white p-4 pb-7 md:px-6 md:py-3.5 space-y-3 md:space-y-3.5"
                >
                  {/* Intro Line */}
                  <p className="text-[15px] leading-[1.45] md:text-base md:leading-snug font-semibold text-[#2F2F2F]/85">
                    {selectedPartner.modalIntro}
                  </p>

                  {/* Body Order: Recommended Next Steps, What to Prepare, Official Channel / Local Access & Desk */}
                  <div className="grid grid-cols-1 gap-3 md:gap-4 md:grid-cols-12">
                    {/* Recommended Next Steps */}
                    <div className="md:col-span-7 space-y-2 min-w-0">
                      <h3 className="font-display text-base md:text-lg text-[#2F2F2F]">
                        Recommended Next Steps
                      </h3>
                      <ol className="space-y-2">
                        {selectedPartner.steps.map((stepText, stepIdx) => (
                          <li
                            key={stepText}
                            className="flex w-full min-w-0 items-start gap-[10px] md:gap-3 rounded-xl md:rounded-2xl border-2 border-[#2F2F2F] bg-[#F6F5F1] px-3 py-[10px] md:px-3.5 md:py-2.5"
                          >
                            <span className="inline-flex h-6 w-6 md:h-7 md:w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] font-display text-xs md:text-sm text-[#2F2F2F]">
                              {stepIdx + 1}
                            </span>
                            <span className="min-w-0 flex-1 text-[14.5px] md:text-sm font-bold leading-snug text-[#2F2F2F]">
                              {renderPartnerStep(stepText)}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* What to Prepare + Official Channel / Local Access & Desk */}
                    <div className="md:col-span-5 space-y-2.5 min-w-0">
                      <div className="rounded-xl md:rounded-2xl border-2 border-[#2F2F2F] bg-[#FFF4CC] p-3 md:p-3.5 space-y-1.5 md:space-y-2">
                        <h3 className="font-display text-sm md:text-base text-[#2F2F2F]">
                          What to Prepare
                        </h3>
                        <ul className="space-y-1.5 text-[14px] md:text-[13.5px] font-bold leading-snug text-[#2F2F2F]">
                          <li className="flex items-start gap-2">
                            <span className="mt-0.5 inline-flex h-4 w-4 md:h-5 md:w-5 shrink-0 items-center justify-center rounded-full border border-[#2F2F2F] bg-[#1E9E4A] text-white">
                              <Check className="h-2.5 w-2.5 md:h-3 md:w-3" />
                            </span>
                            <span className="min-w-0 flex-1">
                              Your questions about {selectedPartner.prepareTopic}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-0.5 inline-flex h-4 w-4 md:h-5 md:w-5 shrink-0 items-center justify-center rounded-full border border-[#2F2F2F] bg-[#1E9E4A] text-white">
                              <Check className="h-2.5 w-2.5 md:h-3 md:w-3" />
                            </span>
                            <span className="min-w-0 flex-1">
                              A short description of your freelance work (optional)
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-0.5 inline-flex h-4 w-4 md:h-5 md:w-5 shrink-0 items-center justify-center rounded-full border border-[#2F2F2F] bg-[#1E9E4A] text-white">
                              <Check className="h-2.5 w-2.5 md:h-3 md:w-3" />
                            </span>
                            <span className="min-w-0 flex-1">
                              Confirm exact requirements on the agency&apos;s official website; each agency sets its own.
                            </span>
                          </li>
                        </ul>
                      </div>

                      {selectedPartner.isHub ? (
                        <div className="rounded-xl md:rounded-2xl border-2 border-[#2F2F2F] bg-[#EAF4FC] p-3 md:p-3.5 space-y-1.5 md:space-y-2">
                          <h3 className="font-display text-sm md:text-base text-[#2F2F2F]">
                            Local Access &amp; Desk
                          </h3>
                          <div className="flex items-start gap-2 text-[14px] md:text-[13.5px] font-bold leading-snug text-[#2F2F2F]">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E0583A]" />
                            <span className="min-w-0 flex-1">{HUB_DETAILS.address}</span>
                          </div>
                          <div className="flex items-start gap-2 text-[14px] md:text-[13.5px] font-bold leading-snug text-[#2F2F2F]">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1E9E4A]" />
                            <span className="min-w-0 flex-1">{HUB_DETAILS.hours}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-xl md:rounded-2xl border-2 border-[#2F2F2F] bg-[#EAF4FC] p-3 md:p-3.5 space-y-1.5 md:space-y-2">
                          <h3 className="font-display text-sm md:text-base text-[#2F2F2F]">
                            Official Channel
                          </h3>
                          <div className="flex items-center gap-2 text-[14px] md:text-[13.5px] font-bold text-[#1F5FBF] break-all">
                            <Globe className="h-4 w-4 shrink-0 text-[#1F5FBF]" />
                            <span>{selectedPartner.officialDomain}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Expected Outcome Yellow Note for SSS, PhilHealth, and Pag-IBIG Fund Only */}
                  {selectedPartner.hasBenefitOutcome && (
                    <div className="rounded-xl md:rounded-2xl border-2 border-[#2F2F2F] bg-[#FFF4CC] p-3 md:p-3 text-[14px] md:text-[13.5px] font-bold leading-snug text-[#2F2F2F]">
                      Expected outcome: Better understanding of SSS, PhilHealth, and Pag-IBIG membership and benefits.
                    </div>
                  )}
                </div>

                {/* Soft Bottom Scroll Fade Cue (visible only while more content remains below) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/90 to-transparent transition-opacity duration-150 ${
                    showScrollFade ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>

              {/* Pinned Footer: compact mobile buttons (40px, 6px gaps, 8px sides, 10px+safe-area bottom); unchanged on desktop */}
              <div className="partner-modal-footer relative z-10 shrink-0 border-t-2 border-dashed border-[#2F2F2F]/15 bg-white px-2 pt-2 pb-[calc(10px+env(safe-area-inset-bottom))] sm:px-4 sm:pt-2.5 sm:pb-[max(0.5rem,env(safe-area-inset-bottom))] md:px-6 md:py-3">
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2 md:flex md:flex-row md:flex-wrap items-stretch md:items-center md:justify-end md:gap-3">
                  <a
                    href={selectedPartner.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="order-2 col-span-1 sm:order-1 md:w-auto inline-flex min-h-[40px] sm:min-h-[44px] min-w-0 w-full items-center justify-center gap-1.5 md:gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#FFF4CC] px-2 sm:px-2.5 md:px-5 py-1.5 md:py-2.5 text-center text-[13px] md:text-xs font-bold md:font-black normal-case md:uppercase md:tracking-wide text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] transition-colors hover:bg-[#FFC93C] active:scale-[0.96] whitespace-nowrap"
                  >
                    <span className="md:hidden">Official website</span>
                    <span className="hidden md:inline">Visit official website</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>

                  <a
                    href={HUB_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="order-1 col-span-2 sm:order-2 sm:col-span-1 md:w-auto inline-flex min-h-[40px] sm:min-h-[44px] min-w-0 w-full items-center justify-center gap-1.5 md:gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1E9E4A] px-2.5 md:px-5 py-1.5 md:py-2.5 text-center text-[13px] md:text-xs font-bold md:font-black normal-case md:uppercase md:tracking-wide text-white shadow-[2px_2px_0_#2F2F2F] transition-colors hover:bg-[#17803b] active:scale-[0.96] whitespace-nowrap"
                  >
                    <span>Register at the Hub</span>
                    <ExternalLink className="hidden md:inline-block h-3.5 w-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={closePartnerModal}
                    className="order-3 col-span-1 sm:hidden md:inline-flex md:order-3 md:w-auto inline-flex min-h-[40px] sm:min-h-[44px] min-w-0 w-full cursor-pointer items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white px-2.5 md:px-5 py-1.5 md:py-2.5 text-[13px] md:text-xs font-bold md:font-black normal-case md:uppercase md:tracking-wide text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] transition-colors hover:bg-[#F6F5F1] md:bg-[#2F2F2F] md:text-white md:shadow-[2px_2px_0_#FFC93C] md:hover:bg-[#444444] active:scale-[0.96] whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div>
      <p className="text-sm sm:text-base font-bold text-[#2F2F2F]/75">
        Tap an agency to see its role in the program.
      </p>

      {/* Mobile: horizontal swipe carousel; Desktop: 4 + 3 grid */}
      <div
        ref={scrollRef}
        onScroll={() => {
          if (typeof window !== 'undefined' && window.innerWidth >= 768) return;
          didTouchSwipeRef.current = true;
          if (scrollIdleTimerRef.current !== null) {
            window.clearTimeout(scrollIdleTimerRef.current);
          }
          scrollIdleTimerRef.current = window.setTimeout(() => {
            didTouchSwipeRef.current = false;
            scrollIdleTimerRef.current = null;
          }, 150);
          handleScroll();
        }}
        className="no-scrollbar mt-4 sm:mt-5 -mx-4 px-4 pb-2 flex flex-nowrap items-stretch gap-3.5 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0 md:flex-wrap md:justify-center md:gap-4 md:overflow-visible md:pr-1 md:pb-1"
      >
        {PARTNER_AGENCIES.map((partner) => (
          <button
            key={partner.id}
            type="button"
            onPointerDown={(e) => {
              if (e.pointerType === 'mouse' || window.innerWidth >= 768) return;
              touchStartRef.current = { x: e.clientX, y: e.clientY };
              didTouchSwipeRef.current = false;
            }}
            onPointerMove={(e) => {
              if (
                e.pointerType === 'mouse' ||
                window.innerWidth >= 768 ||
                !touchStartRef.current
              ) {
                return;
              }
              if (
                Math.hypot(
                  e.clientX - touchStartRef.current.x,
                  e.clientY - touchStartRef.current.y
                ) > 8
              ) {
                didTouchSwipeRef.current = true;
              }
            }}
            onPointerUp={() => {
              touchStartRef.current = null;
            }}
            onPointerCancel={() => {
              touchStartRef.current = null;
            }}
            onClick={(e) => {
              if (window.innerWidth < 768 && didTouchSwipeRef.current) {
                didTouchSwipeRef.current = false;
                e.preventDefault();
                return;
              }
              openPartnerModal(partner, e.currentTarget);
            }}
            aria-haspopup="dialog"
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
                  <h2 className="font-display text-lg text-[#2F2F2F] leading-snug break-words">
                    {partner.shortName}
                  </h2>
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
          </button>
        ))}
      </div>

      {/* Mobile Carousel Dots */}
      <MobileCarouselDots
        total={PARTNER_AGENCIES.length}
        activeIndex={activeIndex}
        onSelect={scrollToIndex}
        label="Partner agency slides"
      />

      {modalPortal}
    </div>
  );
};
