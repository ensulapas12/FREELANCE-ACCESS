import React from 'react';
import { Building2, CheckCircle2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_CONTENT, HUB_CONTENT } from '../data/programData';
import { CutoutHeading, WavyDivider } from './PosterPrimitives';
import { ResilientImage } from './ResilientImage';

export const AboutAndHubSection: React.FC = () => {
  return (
    <>
      {/* SECTION 3: What is FREELANCE ACCESS? (Soft Sky Pastel Canvas) */}
      <section id="about" className="relative bg-[#EAF4FC] pt-10 pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Left: Program Story & Challenges Addressed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="lg:col-span-7 flex flex-col justify-between space-y-7"
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#2F2F2F] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
                  {ABOUT_CONTENT.kicker}
                </span>

                <CutoutHeading
                  text={ABOUT_CONTENT.heading}
                  sizeClass="text-[clamp(1.75rem,7vw,2.75rem)]"
                />

                {/* Cream Yellow Highlight Panel */}
                <div className="min-w-0 rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-[#FBE7A6] p-5 sm:p-6 shadow-[5px_5px_0_#2F2F2F] space-y-3">
                  <p className="text-base sm:text-lg font-extrabold leading-relaxed text-[#2F2F2F]">
                    {ABOUT_CONTENT.lead}
                  </p>
                  <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#2F2F2F]/85">
                    {ABOUT_CONTENT.body}
                  </p>
                </div>
              </div>

              {/* Challenges Addressed Grid */}
              <div>
                <h3 className="mb-3.5 font-display text-lg text-[#2F2F2F]">
                  Core Freelancing Challenges Addressed
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {ABOUT_CONTENT.challengesAddressed.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: idx * 0.06 }}
                      whileHover={{ y: -3, rotate: idx % 2 === 0 ? -0.7 : 0.7 }}
                      className="overflow-hidden rounded-3xl border-[2.5px] border-[#2F2F2F] bg-white shadow-[4px_4px_0_#2F2F2F]"
                    >
                      <div
                        className="h-2.5 w-full border-b-2 border-[#2F2F2F]"
                        style={{ backgroundColor: item.accentColor }}
                      />
                      <div className="p-5">
                        <div className="font-display text-lg text-[#2F2F2F]">
                          {item.title}
                        </div>
                        <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#2F2F2F]/80">
                          {item.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Freelancer Photo Polaroid + Unified Support Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="lg:col-span-5 flex flex-col gap-6"
            >
              <div className="group flex flex-1 w-full min-w-0 flex-col overflow-hidden rounded-[32px] border-[6px] border-white bg-white p-2.5 shadow-[0_14px_32px_rgba(47,47,47,0.12)] outline outline-2 outline-[#2F2F2F]/20">
                <ResilientImage
                  src={ABOUT_CONTENT.photo.url}
                  alt={ABOUT_CONTENT.photo.alt}
                  fallbackLabel={ABOUT_CONTENT.photo.fallbackLabel}
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[340px]"
                  className="w-full rounded-3xl"
                  imgClassName="object-[55%_25%] group-hover:scale-105"
                  overlayScrim
                >
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="inline-block rounded-full bg-[#FFC93C] px-3 py-0.5 text-[11px] font-black uppercase text-[#2F2F2F] border border-[#2F2F2F]">
                      Naga City Digital Workforce
                    </span>
                    <p className="mt-1.5 font-display text-base sm:text-lg text-white leading-snug drop-shadow">
                      Structured support for sustainable digital careers
                    </p>
                  </div>
                </ResilientImage>
              </div>

              {/* Bright Pastel Support Model Card */}
              <div className="min-w-0 rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-[#FFC93C] p-5 shadow-[5px_5px_0_#2F2F2F]">
                <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <span className="inline-block rounded-full bg-[#2F2F2F] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                      Unified Support Model
                    </span>
                    <p className="font-display text-base sm:text-lg text-[#2F2F2F] break-words">
                      Digital · Financial · Civic · Peer Community
                    </p>
                  </div>
                  <svg
                    width="88"
                    height="56"
                    viewBox="0 0 88 56"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <rect x="4" y="8" width="24" height="16" rx="5" fill="#1F5FBF" stroke="#2F2F2F" strokeWidth="2.5" />
                    <rect x="60" y="8" width="24" height="16" rx="5" fill="#E8655A" stroke="#2F2F2F" strokeWidth="2.5" />
                    <rect x="4" y="34" width="24" height="16" rx="5" fill="#1E9E4A" stroke="#2F2F2F" strokeWidth="2.5" />
                    <rect x="60" y="34" width="24" height="16" rx="5" fill="#8AD3F4" stroke="#2F2F2F" strokeWidth="2.5" />
                    <path d="M28 16 L44 28 M60 16 L44 28 M28 42 L44 28 M60 42 L44 28" stroke="#2F2F2F" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="44" cy="28" r="7" fill="#FFFFFF" stroke="#2F2F2F" strokeWidth="2.5" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <WavyDivider fill="#E9F7EF" className="mt-14" />
      </section>

      {/* SECTION 4: Naga City Digital Innovation Hub (Soft Mint Pastel Canvas) */}
      <section className="relative bg-[#E9F7EF] pt-8 pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left: User's Real Digital Innovation Hub Photo + Training Collage */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="lg:col-span-6"
            >
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 group rounded-[30px] border-[2.5px] border-[#2F2F2F] bg-white p-3 shadow-[6px_6px_0_#2F2F2F]">
                  <ResilientImage
                    src={HUB_CONTENT.photo.url}
                    alt={HUB_CONTENT.photo.alt}
                    fallbackLabel={HUB_CONTENT.photo.fallbackLabel}
                    aspectClass="aspect-[3/2]"
                    className="rounded-2xl border border-[#2F2F2F]/15"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-3.5 pb-1">
                    <div>
                      <span className="inline-block rounded-full bg-[#1F5FBF] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                        Coordinating Center
                      </span>
                      <p className="mt-1 font-display text-base sm:text-lg text-[#2F2F2F]">
                        Naga City Digital Innovation Hub
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#2F2F2F] bg-[#FBE7A6] px-3 py-1 text-xs font-extrabold text-[#2F2F2F] shrink-0">
                      <MapPin className="h-3.5 w-3.5 text-[#E0583A]" />
                      JMR Coliseum, Naga City
                    </span>
                  </div>
                </div>

                <div className="col-span-12 sm:col-span-7 group rounded-[26px] border-[2.5px] border-[#2F2F2F] bg-white p-2.5 shadow-[4px_4px_0_#2F2F2F]">
                  <ResilientImage
                    src={HUB_CONTENT.secondaryPhoto.url}
                    alt={HUB_CONTENT.secondaryPhoto.alt}
                    fallbackLabel={HUB_CONTENT.secondaryPhoto.fallbackLabel}
                    aspectClass="aspect-[16/9]"
                    className="rounded-2xl"
                    imgClassName="group-hover:scale-105"
                    overlayScrim
                  >
                    <div className="absolute inset-x-0 bottom-0 p-3.5">
                      <p className="font-display text-sm text-white">
                        Workshops, Mentoring &amp; Seminars
                      </p>
                    </div>
                  </ResilientImage>
                </div>

                <div className="col-span-12 sm:col-span-5 flex flex-col justify-center rounded-[26px] border-[2.5px] border-[#2F2F2F] bg-[#8AD3F4] p-5 shadow-[4px_4px_0_#2F2F2F]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#2F2F2F] bg-white text-[#1F5FBF] mb-2.5">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <p className="font-display text-base text-[#2F2F2F] leading-snug">
                    Public-Private Hub Synergy
                  </p>
                  <p className="mt-1 text-xs font-bold leading-relaxed text-[#2F2F2F]/85">
                    Connecting freelancers with local institutions, government desks, and private-sector partners.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Implementing Partner Copy */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[#1E9E4A] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white border-2 border-[#2F2F2F]">
                  {HUB_CONTENT.kicker}
                </span>
                <CutoutHeading
                  text={HUB_CONTENT.heading}
                  sizeClass="text-[clamp(1.75rem,7vw,2.75rem)]"
                />
              </div>

              <div className="min-w-0 rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white p-5 sm:p-6 shadow-[5px_5px_0_#2F2F2F]">
                <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#2F2F2F]">
                  {HUB_CONTENT.description}
                </p>

                <ul className="mt-5 space-y-3 pt-4 border-t-2 border-dashed border-[#2F2F2F]/15">
                  {HUB_CONTENT.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E9E4A]" />
                      <span className="text-sm sm:text-base font-bold text-[#2F2F2F]">
                        {cap}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        <WavyDivider fill="#F6F5F1" className="mt-14" />
      </section>
    </>
  );
};
