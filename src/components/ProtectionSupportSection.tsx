import React, { useRef, useState } from 'react';
import {
  Award,
  ClipboardCheck,
  FileSpreadsheet,
  Gavel,
  Handshake,
  HeartHandshake,
  IdCard,
  Landmark,
  Laptop,
  PiggyBank,
  Repeat,
  Scale,
  Shield,
  ShieldPlus,
  UserCheck,
  Users,
  Wifi,
} from 'lucide-react';
import { motion, useInView } from 'motion/react';
import {
  CHALLENGES_ADDRESSED,
  EnhancementItem,
  PROPOSED_ENHANCEMENTS,
  PROTECTION_SUPPORT_CARDS,
  ProtectionSupportCard,
  WORKSPACE_CARD,
} from '../data/programData';
import { CutoutHeading, WavyDivider, useDesktopMotion } from './PosterPrimitives';
import { MobileCarouselDots, useSwipeCarousel } from './MobileCarouselDots';

const CARD_ICONS: Record<ProtectionSupportCard['iconName'], React.ReactNode> = {
  Landmark: <Landmark className="h-7 w-7" />,
  PiggyBank: <PiggyBank className="h-7 w-7" />,
  Scale: <Scale className="h-7 w-7" />,
  Laptop: <Laptop className="h-7 w-7" />,
};

const ENHANCEMENT_ICONS: Record<EnhancementItem['iconName'], React.ReactNode> = {
  ClipboardCheck: <ClipboardCheck className="h-4 w-4" />,
  ShieldPlus: <ShieldPlus className="h-4 w-4" />,
  FileSpreadsheet: <FileSpreadsheet className="h-4 w-4" />,
  Gavel: <Gavel className="h-4 w-4" />,
  HeartHandshake: <HeartHandshake className="h-4 w-4" />,
  IdCard: <IdCard className="h-4 w-4" />,
  UserCheck: <UserCheck className="h-4 w-4" />,
  Handshake: <Handshake className="h-4 w-4" />,
  Wifi: <Wifi className="h-4 w-4" />,
  Repeat: <Repeat className="h-4 w-4" />,
  Award: <Award className="h-4 w-4" />,
};

const ALL_CORE_CARDS: ProtectionSupportCard[] = [
  ...PROTECTION_SUPPORT_CARDS,
  WORKSPACE_CARD,
];

export const ProtectionSupportSection: React.FC = () => {
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<string>(
    PROPOSED_ENHANCEMENTS.columns[0]?.id ?? 'protection-services'
  );
  const desktopMotion = useDesktopMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });

  const {
    scrollRef: cardsScrollRef,
    activeIndex: activeCardIdx,
    handleScroll: handleCardsScroll,
    scrollToIndex: scrollToCard,
  } = useSwipeCarousel(ALL_CORE_CARDS.length);

  return (
    <section
      id="protection-support"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-x-clip bg-gradient-to-br from-[#EAF4FC] via-[#E4F2FD] to-[#F4F9FE] pt-8 sm:pt-14"
    >
      {/* Subtle Shimmer Highlight Layer behind the core cards (desktop only, paused off-screen) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-x-0 top-20 mx-auto h-80 max-w-5xl"
      >
        <div
          className={`animate-soft-shimmer ${
            inView ? '' : 'anim-paused'
          } h-full w-full rounded-full`}
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(138,211,244,0.32) 0%, rgba(255,201,60,0.18) 45%, rgba(255,201,60,0) 75%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-3xl space-y-2 sm:space-y-3">
          <CutoutHeading
            text="Protection & Support"
            sizeClass="text-[clamp(1.6rem,6.2vw,3rem)]"
          />
          <p className="text-base sm:text-lg font-bold leading-relaxed text-[#2F2F2F]/85">
            Practical guidance and resources built around the core challenges faced by online freelancers in Naga City.
          </p>
        </div>

        {/* 4 Challenges Addressed Chips */}
        <ul
          aria-label="Freelancing challenges addressed"
          className="no-scrollbar mt-4 sm:mt-5 -mx-4 px-4 py-1 flex flex-nowrap items-center gap-2.5 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0 md:py-0 md:flex-wrap md:overflow-visible"
        >
          {CHALLENGES_ADDRESSED.map((challenge) => (
            <li
              key={challenge}
              className="shrink-0 snap-start rounded-xl border-2 border-[#2F2F2F] bg-[#FBE7A6] px-3.5 py-1.5 text-[13px] sm:text-sm font-extrabold text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] whitespace-nowrap"
            >
              {challenge}
            </li>
          ))}
        </ul>

        {/* 4 Core Protection & Support Cards (mobile swipe carousel -> 2x2 tablet -> 4-col row >=1200px) */}
        <div
          ref={cardsScrollRef}
          onScroll={handleCardsScroll}
          className="no-scrollbar mt-5 sm:mt-8 -mx-4 px-4 pb-2 flex flex-nowrap items-stretch gap-4 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0 md:grid md:grid-cols-2 min-[1200px]:grid-cols-4 md:gap-5 min-[1200px]:gap-4 md:overflow-visible md:pr-1 md:pb-1"
        >
          {ALL_CORE_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              whileHover={
                desktopMotion
                  ? { y: -6, rotate: idx % 2 === 0 ? -1.2 : 1.2 }
                  : undefined
              }
              className="group desktop-card-tilt flex h-full w-[85vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none min-w-0 flex-col overflow-hidden rounded-[24px] sm:rounded-[26px] border-[2.5px] border-[#2F2F2F] bg-white shadow-[4px_4px_0_#2F2F2F] md:shadow-[5px_5px_0_#2F2F2F]"
            >
              <div
                className="h-2.5 sm:h-3 w-full shrink-0 border-b-2 border-[#2F2F2F]"
                style={{ backgroundColor: card.accentColor }}
              />
              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="min-w-0 space-y-2.5">
                  <div
                    className="inline-flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border-2 border-[#2F2F2F] shadow-[3px_3px_0_#2F2F2F] transition-transform duration-200 md:group-hover:scale-110 md:group-hover:-translate-y-0.5"
                    style={{
                      backgroundColor: card.iconBgColor ?? card.accentColor,
                      color: card.iconTextColor ?? '#FFFFFF',
                    }}
                  >
                    {CARD_ICONS[card.iconName]}
                  </div>
                  <h3 className="font-display text-[19px] sm:text-xl min-[1200px]:text-[19px] text-[#2F2F2F] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[15px] font-semibold leading-relaxed text-[#2F2F2F]">
                    {card.description}
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#FBE7A6]/80 p-3 sm:p-3.5">
                  <span className="block text-[13px] md:text-xs font-black uppercase tracking-wider text-[#2F2F2F]/75">
                    Expected Outcome
                  </span>
                  <p className="mt-1 text-sm font-bold leading-snug text-[#2F2F2F]">
                    {card.outcome}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Carousel Dots (4 cards) */}
        <MobileCarouselDots
          total={ALL_CORE_CARDS.length}
          activeIndex={activeCardIdx}
          onSelect={scrollToCard}
          label="Protection and Support cards"
        />

        {/* Freelancer Protection & Support Program (Mobile two-tab segmented control; Desktop two columns) */}
        <div className="mt-6 sm:mt-10 border-t-2 border-dashed border-[#2F2F2F]/20 pt-6 sm:pt-8">
          <div className="space-y-1.5">
            <h3 className="font-display text-xl sm:text-2xl text-[#2F2F2F]">
              {PROPOSED_ENHANCEMENTS.heading}
            </h3>
            <p className="text-base font-semibold text-[#2F2F2F]/80">
              {PROPOSED_ENHANCEMENTS.subtitle}
            </p>
          </div>

          {/* Mobile Two-Tab Segmented Control */}
          <div
            role="tablist"
            aria-label="Protection and support categories"
            className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl border-2 border-[#2F2F2F] bg-white p-1 shadow-[3px_3px_0_#2F2F2F] md:hidden"
          >
            {PROPOSED_ENHANCEMENTS.columns.map((column) => {
              const isSelected = activeMobileTab === column.id;
              return (
                <button
                  key={column.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveMobileTab(column.id);
                    setShowAllMobile(false);
                  }}
                  className={`flex min-h-[44px] items-center justify-center rounded-xl px-2 py-2 text-[13px] font-black transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#FFC93C] text-[#2F2F2F] border border-[#2F2F2F]'
                      : 'text-[#2F2F2F]/75 hover:text-[#2F2F2F]'
                  }`}
                >
                  {column.heading}
                </button>
              );
            })}
          </div>

          <div className="mt-4 md:mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROPOSED_ENHANCEMENTS.columns.map((column) => {
              const isActiveTab = activeMobileTab === column.id;
              return (
                <div
                  key={column.id}
                  className={`${isActiveTab ? 'block' : 'hidden md:block'} min-w-0 space-y-2.5 sm:space-y-3`}
                >
                  <h4 className="hidden md:flex items-center gap-2 font-display text-lg text-[#1F5FBF]">
                    {column.id === 'protection-services' ? (
                      <Shield className="h-5 w-5 shrink-0" />
                    ) : (
                      <Users className="h-5 w-5 shrink-0" />
                    )}
                    <span>{column.heading}</span>
                  </h4>

                  <ul className="space-y-2.5 overflow-visible">
                    {column.items.map((item, idx) => {
                      const hiddenOnMobile = !showAllMobile && idx >= 3;
                      return (
                        <li
                          key={item.title}
                          className={`${
                            hiddenOnMobile ? 'hidden md:flex' : 'flex'
                          } min-w-0 items-start gap-3 overflow-visible rounded-xl border border-[#2F2F2F]/20 bg-white/95 px-3.5 py-3.5 sm:px-4 sm:pt-5 sm:pb-4 transition-transform duration-150 md:hover:-translate-y-0.5`}
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2F2F2F]/25 bg-[#F6F5F1] text-[#1F5FBF]">
                            {ENHANCEMENT_ICONS[item.iconName]}
                          </span>
                          <div className="min-w-0 flex-1 overflow-visible">
                            <div className="text-base font-extrabold leading-snug text-[#2F2F2F] break-words">
                              {item.title}
                            </div>
                            <p className="mt-1 text-sm font-semibold leading-relaxed text-[#2F2F2F]/80">
                              {item.description}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Single Mobile-Only Text Toggle */}
          <div className="mt-2 md:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              aria-expanded={showAllMobile}
              className="inline-flex min-h-[44px] items-center text-sm font-extrabold text-[#1F5FBF] underline decoration-2 underline-offset-4 hover:text-[#1E9E4A] active:scale-[0.96]"
            >
              {showAllMobile ? 'Show fewer' : 'Show all'}
            </button>
          </div>
        </div>
      </div>

      <WavyDivider fill="#F6F5F1" className="mt-8 sm:mt-12" />
    </section>
  );
};
