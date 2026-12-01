import React, { useState } from 'react';
import {
  Check,
  Compass,
  GraduationCap,
  Landmark,
  Monitor,
  PiggyBank,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROGRAM_SERVICES, ProgramService } from '../data/programData';
import { CutoutHeading, StickerCalendarIcon, WavyDivider } from './PosterPrimitives';
import { ResilientImage } from './ResilientImage';

const SERVICE_ICONS: Record<ProgramService['iconName'], React.ReactNode> = {
  Monitor: <Monitor className="h-5 w-5" />,
  GraduationCap: <GraduationCap className="h-5 w-5" />,
  Landmark: <Landmark className="h-5 w-5" />,
  PiggyBank: <PiggyBank className="h-5 w-5" />,
  Users: <Users className="h-5 w-5" />,
  Compass: <Compass className="h-5 w-5" />,
};

const ServiceTiltCard: React.FC<{
  service: ProgramService;
  index: number;
  onSelect: (service: ProgramService) => void;
}> = ({ service, index, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: index * 0.06 }}
      whileHover={{ y: -6, rotate: index % 2 === 0 ? -1 : 1 }}
      className="group flex min-w-0 flex-col overflow-hidden rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white shadow-[5px_5px_0_#2F2F2F] transition-shadow hover:shadow-[8px_8px_0_#2F2F2F]"
    >
      {/* Colored Top Accent Strip */}
      <div
        className="h-3 w-full border-b-[2.5px] border-[#2F2F2F]"
        style={{ backgroundColor: service.accentColor }}
      />

      {/* Photo Preview with Sticker Icon Overlapping Corner */}
      <div className="relative p-3 pb-0">
        <ResilientImage
          src={service.image.url}
          alt={service.image.alt}
          fallbackLabel={service.image.fallbackLabel}
          aspectClass="aspect-[16/9]"
          className="rounded-2xl border-2 border-[#2F2F2F]/15"
          imgClassName="group-hover:scale-105"
        />
        <div className="absolute -bottom-5 left-5 sm:left-6">
          <StickerCalendarIcon
            topColor={service.accentColor}
            label={service.number}
            sizeClass="h-14 w-14"
          >
            <div className="transition-transform duration-150 group-hover:scale-110">
              {SERVICE_ICONS[service.iconName]}
            </div>
          </StickerCalendarIcon>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 min-w-0 flex-col justify-between p-5 pt-8 sm:p-6 sm:pt-9">
        <div className="min-w-0">
          <h3 className="font-display text-xl text-[#2F2F2F] leading-snug break-words">
            {service.title}
          </h3>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-[#2F2F2F]/80">
            {service.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t-2 border-dashed border-[#2F2F2F]/15 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#2F2F2F]/65">
            {service.highlights.length} key features
          </span>
          <button
            type="button"
            onClick={() => onSelect(service)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2F2F2F] px-4 py-2 text-xs font-black uppercase tracking-wide text-white transition-transform duration-150 hover:bg-[#1F5FBF] active:scale-95 whitespace-nowrap"
          >
            View details →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const ServicesSection: React.FC = () => {
  const [activeService, setActiveService] = useState<ProgramService | null>(null);

  return (
    <section id="services" className="relative bg-[#F6F5F1] pt-10 pb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-block rounded-full bg-[#E0583A] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white border-2 border-[#2F2F2F]">
            Core Offerings
          </span>
          <CutoutHeading
            text="Program Services Built for Online Freelancers"
            sizeClass="text-[clamp(1.75rem,7vw,2.75rem)]"
          />
          <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#2F2F2F]/80">
            Six integrated services hosted and coordinated through the Naga City Digital Innovation Hub to support flexible schedules, continuous learning, and social protection.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 pb-2 pr-1">
          {PROGRAM_SERVICES.map((service, index) => (
            <ServiceTiltCard
              key={service.id}
              service={service}
              index={index}
              onSelect={setActiveService}
            />
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F2F2F]/55 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[32px] border-[3px] border-[#2F2F2F] bg-[#F6F5F1] shadow-[8px_8px_0_#2F2F2F]"
            >
              <div
                className="h-3 w-full border-b-2 border-[#2F2F2F]"
                style={{ backgroundColor: activeService.accentColor }}
              />
              <div className="relative p-3 pb-0">
                <ResilientImage
                  src={activeService.image.url}
                  alt={activeService.image.alt}
                  fallbackLabel={activeService.image.fallbackLabel}
                  aspectClass="aspect-[16/8]"
                  className="rounded-2xl border-2 border-[#2F2F2F]/15"
                  overlayScrim
                >
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    aria-label="Close service details"
                    className="absolute top-3 right-3 inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white text-[#2F2F2F] hover:bg-[#FFC93C] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="inline-block rounded-full bg-[#FFC93C] border border-[#2F2F2F] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#2F2F2F]">
                      Service {activeService.number}
                    </span>
                    <h3
                      id="service-modal-title"
                      className="mt-1 font-display text-xl sm:text-2xl text-white drop-shadow"
                    >
                      {activeService.title}
                    </h3>
                  </div>
                </ResilientImage>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-sm sm:text-base font-bold leading-relaxed text-[#2F2F2F]">
                  {activeService.description}
                </p>

                <div className="rounded-2xl border-2 border-[#2F2F2F] bg-[#FBE7A6] p-4">
                  <h4 className="mb-2 text-xs font-black uppercase tracking-wider text-[#2F2F2F]">
                    What This Covers
                  </h4>
                  <ul className="space-y-2">
                    {activeService.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm font-bold text-[#2F2F2F]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E9E4A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-6 py-2.5 text-xs font-black uppercase tracking-wide text-white hover:bg-[#1F5FBF] active:scale-95 transition-all whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <WavyDivider fill="#FFF6DC" className="mt-16" />
    </section>
  );
};
