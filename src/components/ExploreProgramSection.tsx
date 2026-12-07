import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Handshake,
  Laptop,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EXPLORE_TILES } from '../data/routesData';
import { CutoutHeading, WavyDivider, useDesktopMotion } from './PosterPrimitives';

const TILE_ICONS = {
  ShieldCheck: <ShieldCheck className="h-5 w-5 md:h-6 md:w-6" />,
  Laptop: <Laptop className="h-5 w-5 md:h-6 md:w-6" />,
  Handshake: <Handshake className="h-5 w-5 md:h-6 md:w-6" />,
  Compass: <Compass className="h-5 w-5 md:h-6 md:w-6" />,
  Users: <Users className="h-5 w-5 md:h-6 md:w-6" />,
  MapPin: <MapPin className="h-5 w-5 md:h-6 md:w-6" />,
};

export const ExploreProgramSection: React.FC = () => {
  const desktopMotion = useDesktopMotion();

  return (
    <section
      aria-labelledby="explore-program-heading"
      className="relative bg-[#EAF4FC] pt-6 sm:pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div id="explore-program-heading" className="max-w-2xl">
          <CutoutHeading
            text="Explore the Program"
            sizeClass="text-[clamp(1.6rem,6.2vw,2.75rem)]"
          />
        </div>

        {/* 6 Sticker Tiles: 1 col compact (~88px) on mobile, 2 cols on tablet, 3 cols (Protection & Support spanning 2) on desktop */}
        <div className="mt-4 sm:mt-7 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {EXPLORE_TILES.map((tile, idx) => (
            <motion.div
              key={tile.path}
              initial={false}
              whileInView={desktopMotion ? { y: [10, 0], scale: [0.97, 1] } : undefined}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 22,
                delay: desktopMotion ? idx * 0.045 : 0,
              }}
              whileHover={desktopMotion ? { y: -5 } : undefined}
              className={tile.featured ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <Link
                to={tile.path}
                className="group desktop-card-tilt flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-[24px] border-[2.5px] border-[#2F2F2F] bg-white shadow-[4px_4px_0_#2F2F2F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF]"
              >
                {/* Colored Top Bar */}
                <div
                  className="h-1.5 md:h-2.5 w-full shrink-0 border-b-2 border-[#2F2F2F]"
                  style={{ backgroundColor: tile.accentColor }}
                />

                {/* Compact horizontal tile on mobile (~88px); spacious vertical sticker card on tablet/desktop */}
                <div className="flex flex-1 items-center gap-3 p-3.5 md:flex-col md:items-stretch md:justify-between md:gap-4 md:p-5">
                  <div className="flex min-w-0 flex-1 items-center gap-3 md:flex-col md:items-start md:gap-3">
                    <div className="flex shrink-0 items-center gap-2.5 md:w-full md:justify-between">
                      <div
                        className="flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-xl md:rounded-2xl border-2 border-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F]"
                        style={{
                          backgroundColor: tile.iconBgColor,
                          color: tile.iconColor,
                        }}
                      >
                        {TILE_ICONS[tile.iconName]}
                      </div>

                      {tile.featured && (
                        <span className="hidden md:inline-flex items-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] px-3 py-0.5 text-xs font-black uppercase tracking-wider text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F]">
                          Start here
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5 md:space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg md:text-xl text-[#2F2F2F] leading-snug">
                          {tile.title}
                        </h2>
                        {tile.featured && (
                          <span className="md:hidden inline-flex items-center rounded-full border border-[#2F2F2F] bg-[#FFC93C] px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-[#2F2F2F]">
                            Start here
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] md:text-[15px] font-semibold leading-snug md:leading-relaxed text-[#2F2F2F]/80 line-clamp-1 md:line-clamp-none">
                        {tile.intro}
                      </p>
                    </div>
                  </div>

                  {/* Open Action Arrow */}
                  <div className="flex shrink-0 items-center justify-end md:border-t md:border-[#2F2F2F]/15 md:pt-3 md:justify-between">
                    <span className="hidden md:inline text-xs font-black uppercase tracking-wider text-[#2F2F2F]">
                      Open
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-1 rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] px-2.5 py-1 md:px-3 md:py-1 text-[12px] font-black uppercase tracking-wider text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] transition-transform duration-150 md:group-hover:translate-x-0.5"
                    >
                      <span className="md:hidden">Open</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <WavyDivider
        fill="#FFF6DC"
        gradientColors={['#FFF6DC', '#F6F5F1', '#E6F6EC']}
        className="mt-8 sm:mt-12"
      />
    </section>
  );
};
