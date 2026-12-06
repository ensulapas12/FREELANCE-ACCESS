import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ExternalLink } from 'lucide-react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  HERO_POLAROIDS,
  HERO_ROTATING_PHRASES,
  HeroPolaroidItem,
  HUB_REGISTRATION_URL,
  PARTNER_AGENCIES,
  SITE_META,
} from '../data/programData';
import {
  CutoutHeading,
  Hero3DPrism,
  WavyDivider,
  useDesktopMotion,
} from './PosterPrimitives';
import { ResilientImage } from './ResilientImage';
import { MobileCarouselDots, useSwipeCarousel } from './MobileCarouselDots';
import { scrollToSectionId } from '../utils/scrollNavigation';

interface PolaroidCardProps {
  item: HeroPolaroidItem;
  tiltClass?: string;
  floatDuration?: number;
  floatDistance?: number;
  animateFloat: boolean;
  loading?: 'eager' | 'lazy';
}

const PolaroidCard: React.FC<PolaroidCardProps> = ({
  item,
  tiltClass = '',
  floatDuration = 4.6,
  floatDistance = 6,
  animateFloat,
  loading = 'eager',
}) => (
  <motion.figure
    animate={animateFloat ? { y: [0, -floatDistance, 0] } : { y: 0 }}
    transition={
      animateFloat
        ? { duration: floatDuration, repeat: Infinity, ease: 'easeInOut' }
        : { duration: 0.2 }
    }
    className={`relative w-full min-w-0 rounded-[22px] border-[4px] md:border-[5px] border-white bg-white p-1.5 shadow-[4px_4px_0_#2F2F2F] md:shadow-[5px_5px_0_#2F2F2F] outline outline-2 outline-[#2F2F2F] ${tiltClass}`}
  >
    {item.badge && (
      <span className="mb-1.5 inline-flex items-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-3 py-0.5 text-[13px] md:text-[11px] font-black uppercase tracking-wider text-white shadow-[2px_2px_0_#FFC93C] md:mb-0 md:absolute md:-top-3 md:left-3 md:z-10">
        {item.badge}
      </span>
    )}
    <ResilientImage
      src={item.url}
      alt={item.alt}
      fallbackLabel={item.fallbackLabel}
      width={item.width}
      height={item.height}
      loading={loading}
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      aspectClass="aspect-[16/10] md:aspect-[3/2]"
      className="rounded-xl"
      imgClassName={item.imgClassName ?? ''}
    />
    <figcaption className="px-2 pt-2 pb-1 text-center font-display text-sm tracking-wide text-[#2F2F2F]">
      {item.caption}
    </figcaption>
  </motion.figure>
);

const MOBILE_POLAROID_CARDS: HeroPolaroidItem[] = [
  HERO_POLAROIDS.left,
  HERO_POLAROIDS.rightTop,
  HERO_POLAROIDS.rightBottom,
];

export const HeroSection: React.FC = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const hasCycledRef = useRef(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const inView = useInView(sectionRef, { amount: 0.05 });
  const desktopMotion = useDesktopMotion();
  const activeFloat = desktopMotion && inView;

  const {
    scrollRef: mobilePhotosRef,
    activeIndex: mobilePhotoIndex,
    handleScroll: handleMobilePhotoScroll,
    scrollToIndex: scrollToMobilePhoto,
  } = useSwipeCarousel(MOBILE_POLAROID_CARDS.length);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const leftParallaxX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const leftParallaxY = useTransform(smoothY, [-1, 1], [-4, 4]);
  const rightParallaxX = useTransform(smoothX, [-1, 1], [5, -5]);
  const rightParallaxY = useTransform(smoothY, [-1, 1], [4, -4]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      hasCycledRef.current = true;
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [inView]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleCollageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activeFloat) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      mouseX.set(((clientX - rect.left) / rect.width) * 2 - 1);
      mouseY.set(((clientY - rect.top) / rect.height) * 2 - 1);
    });
  };

  const handleCollageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentPhrase = HERO_ROTATING_PHRASES[phraseIndex] ?? HERO_ROTATING_PHRASES[0];

  return (
    <section id="home" ref={sectionRef} className="relative pt-4 sm:pt-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        {/* Top Row of 7 Round Partner Logos (36px on mobile, 44px on sm+) */}
        <div
          aria-label="Coordinating partner agencies"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {PARTNER_AGENCIES.map((partner) => (
            <div
              key={partner.id}
              title={partner.name}
              className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white p-1.5 shadow-[2px_2px_0_#2F2F2F]"
            >
              <img
                src={partner.logoUrl}
                alt={partner.logoAlt}
                width={28}
                height={28}
                loading="eager"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* Ribbon (static on mobile, wiggling on desktop while in view) */}
        <div className="mt-3 sm:mt-5 flex justify-center">
          <span
            className={`animate-sticker-wiggle ${
              inView ? '' : 'anim-paused'
            } inline-flex max-w-full items-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-3.5 py-1.5 text-[13px] md:text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0_#FFC93C]`}
          >
            NAGA CITY · PROPOSED SUPPORT PROGRAM
          </span>
        </div>

        {/* Centered Cut-Out Multicolor H1 (~2.4rem at 390px, scaling up on desktop) */}
        <div className="mt-2.5 sm:mt-4 flex justify-center">
          <CutoutHeading
            as="h1"
            text={SITE_META.brand}
            centered
            sizeClass="text-[clamp(2.1rem,9.8vw,4.75rem)]"
          />
        </div>

        {/* "Built for ____" Yellow Pill */}
        <div className="mt-2.5 sm:mt-4 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-3xl sm:rounded-full border-[2.5px] border-[#2F2F2F] bg-[#FFC93C] px-3.5 py-1.5 sm:px-5 sm:py-2 shadow-[4px_4px_0_#2F2F2F]">
            <span className="font-display text-base sm:text-xl text-[#2F2F2F]">
              Built for
            </span>
            <span className="relative inline-flex min-h-[2.2rem] sm:min-h-[2.35rem] min-w-0 max-w-full sm:w-[15.5rem] items-center justify-center overflow-hidden rounded-full border-2 border-[#2F2F2F] bg-white px-3.5 py-1">
              <motion.span
                key={currentPhrase}
                initial={
                  hasCycledRef.current && !reducedMotion
                    ? { opacity: 0, y: 8 }
                    : false
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="font-display text-[15px] sm:text-lg leading-tight text-[#2F2F2F] whitespace-nowrap"
              >
                {currentPhrase}
              </motion.span>
            </span>
          </div>
        </div>

        {/* Soft Cream Tagline + Short Description + Two Full-Width Stacked Mobile Buttons */}
        <div className="mx-auto mt-3 sm:mt-5 max-w-3xl rounded-[24px] sm:rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-[#FFF4CC] p-4 sm:p-7 shadow-[4px_4px_0_#2F2F2F]">
          <p className="text-[17px] sm:text-xl font-black leading-snug text-[#2F2F2F]">
            {SITE_META.tagline}
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-base font-bold leading-relaxed text-[#2F2F2F]/90">
            {SITE_META.whatIsShort}
          </p>

          <div className="mt-4 sm:mt-5 flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3">
            <a
              href={HUB_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] md:min-h-[44px] w-full md:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1F5FBF] px-3.5 sm:px-6 py-3 text-[13px] sm:text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#2F2F2F] transition-transform duration-150 hover:bg-[#1E9E4A] active:scale-[0.96] whitespace-nowrap"
            >
              <span>Register at the Hub</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>

            <a
              href="#protection-support"
              onClick={(e) => {
                e.preventDefault();
                scrollToSectionId('protection-support');
              }}
              className="inline-flex min-h-[48px] md:min-h-[44px] w-full md:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-white px-3.5 sm:px-6 py-3 text-[13px] sm:text-sm font-black uppercase tracking-wide text-[#2F2F2F] shadow-[3px_3px_0_#2F2F2F] transition-transform duration-150 hover:bg-[#EAF4FC] active:scale-[0.96] whitespace-nowrap"
            >
              <span>See Protection &amp; Support</span>
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Below Buttons: Mobile shows centered Prism + 3-photo swipe row; Desktop/Tablet keeps 3-part floating Collage */}
        <div
          onPointerMove={handleCollageMove}
          onPointerLeave={handleCollageLeave}
          className="mt-4 sm:mt-8 grid grid-cols-1 items-center gap-4 sm:gap-6 md:grid-cols-12"
        >
          {/* Center Isometric 3D Prism */}
          <div className="order-1 md:order-2 md:col-span-4 flex justify-center">
            <Hero3DPrism />
          </div>

          {/* Mobile (<768px): Compact 3-photo horizontal swipe row + 3 pagination dots */}
          <div className="order-2 md:hidden min-w-0">
            <div
              ref={mobilePhotosRef}
              onScroll={handleMobilePhotoScroll}
              aria-label="Freelance Access hero photos"
              className="no-scrollbar -mx-4 px-4 pb-2 scroll-pl-4 flex flex-nowrap items-stretch gap-3 overflow-x-auto snap-x snap-mandatory"
            >
              {MOBILE_POLAROID_CARDS.map((item, idx) => (
                <figure
                  key={item.id}
                  className="relative w-[72vw] shrink-0 snap-start rounded-[20px] border-[4px] border-white bg-white p-1.5 shadow-[4px_4px_0_#2F2F2F] outline outline-2 outline-[#2F2F2F]"
                >
                  <ResilientImage
                    src={item.url}
                    alt={item.alt}
                    fallbackLabel={item.fallbackLabel}
                    width={item.width}
                    height={item.height}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    aspectClass="h-[150px]"
                    className="rounded-xl"
                    imgClassName={item.imgClassName ?? ''}
                  >
                    {item.badge && (
                      <span className="absolute top-2 left-2 z-10 inline-flex items-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-2.5 py-0.5 text-[12px] font-black uppercase tracking-wider text-white shadow-[2px_2px_0_#FFC93C]">
                        {item.badge}
                      </span>
                    )}
                  </ResilientImage>
                  <figcaption className="px-2 pt-2 pb-0.5 text-center font-display text-[14px] leading-tight tracking-wide text-[#2F2F2F]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <MobileCarouselDots
              total={MOBILE_POLAROID_CARDS.length}
              activeIndex={mobilePhotoIndex}
              onSelect={scrollToMobilePhoto}
              label="Hero photo slides"
            />
          </div>

          {/* Desktop/Tablet (>=768px): Left Polaroid */}
          <motion.div
            style={
              activeFloat
                ? { x: leftParallaxX, y: leftParallaxY }
                : undefined
            }
            className="hidden md:block md:order-1 md:col-span-4 mx-auto w-full max-w-xs md:pt-2"
          >
            <PolaroidCard
              item={HERO_POLAROIDS.left}
              tiltClass="md:-rotate-3"
              floatDuration={4.4}
              floatDistance={6}
              animateFloat={activeFloat}
              loading="eager"
            />
          </motion.div>

          {/* Desktop/Tablet (>=768px): Right Stacked Polaroids */}
          <motion.div
            style={
              activeFloat
                ? { x: rightParallaxX, y: rightParallaxY }
                : undefined
            }
            className="hidden md:grid md:order-3 md:col-span-4 gap-4 mx-auto w-full max-w-[270px]"
          >
            <PolaroidCard
              item={HERO_POLAROIDS.rightTop}
              tiltClass="md:rotate-2"
              floatDuration={5.1}
              floatDistance={6}
              animateFloat={activeFloat}
              loading="lazy"
            />
            <PolaroidCard
              item={HERO_POLAROIDS.rightBottom}
              tiltClass="md:-rotate-2"
              floatDuration={4.1}
              floatDistance={5}
              animateFloat={activeFloat}
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>

      <WavyDivider fill="#EAF4FC" className="mt-7 sm:mt-12" />
    </section>
  );
};
