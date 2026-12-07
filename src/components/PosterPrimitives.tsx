import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';

const LETTER_PALETTE = [
  '#1F5FBF', // Primary Blue
  '#1E9E4A', // Vibrant Green
  '#E0583A', // Warm Orange-Red
  '#E8655A', // Coral Red
  '#2F2F2F', // Charcoal
  '#1F5FBF',
  '#1E9E4A',
];

const ROTATIONS = [-3.2, 2.6, -2.0, 3.2, -1.6, 2.8, -2.8, 2.2];
const Y_OFFSETS = [-2, 2, -1, 3, -2, 1, -3, 2];

/**
 * Returns true only on desktop devices with fine pointer hover and no reduced-motion preference.
 * Ensures mobile and touch devices stay free of parallax, tilt, and heavy motion.
 */
export const useDesktopMotion = (): boolean => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const desktopQuery = window.matchMedia(
      '(min-width: 768px) and (hover: hover) and (pointer: fine)'
    );
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setEnabled(desktopQuery.matches && !motionQuery.matches);
    };
    update();

    desktopQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      desktopQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return enabled;
};

interface CutoutHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  sizeClass?: string;
  centered?: boolean;
}

/**
 * CutoutHeading
 * Multicolor Lilita One cut-out letters.
 * On mobile (<768px): uses a single simple fade+slide reveal and balanced wrapping.
 * On desktop: pops in letter-by-letter once with fine-pointer hover wobble.
 */
export const CutoutHeading: React.FC<CutoutHeadingProps> = ({
  text,
  as = 'h2',
  className = '',
  sizeClass = 'text-[clamp(1.6rem,6.2vw,2.75rem)]',
  centered = false,
}) => {
  const words = text.split(' ');
  const Tag = as;
  const desktopMotion = useDesktopMotion();
  const headingRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(headingRef, { once: true, amount: 0.15 });
  let globalIdx = 0;

  return (
    <div ref={headingRef}>
      <Tag
        aria-label={text}
        tabIndex={as === 'h1' ? -1 : undefined}
        className={`font-display leading-[1.08] tracking-tight flex flex-wrap max-w-full focus:outline-none ${
          centered ? 'justify-center text-center' : 'justify-start text-left'
        } gap-x-[0.26em] gap-y-1 text-balance ${sizeClass} ${className}`}
      >
        {words.map((word, wIdx) => (
          <span
            key={`${word}-${wIdx}`}
            className="inline-flex max-w-full items-baseline flex-wrap md:flex-nowrap"
          >
            {word.split('').map((char, cIdx) => {
              const idx = globalIdx++;
              const color = LETTER_PALETTE[idx % LETTER_PALETTE.length];
              const rot = ROTATIONS[idx % ROTATIONS.length];
              const yOff = Y_OFFSETS[idx % Y_OFFSETS.length];

              if (!desktopMotion) {
                return (
                  <span
                    key={`${char}-${cIdx}-${idx}`}
                    aria-hidden="true"
                    style={{
                      color,
                      textShadow: '2px 2px 0px rgba(47, 47, 47, 0.18)',
                    }}
                    className="inline-block select-none"
                  >
                    {char}
                  </span>
                );
              }

              return (
                <motion.span
                  key={`${char}-${cIdx}-${idx}`}
                  aria-hidden="true"
                  initial={false}
                  animate={
                    inView
                      ? {
                          scale: [0.78, 1],
                          rotate: [rot - 6, rot],
                          y: [yOff + 10, yOff],
                        }
                      : {
                          scale: 1,
                          rotate: rot,
                          y: yOff,
                        }
                  }
                  whileHover={{
                    scale: 1.12,
                    rotate: rot * -1.35,
                    y: yOff - 4,
                    transition: { duration: 0.18 },
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 20,
                    delay: inView ? Math.min(idx * 0.018, 0.34) : 0,
                  }}
                  style={{
                    color,
                    textShadow: '2px 3px 0px rgba(47, 47, 47, 0.2)',
                  }}
                  className="inline-block cursor-default select-none"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </Tag>
    </div>
  );
};

interface WavyDividerProps {
  fill: string;
  flip?: boolean;
  className?: string;
  gradientColors?: [string, string, string];
}

/**
 * WavyDivider
 * Organic SVG wave separator between alternating pastel section bands.
 */
export const WavyDivider: React.FC<WavyDividerProps> = ({
  fill,
  flip = false,
  className = '',
  gradientColors,
}) => {
  const gradientId = React.useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-12"
      >
        {gradientColors && (
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={gradientColors[0]} />
              <stop offset="50%" stopColor={gradientColors[1]} />
              <stop offset="100%" stopColor={gradientColors[2]} />
            </linearGradient>
          </defs>
        )}
        <path
          d="M0,34 C220,70 430,4 720,36 C1010,68 1220,8 1440,32 L1440,68 L0,68 Z"
          fill={gradientColors ? `url(#${gradientId})` : fill}
        />
      </svg>
    </div>
  );
};

/**
 * Hero3DPrism
 * Isometric 3D geometric play-prism (coral, yellow, green, blue faces with thick
 * charcoal outlines), floating gently ONLY while in viewport on desktop,
 * with rAF-throttled subtle mouse parallax on fine-pointer desktop devices only.
 */
export const Hero3DPrism: React.FC = () => {
  const desktopMotion = useDesktopMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { amount: 0.1 });
  const rafRef = useRef<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(smoothX, [-1, 1], [-5, 5]);
  const rotateX = useTransform(smoothY, [-1, 1], [5, -5]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!desktopMotion || !inView) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    });
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex items-center justify-center select-none"
      aria-hidden="true"
    >
      <motion.div
        animate={desktopMotion && inView ? { y: [0, -8, 0] } : { y: 0 }}
        transition={
          desktopMotion && inView
            ? { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.2 }
        }
        style={
          desktopMotion
            ? { rotateX, rotateY, transformPerspective: 900 }
            : undefined
        }
        whileHover={desktopMotion ? { scale: 1.03, rotate: 1.2 } : undefined}
        className="relative"
      >
        <svg
          viewBox="0 0 380 330"
          className="h-auto w-full max-w-[10.5rem] sm:max-w-[18.5rem] lg:max-w-[21rem]"
          fill="none"
        >
          {/* Floating Orbiting Accent Chips (circle, square, triangle) */}
          <circle cx="48" cy="76" r="14" fill="#FFC93C" stroke="#2F2F2F" strokeWidth="4" />
          <rect
            x="306"
            y="46"
            width="24"
            height="24"
            rx="6"
            transform="rotate(18 306 46)"
            fill="#8AD3F4"
            stroke="#2F2F2F"
            strokeWidth="4"
          />
          <polygon
            points="334,232 356,266 314,266"
            fill="#1E9E4A"
            stroke="#2F2F2F"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Isometric Extruded Faces */}
          <polygon
            points="108,52 142,32 308,142 274,162"
            fill="#FFC93C"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon
            points="274,162 308,142 308,176 142,286 108,266"
            fill="#1E9E4A"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon
            points="78,70 108,52 108,266 78,248"
            fill="#1F5FBF"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Front Play Triangle Face (Coral Red) */}
          <polygon
            points="108,52 274,162 108,266"
            fill="#E8655A"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Inner Sky Triangle + Cream Dot */}
          <polygon
            points="132,114 218,162 132,208"
            fill="#8AD3F4"
            stroke="#2F2F2F"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <circle cx="158" cy="161" r="16" fill="#FBE7A6" stroke="#2F2F2F" strokeWidth="4" />

          {/* Lower Chunky Isometric Block */}
          <g transform="translate(22, 18)">
            <polygon
              points="188,214 238,186 286,214 236,242"
              fill="#FBE7A6"
              stroke="#2F2F2F"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <polygon
              points="188,214 236,242 236,276 188,248"
              fill="#E0583A"
              stroke="#2F2F2F"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <polygon
              points="236,242 286,214 286,248 236,276"
              fill="#1F5FBF"
              stroke="#2F2F2F"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
};
