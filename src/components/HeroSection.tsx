import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  ACRONYM_ITEMS,
  HERO_PHOTOS,
  HERO_ROTATING_PHRASES,
  KEY_METRICS,
  PARTNER_AGENCIES,
  SITE_META,
} from '../data/programData';
import { CutoutHeading, Hero3DPrism, StickerCalendarIcon, WavyDivider } from './PosterPrimitives';
import { ResilientImage } from './ResilientImage';

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    let start: number | null = null;
    const duration = 850;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    const frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

export const HeroSection: React.FC = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [selectedAcronymIdx, setSelectedAcronymIdx] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-8 sm:pt-12">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Poster Partner Logo Row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {PARTNER_AGENCIES.map((partner) => (
            <a
              key={partner.id}
              href="#partners"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('partners');
              }}
              title={partner.shortName}
              className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-[#2F2F2F]/15 bg-white p-1.5 shadow-sm transition-transform duration-150 hover:-translate-y-1 hover:border-[#2F2F2F] hover:shadow-md"
            >
              <img
                src={partner.logoUrl}
                alt={partner.logoAlt}
                className="h-full w-full object-contain"
              />
            </a>
          ))}
        </motion.div>

        {/* Centered Poster Headline Block */}
        <div className="mt-8 flex flex-col items-center text-center">
          {/* Tilted Wiggling Sticker Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="animate-sticker-wiggle mb-4 inline-flex max-w-full items-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0_#FFC93C]"
          >
            Naga City · Proposed Support Program
          </motion.div>

          {/* Giant Multicolor Cut-Out Display Title */}
          <CutoutHeading
            as="h1"
            text="FREELANCE ACCESS"
            centered
            sizeClass="text-[clamp(2.25rem,11vw,5rem)]"
          />

          {/* Sunny Yellow Tilted Subheading Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 12, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-3xl sm:rounded-full border-[2.5px] border-[#2F2F2F] bg-[#FFC93C] px-4 py-2.5 sm:px-6 shadow-[4px_4px_0_#2F2F2F]"
          >
            <span className="font-display text-lg sm:text-2xl text-[#2F2F2F]">
              Built for
            </span>
            <span className="relative inline-flex h-8 min-w-[11rem] sm:min-w-[12.5rem] max-w-full items-center justify-center overflow-hidden rounded-full bg-white px-3.5 sm:px-4 border-2 border-[#2F2F2F]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_ROTATING_PHRASES[phraseIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28 }}
                  className="font-display text-base sm:text-xl text-[#1F5FBF] whitespace-nowrap"
                >
                  {HERO_ROTATING_PHRASES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Cream-Yellow Info Pill + Festival Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 w-full max-w-3xl rounded-[2rem] border-[2.5px] border-[#2F2F2F] bg-[#FBE7A6] px-5 py-5 sm:px-10 sm:py-7 shadow-[5px_5px_0_#2F2F2F] sm:shadow-[6px_6px_0_#2F2F2F]"
          >
            <p className="text-base sm:text-lg font-extrabold leading-relaxed text-[#2F2F2F]">
              {SITE_META.tagline}
            </p>

            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="group inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1F5FBF] px-6 sm:px-7 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#2F2F2F] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1E9E4A] active:scale-95 whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('join-community')}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-6 sm:px-7 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#FFFFFF] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E0583A] active:scale-95 whitespace-nowrap"
              >
                <span>Join the Community</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Signature 3D Isometric Shape + Tilted Polaroid Stickers */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Polaroid Sticker: Real Naga City Plaza Quezon */}
          <motion.div
            initial={{ opacity: 0, rotate: -6, y: 20 }}
            animate={{ opacity: 1, rotate: -3.5, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            className="lg:col-span-4 mx-auto w-full max-w-[260px] sm:max-w-xs rounded-[28px] border-[6px] border-white bg-white p-2.5 shadow-[0_14px_30px_rgba(47,47,47,0.14)] outline outline-2 outline-[#2F2F2F]/20"
          >
            <ResilientImage
              src={HERO_PHOTOS.nagaLandmark.url}
              alt={HERO_PHOTOS.nagaLandmark.alt}
              fallbackLabel={HERO_PHOTOS.nagaLandmark.fallbackLabel}
              aspectClass="aspect-[4/3]"
              className="rounded-2xl"
            />
            <div className="flex items-center justify-between px-2 pt-2.5 pb-1">
              <span className="font-display text-sm text-[#1F5FBF]">
                {HERO_PHOTOS.nagaLandmark.caption}
              </span>
              <span className="rounded-full bg-[#2F2F2F] px-2.5 py-0.5 text-[10px] font-black uppercase text-white">
                Home Base
              </span>
            </div>
          </motion.div>

          {/* Center Signature 3D Geometric Prism */}
          <div className="lg:col-span-4 flex justify-center">
            <Hero3DPrism />
          </div>

          {/* Right Polaroid Stickers Stacked */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-5">
            <motion.div
              initial={{ opacity: 0, rotate: 5, y: 20 }}
              animate={{ opacity: 1, rotate: 3, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              className="w-full max-w-[260px] rounded-[26px] border-[6px] border-white bg-white p-2 shadow-[0_14px_28px_rgba(47,47,47,0.14)] outline outline-2 outline-[#2F2F2F]/20"
            >
              <ResilientImage
                src={HERO_PHOTOS.coworking.url}
                alt={HERO_PHOTOS.coworking.alt}
                fallbackLabel={HERO_PHOTOS.coworking.fallbackLabel}
                aspectClass="aspect-[16/10]"
                className="rounded-2xl"
              />
              <p className="px-2 pt-2 pb-0.5 font-display text-xs text-[#1E9E4A]">
                {HERO_PHOTOS.coworking.caption}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: -4, y: 24 }}
              animate={{ opacity: 1, rotate: -2.5, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              className="w-full max-w-[260px] rounded-[26px] border-[6px] border-white bg-white p-2 shadow-[0_14px_28px_rgba(47,47,47,0.14)] outline outline-2 outline-[#2F2F2F]/20"
            >
              <ResilientImage
                src={HERO_PHOTOS.headsetAssistant.url}
                alt={HERO_PHOTOS.headsetAssistant.alt}
                fallbackLabel={HERO_PHOTOS.headsetAssistant.fallbackLabel}
                aspectClass="aspect-[16/10]"
                className="rounded-2xl"
              />
              <p className="px-2 pt-2 pb-0.5 font-display text-xs text-[#E0583A]">
                {HERO_PHOTOS.headsetAssistant.caption}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Interactive A-C-C-E-S-S Acronym Sticker Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-14 min-w-0 max-w-full rounded-[2rem] border-[2.5px] border-[#2F2F2F] bg-white p-4 sm:p-8 shadow-[5px_5px_0_#2F2F2F] sm:shadow-[6px_6px_0_#2F2F2F]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-[#2F2F2F] px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-white">
                What ACCESS Means
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,6vw,2rem)] text-[#2F2F2F] leading-tight text-balance">
                Six Letters, One Support System
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#2F2F2F]/70">
              Tap any sticker tile to flip &amp; read
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ACRONYM_ITEMS.map((item, idx) => {
              const isSelected = selectedAcronymIdx === idx;
              return (
                <motion.button
                  key={`${item.letter}-${item.word}`}
                  type="button"
                  onClick={() => setSelectedAcronymIdx(idx)}
                  whileHover={{ y: -4, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                  whileTap={{ scale: 0.96 }}
                  className={`flex min-h-[44px] min-w-0 flex-col items-center rounded-2xl border-[2.5px] border-[#2F2F2F] p-2.5 sm:p-3.5 text-center transition-all ${
                    isSelected
                      ? 'bg-[#FBE7A6] shadow-[4px_4px_0_#2F2F2F]'
                      : 'bg-[#F6F5F1] hover:bg-white shadow-[2px_2px_0_#2F2F2F]'
                  }`}
                >
                  <StickerCalendarIcon topColor={item.accentColor} sizeClass="h-12 w-12 sm:h-14 sm:w-14">
                    <span className="font-display text-xl sm:text-2xl text-[#2F2F2F]">
                      {item.letter}
                    </span>
                  </StickerCalendarIcon>
                  <span className="mt-2 w-full font-display text-xs min-[360px]:text-sm sm:text-base text-[#2F2F2F] break-words hyphens-none leading-tight">
                    {item.word}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={ACRONYM_ITEMS[selectedAcronymIdx].word}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-5 rounded-2xl border-2 border-[#2F2F2F] bg-[#FBE7A6]/65 px-4 sm:px-5 py-3.5 text-sm sm:text-base font-bold text-[#2F2F2F]"
            >
              <span className="font-display text-[#1F5FBF] mr-1.5">
                {ACRONYM_ITEMS[selectedAcronymIdx].word}:
              </span>
              {ACRONYM_ITEMS[selectedAcronymIdx].summary}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Animated Key Metrics Row */}
        <div className="mt-8 grid grid-cols-1 min-[400px]:grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 pb-2 pr-1">
          {KEY_METRICS.map((metric, idx) => {
            const detailParts = metric.detail.split('A-C-C-E-S-S');
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: idx * 0.06 }}
                className="flex min-w-0 flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 overflow-hidden rounded-3xl border-[2.5px] border-[#2F2F2F] bg-white p-4 sm:p-5 shadow-[4px_4px_0_#2F2F2F]"
              >
                <StickerCalendarIcon topColor={metric.accentColor} sizeClass="h-14 w-14">
                  <span className="px-1 text-center font-display text-[clamp(0.9rem,3.6vw,1.25rem)] leading-none text-[#2F2F2F]">
                    <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                  </span>
                </StickerCalendarIcon>
                <div className="w-full min-w-0">
                  <div className="font-display text-[clamp(1rem,4.5vw,1.25rem)] text-[#2F2F2F] leading-tight break-words hyphens-none">
                    {metric.label}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#2F2F2F]/75 leading-relaxed break-words hyphens-none">
                    {detailParts.length > 1 ? (
                      <>
                        {detailParts[0]}
                        <span className="whitespace-nowrap">A-C-C-E-S-S</span>
                        {detailParts[1]}
                      </>
                    ) : (
                      metric.detail
                    )}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Wavy Divider transitioning to About & Hub pastel section */}
      <WavyDivider fill="#EAF4FC" className="mt-14" />
    </section>
  );
};
