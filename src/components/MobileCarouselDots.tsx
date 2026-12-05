import React, { useCallback, useRef, useState } from 'react';

export function useSwipeCarousel(total: number) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rafRef = useRef<number | null>(null);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const container = scrollRef.current;
      if (!container || total <= 1) return;

      const children = Array.from(container.children) as HTMLElement[];
      if (children.length === 0) return;

      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(childCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    });
  }, [total]);

  const scrollToIndex = useCallback((idx: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const child = container.children[idx] as HTMLElement | undefined;
    if (!child) return;

    const targetLeft =
      child.offsetLeft - (container.clientWidth - child.offsetWidth) / 2;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduced ? 'auto' : 'smooth',
    });
    setActiveIndex(idx);
  }, []);

  return { scrollRef, activeIndex, handleScroll, scrollToIndex };
}

interface MobileCarouselDotsProps {
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  label: string;
}

export const MobileCarouselDots: React.FC<MobileCarouselDotsProps> = ({
  total,
  activeIndex,
  onSelect,
  label,
}) => (
  <div
    role="tablist"
    aria-label={label}
    className="mt-2 flex items-center justify-center gap-1 md:hidden"
  >
    {Array.from({ length: total }, (_, idx) => {
      const isActive = idx === activeIndex;
      return (
        <button
          key={idx}
          type="button"
          role="tab"
          aria-selected={isActive}
          aria-label={`Slide ${idx + 1} of ${total}`}
          onClick={() => onSelect(idx)}
          className="inline-flex h-11 min-w-[28px] items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-[#1F5FBF]"
        >
          <span
            aria-hidden="true"
            className={`block h-2.5 rounded-full border border-[#2F2F2F] transition-transform duration-150 ${
              isActive
                ? 'w-6 bg-[#1F5FBF]'
                : 'w-2.5 bg-white hover:bg-[#FFC93C]'
            }`}
          />
        </button>
      );
    })}
  </div>
);
