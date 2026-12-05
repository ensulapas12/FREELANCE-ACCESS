import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ACCESS_STEPS, PROGRAM_ACTIVITIES } from '../data/programData';
import { CutoutHeading, WavyDivider, useDesktopMotion } from './PosterPrimitives';

export const HowItWorksSection: React.FC = () => {
  const [waveIdx, setWaveIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const tilesRef = useRef<HTMLDivElement | null>(null);
  const tilesInView = useInView(tilesRef, { amount: 0.1 });
  const desktopMotion = useDesktopMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion || !tilesInView) {
      setWaveIdx(null);
      return;
    }

    let cancelled = false;
    const timeouts: number[] = [];

    const runWave = () => {
      ACCESS_STEPS.forEach((_, idx) => {
        const t = window.setTimeout(() => {
          if (!cancelled) setWaveIdx(idx);
        }, idx * 380);
        timeouts.push(t);
      });

      const resetTimer = window.setTimeout(() => {
        if (!cancelled) setWaveIdx(null);
      }, ACCESS_STEPS.length * 380);
      timeouts.push(resetTimer);
    };

    const startDelay = window.setTimeout(runWave, 550);
    timeouts.push(startDelay);

    const loopInterval = window.setInterval(runWave, 5600);

    return () => {
      cancelled = true;
      timeouts.forEach((t) => window.clearTimeout(t));
      window.clearInterval(loopInterval);
    };
  }, [reducedMotion, tilesInView]);

  return (
    <section
      id="how-it-works"
      className="cv-section relative scroll-mt-24 bg-[#F6F5F1] pt-8 sm:pt-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <CutoutHeading
            text="How the Program Works"
            sizeClass="text-[clamp(1.6rem,6.2vw,2.75rem)]"
          />
          <p className="text-base font-semibold leading-relaxed text-[#2F2F2F]/80">
            Accessing freelancers to opportunities and structured local support.
          </p>
        </div>

        {/* White Rounded Container: WHAT ACCESS MEANS + Six Letters, One Support System */}
        <div className="mt-5 sm:mt-7 rounded-[24px] sm:rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white p-4 sm:p-7 shadow-[4px_4px_0_#2F2F2F] md:shadow-[6px_6px_0_#2F2F2F]">
          <div className="flex flex-col items-start gap-2">
            <span className="inline-flex items-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-3.5 py-1 text-[13px] md:text-xs font-black uppercase tracking-wider text-white">
              WHAT ACCESS MEANS
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#2F2F2F] leading-tight">
              Six Letters, One Support System
            </h3>
          </div>

          {/* 6 ACCESS Sticker Tiles: Mobile horizontal swipe row (~70% width), Desktop 3/6 grid */}
          <div
            ref={tilesRef}
            className="no-scrollbar mt-5 sm:mt-6 -mx-4 px-4 pb-2 flex flex-nowrap items-stretch gap-3.5 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-6 md:overflow-visible md:pr-1 md:pb-1"
          >
            {ACCESS_STEPS.map((item, idx) => {
              const isWaveLifted = !reducedMotion && tilesInView && waveIdx === idx;
              return (
                <motion.div
                  key={`${item.letter}-${item.word}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.28, delay: desktopMotion ? idx * 0.04 : 0 }}
                  className="flex w-[70vw] max-w-[265px] shrink-0 snap-center md:w-auto md:max-w-none min-w-0"
                >
                  <motion.div
                    animate={{ y: isWaveLifted ? -8 : 0 }}
                    whileHover={desktopMotion ? { y: -8 } : undefined}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border-[2.5px] border-[#2F2F2F] bg-white shadow-[4px_4px_0_#2F2F2F]"
                  >
                    {/* Calendar-Style Colored Top Header with High-Contrast Letter */}
                    <div
                      className="flex flex-col items-center justify-center border-b-2 border-[#2F2F2F] pt-2 pb-2 px-3"
                      style={{ backgroundColor: item.accentColor }}
                    >
                      <div aria-hidden="true" className="mb-1 flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2F2F2F]/60" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2F2F2F]/60" />
                      </div>
                      <span
                        className="font-display text-2xl sm:text-3xl leading-none"
                        style={{ color: item.letterColor }}
                      >
                        {item.letter}
                      </span>
                    </div>

                    {/* Always-Visible Word + Full Brochure Description */}
                    <div className="flex flex-1 flex-col p-3.5">
                      <h4 className="font-display text-base text-[#2F2F2F] leading-tight break-words">
                        {item.word}
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold leading-snug text-[#2F2F2F]/85">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Proposed Program Activities: Compact single-column list on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="mt-5 sm:mt-8 rounded-[24px] sm:rounded-[26px] border-[2.5px] border-[#2F2F2F] bg-[#FBE7A6] p-4 sm:p-6 shadow-[4px_4px_0_#2F2F2F] md:shadow-[5px_5px_0_#2F2F2F]"
        >
          <h3 className="font-display text-xl sm:text-2xl text-[#2F2F2F]">
            Proposed Program Activities
          </h3>
          <ul className="mt-3 sm:mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            {PROGRAM_ACTIVITIES.map((activity, idx) => (
              <li
                key={activity}
                className="flex items-start gap-2.5 text-[15px] sm:text-base font-bold leading-snug text-[#2F2F2F]"
              >
                <motion.svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 sm:h-6 sm:w-6 shrink-0"
                  fill="none"
                  initial={{ opacity: 0, scale: desktopMotion ? 0.65 : 1 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.25,
                    delay: desktopMotion ? 0.06 + idx * 0.07 : 0,
                    ease: 'easeOut',
                  }}
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="#1E9E4A"
                    stroke="#2F2F2F"
                    strokeWidth="2"
                  />
                  <path
                    d="M7.5 12.2l3 3 6-6.2"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
                <span className="min-w-0 flex-1">{activity}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <WavyDivider fill="#EAF4FC" className="mt-8 sm:mt-12" />
    </section>
  );
};
