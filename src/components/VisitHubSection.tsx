import React, { useEffect, useRef, useState } from 'react';
import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { HUB_DETAILS } from '../data/programData';
import { ConfettiCanvas } from './ConfettiCanvas';
import { CutoutHeading, WavyDivider } from './PosterPrimitives';
import { ResilientImage } from './ResilientImage';

export const VisitHubSection: React.FC = () => {
  const [mapStatus, setMapStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });

  useEffect(() => {
    if (mapStatus !== 'loading') return;
    const timer = window.setTimeout(() => {
      setMapStatus((prev) => (prev === 'loading' ? 'error' : prev));
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [mapStatus]);

  return (
    <section
      id="visit-the-hub"
      ref={sectionRef}
      className="cv-section relative scroll-mt-24 bg-[#E9F7EF] pt-8 sm:pt-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-2">
          <span className="inline-flex items-center rounded-md border-2 border-[#2F2F2F] bg-[#FFC93C] px-3 py-1 text-[13px] md:text-xs font-black uppercase tracking-wider text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F]">
            {HUB_DETAILS.kicker}
          </span>
          <CutoutHeading
            text={HUB_DETAILS.name}
            sizeClass="text-[clamp(1.6rem,6.2vw,2.75rem)]"
          />
          <div>
            <p
              className={`text-base font-semibold leading-relaxed text-[#2F2F2F]/85 ${
                expandedDesc ? '' : 'line-clamp-3 md:line-clamp-none'
              }`}
            >
              {HUB_DETAILS.description}
            </p>
            <button
              type="button"
              onClick={() => setExpandedDesc((prev) => !prev)}
              aria-expanded={expandedDesc}
              className="md:hidden inline-flex min-h-[44px] items-center text-sm font-extrabold text-[#1F5FBF] underline decoration-2 underline-offset-4 hover:text-[#1E9E4A]"
            >
              {expandedDesc ? 'Read less' : 'Read more'}
            </button>
          </div>
        </div>

        {/* Single Unified Hub Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.3 }}
          className="mt-4 sm:mt-7 overflow-hidden rounded-[24px] sm:rounded-[28px] border-[2.5px] border-[#2F2F2F] bg-white p-4 sm:p-6 shadow-[4px_4px_0_#2F2F2F] md:shadow-[6px_6px_0_#2F2F2F]"
        >
          {/* Mobile flows: Photo + Address/Hours -> Map (220px) -> Full-width Register CTA; Desktop: Left column (Photo+Address+CTA), Right column (Map) */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 items-start">
            {/* Photo + Address + Hours */}
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 min-w-0 space-y-4">
              <div className="md:-rotate-1 rounded-[20px] sm:rounded-[22px] border-[4px] md:border-[5px] border-white bg-white p-1 shadow-[4px_4px_0_#2F2F2F] md:shadow-[5px_5px_0_#2F2F2F] outline outline-2 outline-[#2F2F2F]">
                <ResilientImage
                  src={HUB_DETAILS.photo.url}
                  alt={HUB_DETAILS.photo.alt}
                  fallbackLabel={HUB_DETAILS.photo.fallbackLabel}
                  width={HUB_DETAILS.photo.width}
                  height={HUB_DETAILS.photo.height}
                  loading="lazy"
                  aspectClass="aspect-[16/10] md:aspect-[3/2]"
                  className="rounded-xl sm:rounded-2xl"
                >
                  {/* WE ARE OPEN badge cleanly inset inside photo corner with margin */}
                  <span
                    className={`md:animate-gentle-pulse ${
                      inView ? '' : 'anim-paused'
                    } absolute top-2.5 right-2.5 z-10 inline-flex items-center rounded-full border-2 border-[#2F2F2F] bg-[#1E9E4A] px-3 py-1 text-[13px] md:text-xs font-black uppercase tracking-wider text-white shadow-[2px_2px_0_#2F2F2F]`}
                  >
                    WE ARE OPEN
                  </span>
                </ResilientImage>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-2.5 text-base font-bold text-[#2F2F2F]">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#E0583A]" />
                  <span className="min-w-0 flex-1">{HUB_DETAILS.address}</span>
                </div>

                <div className="flex items-start gap-2.5 text-base font-bold text-[#2F2F2F]">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#1E9E4A]" />
                  <span className="min-w-0 flex-1">{HUB_DETAILS.hours}</span>
                </div>
              </div>
            </div>

            {/* Map (220px tall on mobile, placed before CTA on mobile; right column spanning rows on desktop) */}
            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 min-w-0">
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#2F2F2F] bg-[#EAF4FC]">
                {mapStatus === 'error' ? (
                  <div className="flex h-[220px] sm:h-80 lg:h-[340px] flex-col items-center justify-center gap-3 p-4 sm:p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] text-[#2F2F2F]">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-lg text-[#2F2F2F]">
                        JMR Coliseum, Naga City
                      </p>
                      <p className="text-sm font-semibold text-[#2F2F2F]/75">
                        {HUB_DETAILS.address}
                      </p>
                    </div>
                    <a
                      href={HUB_DETAILS.mapsExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] md:min-h-[44px] w-full md:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1F5FBF] px-5 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#2F2F2F] hover:bg-[#1E9E4A] whitespace-nowrap"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                ) : (
                  <>
                    {mapStatus === 'loading' && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#EAF4FC] text-sm font-bold text-[#2F2F2F]/70">
                        Loading map…
                      </div>
                    )}
                    <iframe
                      title="Map of Jesse M. Robredo Coliseum, Naga City"
                      src={HUB_DETAILS.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => setMapStatus('loaded')}
                      onError={() => setMapStatus('error')}
                      className="block h-[220px] sm:h-80 lg:h-[340px] w-full border-0"
                    />
                  </>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-[#2F2F2F]/80">
                <span className="inline-flex min-h-[44px] items-center flex-wrap gap-1">
                  <span>Register online via</span>
                  <a
                    href={HUB_DETAILS.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center underline decoration-2 text-[#1F5FBF] hover:text-[#1E9E4A]"
                  >
                    {HUB_DETAILS.registerDisplayUrl}
                  </a>
                </span>
                <a
                  href={HUB_DETAILS.mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-extrabold text-[#1F5FBF] underline decoration-2 hover:text-[#1E9E4A]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* Full-Width Register at the Hub CTA (at bottom on mobile, below hours on desktop) */}
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 min-w-0">
              <div className="relative inline-flex w-full md:w-auto items-center justify-center">
                <ConfettiCanvas burstKey={burstKey} particleCount={32} />
                <a
                  href={HUB_DETAILS.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setBurstKey((prev) => prev + 1)}
                  className={`md:animate-gentle-pulse ${
                    inView ? '' : 'anim-paused'
                  } relative z-10 inline-flex min-h-[48px] md:min-h-[44px] w-full md:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#2F2F2F] bg-[#1F5FBF] px-7 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#2F2F2F] transition-transform duration-150 hover:bg-[#1E9E4A] active:scale-[0.96] whitespace-nowrap`}
                >
                  <span>Register at the Hub</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <WavyDivider
        fill="#FFF6DC"
        gradientColors={['#FFF6DC', '#F6F5F1', '#E6F6EC']}
        className="mt-8 sm:mt-12"
      />
    </section>
  );
};
