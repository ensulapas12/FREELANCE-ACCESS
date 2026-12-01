import React, { useState } from 'react';
import {
  Briefcase,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Layers,
  LifeBuoy,
  Network,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROGRAM_ACTIVITIES, PROGRAM_STEPS, ProgramStep } from '../data/programData';
import { CutoutHeading, StickerCalendarIcon, WavyDivider } from './PosterPrimitives';

const STEP_ICONS: Record<ProgramStep['iconName'], React.ReactNode> = {
  LifeBuoy: <LifeBuoy className="h-5 w-5" />,
  Network: <Network className="h-5 w-5" />,
  Briefcase: <Briefcase className="h-5 w-5" />,
  ShieldCheck: <ShieldCheck className="h-5 w-5" />,
  UserCheck: <UserCheck className="h-5 w-5" />,
  Layers: <Layers className="h-5 w-5" />,
};

export const HowItWorksSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROGRAM_STEPS[activeIndex];
  const progressRatio = (activeIndex + 1) / PROGRAM_STEPS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROGRAM_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROGRAM_STEPS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="how-it-works" className="relative bg-[#F6F5F1] pt-10 pb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-block rounded-full bg-[#1E9E4A] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white border-2 border-[#2F2F2F]">
            How the Program Works
          </span>
          <CutoutHeading
            text="Connecting Freelancers to Opportunities and Support"
            sizeClass="text-[clamp(1.75rem,7vw,2.75rem)]"
          />
          <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#2F2F2F]/80">
            Explore each step of the six-part FREELANCE ACCESS cycle, backed by recurring monthly and quarterly activities at the Digital Innovation Hub.
          </p>
        </div>

        {/* Interactive 6-Step Sticker Timeline */}
        <div className="mt-10 min-w-0 max-w-full rounded-[28px] sm:rounded-[32px] border-[2.5px] border-[#2F2F2F] bg-white p-4 pr-5 pb-6 sm:p-8 shadow-[5px_5px_0_#2F2F2F] sm:shadow-[6px_6px_0_#2F2F2F]">
          {/* Animated Multicolor Progress Line */}
          <div className="mb-6">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-black uppercase tracking-wide text-[#2F2F2F]">
              <span>
                Step <span className="tabular-nums">{activeIndex + 1}</span> of{' '}
                <span className="tabular-nums">{PROGRAM_STEPS.length}</span>
              </span>
              <span className="rounded-full bg-[#FFC93C] border border-[#2F2F2F] px-3 py-0.5 text-[#2F2F2F]">
                {activeStep.pillar}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[#2F2F2F] bg-[#F6F5F1]">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-[#1F5FBF] via-[#1E9E4A] to-[#E0583A]"
                initial={false}
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Stepper Buttons: vertical list on mobile, 3-col on tablet, 6-col on desktop */}
          <div
            role="tablist"
            aria-label="Program workflow steps"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 pb-1 pr-1"
          >
            {PROGRAM_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex min-h-[44px] w-full min-w-0 flex-row sm:flex-col items-center gap-3 sm:gap-0 rounded-2xl border-[2.5px] border-[#2F2F2F] p-3 text-left sm:text-center transition-colors ${
                    isActive
                      ? 'bg-[#FBE7A6] shadow-[4px_4px_0_#2F2F2F]'
                      : 'bg-[#F6F5F1] hover:bg-white shadow-[2px_2px_0_#2F2F2F]'
                  }`}
                >
                  <StickerCalendarIcon
                    topColor={step.accentColor}
                    label={step.stepNumber}
                    sizeClass="h-11 w-11 sm:h-12 sm:w-12"
                  >
                    {STEP_ICONS[step.iconName]}
                  </StickerCalendarIcon>
                  <span className="min-w-0 flex-1 sm:flex-none sm:mt-2 font-display text-sm text-[#2F2F2F] leading-tight">
                    {step.pillar}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Active Step Detail Panel */}
          <div className="mt-6 min-w-0 max-w-full rounded-3xl border-2 border-[#2F2F2F] bg-[#F6F5F1] p-4 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 items-center gap-5 sm:gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-8 min-w-0 space-y-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <StickerCalendarIcon
                      topColor={activeStep.accentColor}
                      label={activeStep.stepNumber}
                      sizeClass="h-14 w-14"
                    >
                      {STEP_ICONS[activeStep.iconName]}
                    </StickerCalendarIcon>
                    <div className="min-w-0">
                      <span className="text-xs font-black uppercase tracking-wider text-[#1F5FBF] tabular-nums">
                        Stage {activeStep.stepNumber}
                      </span>
                      <h3 className="font-display text-xl sm:text-3xl text-[#2F2F2F] leading-tight break-words">
                        {activeStep.pillar}
                      </h3>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg font-bold leading-relaxed text-[#2F2F2F]">
                    {activeStep.description}
                  </p>
                </div>

                <div className="lg:col-span-4 w-full min-w-0 pr-[3px] pb-[3px]">
                  <div className="w-full rounded-2xl border-2 border-[#2F2F2F] bg-[#FBE7A6] p-4 sm:p-5 shadow-[3px_3px_0_#2F2F2F]">
                    <span className="inline-block rounded-full bg-[#2F2F2F] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                      In Practice
                    </span>
                    <p className="mt-2 text-sm font-bold leading-relaxed text-[#2F2F2F]">
                      {activeStep.deliverable}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Step Controls */}
            <div className="mt-6 grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:flex sm:items-center sm:justify-between border-t-2 border-dashed border-[#2F2F2F]/15 pt-5 pb-1">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex min-h-12 w-full sm:w-auto min-w-0 items-center justify-center gap-1.5 rounded-full border-2 border-[#2F2F2F] bg-white px-4 text-sm font-black uppercase text-[#2F2F2F] whitespace-nowrap transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-12 w-full sm:w-auto min-w-0 items-center justify-center gap-1.5 rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-4 text-sm font-black uppercase text-white whitespace-nowrap transition-transform hover:-translate-y-0.5 hover:bg-[#1F5FBF] active:scale-95"
              >
                <span>Next Step</span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Proposed Program Activities Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="mt-10 min-w-0 max-w-full rounded-[28px] sm:rounded-[32px] border-[2.5px] border-[#2F2F2F] bg-[#FBE7A6] p-4 pr-5 pb-6 sm:p-8 shadow-[5px_5px_0_#2F2F2F] sm:shadow-[6px_6px_0_#2F2F2F]"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md min-w-0 space-y-2">
              <span className="inline-block rounded-full bg-[#2F2F2F] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#FFC93C]">
                Program Cadence
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-[#2F2F2F]">
                Proposed Program Activities
              </h3>
              <p className="text-sm font-bold leading-relaxed text-[#2F2F2F]/80">
                Consistent touchpoints designed around real freelancer schedules and ongoing skill growth.
              </p>
            </div>

            <div className="grid flex-1 min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {PROGRAM_ACTIVITIES.map((activity, idx) => (
                <div
                  key={activity.title}
                  className="flex min-w-0 items-start gap-3 rounded-2xl border-2 border-[#2F2F2F] bg-white p-4 shadow-[3px_3px_0_#2F2F2F]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#2F2F2F] text-white"
                    style={{ backgroundColor: activity.accent }}
                  >
                    <CalendarCheck className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-black uppercase text-[#2F2F2F]/60 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-extrabold text-[#2F2F2F] leading-snug break-words">
                      {activity.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <WavyDivider fill="#EAF4FC" className="mt-16" />
    </section>
  );
};
