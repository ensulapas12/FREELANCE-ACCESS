import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

const LETTER_PALETTE = [
  '#1F5FBF', // Primary Blue
  '#1E9E4A', // Vibrant Green
  '#E0583A', // Warm Orange-Red
  '#E8655A', // Coral Red
  '#2F2F2F', // Charcoal
  '#1F5FBF',
  '#1E9E4A',
];

const ROTATIONS = [-3.5, 2.8, -2.2, 3.6, -1.8, 3.1, -3.2, 2.4];
const Y_OFFSETS = [-2, 2, -1, 3, -2, 1, -3, 2];

interface CutoutHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  sizeClass?: string;
  centered?: boolean;
}

/**
 * CutoutHeading
 * Renders chunky Lilita One display lettering styled like hand-cut paper
 * stickers—each letter in a festival palette color with subtle rotation,
 * offset drop shadow, bouncy spring reveal, and playful hover wobble.
 */
export const CutoutHeading: React.FC<CutoutHeadingProps> = ({
  text,
  as = 'h2',
  className = '',
  sizeClass = 'text-[clamp(1.75rem,7vw,2.75rem)]',
  centered = false,
}) => {
  const words = text.split(' ');
  const Tag = as;
  let globalIdx = 0;

  return (
    <Tag
      aria-label={text}
      className={`font-display leading-[1.08] tracking-tight flex flex-wrap max-w-full ${
        centered ? 'justify-center text-center' : 'justify-start text-left'
      } gap-x-[0.26em] gap-y-1 text-balance ${sizeClass} ${className}`}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-flex max-w-full items-baseline whitespace-nowrap">
          {word.split('').map((char, cIdx) => {
            const idx = globalIdx++;
            const color = LETTER_PALETTE[idx % LETTER_PALETTE.length];
            const rot = ROTATIONS[idx % ROTATIONS.length];
            const yOff = Y_OFFSETS[idx % Y_OFFSETS.length];

            return (
              <motion.span
                key={`${char}-${cIdx}-${idx}`}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.45, rotate: rot - 12, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, rotate: rot, y: yOff }}
                viewport={{ once: true, amount: 0.35 }}
                whileHover={{
                  scale: 1.14,
                  rotate: rot * -1.4,
                  y: yOff - 4,
                  transition: { type: 'spring', stiffness: 420, damping: 14 },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 18,
                  delay: Math.min(idx * 0.028, 0.55),
                }}
                style={{
                  color,
                  textShadow: '2px 3px 0px rgba(47, 47, 47, 0.22)',
                }}
                className="inline-block cursor-default select-none transition-transform"
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
};

interface StickerCalendarIconProps {
  topColor: string;
  label?: string;
  children: React.ReactNode;
  sizeClass?: string;
}

/**
 * StickerCalendarIcon
 * Calendar/sticker style rounded white block with thick charcoal outline,
 * colored top band, and bold number or icon inside.
 */
export const StickerCalendarIcon: React.FC<StickerCalendarIconProps> = ({
  topColor,
  label,
  children,
  sizeClass = 'h-14 w-14',
}) => {
  return (
    <div
      className={`relative flex ${sizeClass} shrink-0 flex-col overflow-hidden rounded-2xl border-[2.5px] border-[#2F2F2F] bg-white shadow-[3px_3px_0px_#2F2F2F]`}
    >
      <div
        className="flex h-4 w-full items-center justify-center border-b-2 border-[#2F2F2F] px-1"
        style={{ backgroundColor: topColor }}
      >
        {label ? (
          <span className="text-[9px] font-black uppercase tracking-wider text-white drop-shadow-[0_1px_0_rgba(0,0,0,0.45)]">
            {label}
          </span>
        ) : (
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-1 w-1 rounded-full bg-[#2F2F2F]/60" />
            <span className="h-1 w-1 rounded-full bg-[#2F2F2F]/60" />
          </div>
        )}
      </div>
      <div className="flex flex-1 items-center justify-center text-[#2F2F2F]">
        {children}
      </div>
    </div>
  );
};

interface WavyDividerProps {
  fill: string;
  flip?: boolean;
  className?: string;
}

/**
 * WavyDivider
 * Smooth organic SVG wave separator so sections transition playfully with
 * zero hard straight lines.
 */
export const WavyDivider: React.FC<WavyDividerProps> = ({
  fill,
  flip = false,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14"
      >
        <path
          d="M0,36 C210,74 420,4 720,38 C1020,72 1230,10 1440,34 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};

/**
 * Hero3DPrism
 * Original, chunky isometric 3D geometric play/arrow block crafted from flat
 * festival faces (coral, sunny yellow, green, sky blue, primary blue) with
 * thick extruded charcoal edges, gentle floating loop, mouse parallax, and
 * hover reaction.
 */
export const Hero3DPrism: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 18 });

  const rotateY = useTransform(smoothX, [-1, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [-1, 1], [10, -10]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex items-center justify-center select-none"
      aria-hidden="true"
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        whileHover={{ scale: 1.05, rotate: 2 }}
        className="relative cursor-pointer"
      >
        <svg
          viewBox="0 0 380 330"
          className="h-auto w-full max-w-[15.5rem] sm:max-w-[20rem] lg:max-w-[24rem] drop-shadow-[0_18px_28px_rgba(47,47,47,0.16)]"
          fill="none"
        >
          {/* Floating Orbiting Accent Chips */}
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

          {/* Isometric Extruded Back/Side Faces of Play-Prism */}
          {/* Top-right extruded bevel (Sunny Yellow) */}
          <polygon
            points="108,52 142,32 308,142 274,162"
            fill="#FFC93C"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Bottom-right extruded side (Vibrant Green) */}
          <polygon
            points="274,162 308,142 308,176 142,286 108,266"
            fill="#1E9E4A"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Left extruded spine (Primary Blue) */}
          <polygon
            points="78,70 108,52 108,266 78,248"
            fill="#1F5FBF"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Main Front Geometric Play Triangle Face (Coral Red) */}
          <polygon
            points="108,52 274,162 108,266"
            fill="#E8655A"
            stroke="#2F2F2F"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Overlapping Geometric Accent Ribbon / Cutout Step (Sky Blue & Cream) */}
          <polygon
            points="132,114 218,162 132,208"
            fill="#8AD3F4"
            stroke="#2F2F2F"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <circle cx="158" cy="161" r="16" fill="#FBE7A6" stroke="#2F2F2F" strokeWidth="4" />

          {/* Secondary Lower Chunky Isometric Block (Warm Orange-Red) */}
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
