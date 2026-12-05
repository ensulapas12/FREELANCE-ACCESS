import React from 'react';
import { motion } from 'motion/react';
import { PROGRAM_SERVICES } from '../data/programData';
import { CutoutHeading, WavyDivider, useDesktopMotion } from './PosterPrimitives';
import { ResilientImage } from './ResilientImage';
import { MobileCarouselDots, useSwipeCarousel } from './MobileCarouselDots';

export const ServicesSection: React.FC = () => {
  const desktopMotion = useDesktopMotion();
  const { scrollRef, activeIndex, handleScroll, scrollToIndex } = useSwipeCarousel(
    PROGRAM_SERVICES.length
  );

  return (
    <section
      id="services"
      className="cv-section relative scroll-mt-24 overflow-x-clip bg-[#F6F5F1] pt-8 sm:pt-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <CutoutHeading
            text="What You Get"
            sizeClass="text-[clamp(1.6rem,6.2vw,2.75rem)]"
          />
          <p className="text-base font-semibold leading-relaxed text-[#2F2F2F]/80">
            Five program services designed to support flexible freelance work and career stability.
          </p>
        </div>

        {/* 5 Photo Cards: Mobile horizontal swipe carousel (85% width); Desktop 3 + 2 grid */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-5 sm:mt-7 -mx-4 px-4 pb-2 flex flex-nowrap items-stretch gap-4 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0 md:flex-wrap md:justify-center md:gap-5 md:overflow-visible md:pr-1 md:pb-1"
        >
          {PROGRAM_SERVICES.map((service, idx) => {
            const photoFallbackBg =
              service.accentColor === '#1E9E4A'
                ? '#E9F7EF'
                : service.accentColor === '#E8655A'
                  ? '#FDECEA'
                  : service.accentColor === '#FFC93C'
                    ? '#FFF4CC'
                    : '#EAF4FC';

            return (
            <motion.article
              key={service.id}
              whileHover={
                desktopMotion
                  ? { y: -6, rotate: idx % 2 === 0 ? -1 : 1 }
                  : undefined
              }
              className="group desktop-card-tilt flex w-[85vw] max-w-[330px] shrink-0 snap-center md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] md:max-w-none min-w-0 flex-col overflow-hidden rounded-[24px] sm:rounded-[26px] border-[2.5px] border-[#2F2F2F] bg-white shadow-[4px_4px_0_#2F2F2F] md:shadow-[5px_5px_0_#2F2F2F]"
            >
              {/* Colored Top Bar */}
              <div
                className="h-2.5 sm:h-3 w-full border-b-2 border-[#2F2F2F]"
                style={{ backgroundColor: service.accentColor }}
              />

              {/* Photo Header (140px on mobile, 16:10 on desktop) + Numbered Sticker */}
              <div className="relative">
                <ResilientImage
                  src={service.photoUrl}
                  alt={service.photoAlt}
                  fallbackLabel={service.fallbackLabel}
                  fallbackBgColor={photoFallbackBg}
                  width={service.width}
                  height={service.height}
                  loading="eager"
                  aspectClass="h-[140px] md:h-auto md:aspect-[16/10]"
                  className="border-b-2 border-[#2F2F2F]"
                  imgClassName={`transition-transform duration-300 ease-out md:group-hover:scale-105 ${service.imgClassName ?? ''}`}
                />

                {/* Calendar-style numbered sticker (01 to 05) overlapping bottom-left of photo */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 md:-bottom-5 left-4 z-10 flex w-11 md:w-12 flex-col items-center overflow-hidden rounded-xl border-2 border-[#2F2F2F] bg-white shadow-[3px_3px_0_#2F2F2F]"
                >
                  <div
                    className="flex h-3 w-full items-center justify-around border-b-2 border-[#2F2F2F] px-1.5"
                    style={{ backgroundColor: service.accentColor }}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#2F2F2F]" />
                    <span className="h-1 w-1 rounded-full bg-[#2F2F2F]" />
                  </div>
                  <span className="py-1 font-display text-base md:text-lg leading-none text-[#2F2F2F]">
                    {service.number}
                  </span>
                </div>
              </div>

              {/* Card Body: Title + Description Only */}
              <div className="flex flex-1 flex-col px-4 sm:px-5 pt-6 md:pt-8 pb-4 sm:pb-5">
                <h3 className="font-display text-xl text-[#2F2F2F] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-base font-semibold leading-relaxed text-[#2F2F2F]/85">
                  {service.description}
                </p>
              </div>
            </motion.article>
            );
          })}
        </div>

        {/* Mobile Carousel Dots */}
        <MobileCarouselDots
          total={PROGRAM_SERVICES.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          label="Program services slides"
        />
      </div>

      <WavyDivider fill="#FFF6DC" className="mt-8 sm:mt-12" />
    </section>
  );
};
