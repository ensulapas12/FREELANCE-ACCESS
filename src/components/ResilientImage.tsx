import React, { useEffect, useRef, useState } from 'react';
import { Laptop } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  fallbackBgColor?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  overlayScrim?: boolean;
  children?: React.ReactNode;
}

/**
 * ResilientImage
 * Reserves explicit aspect-ratio and width/height to prevent layout shift,
 * keeps a solid/pastel fallback background behind every photo box,
 * never hides the img element at opacity 0, and shows fallback UI only on load error.
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  fallbackBgColor = '#EAF4FC',
  width,
  height,
  loading = 'lazy',
  fetchPriority = 'auto',
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  overlayScrim = false,
  children,
}) => {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [src]);

  return (
    <div
      style={{ backgroundColor: fallbackBgColor }}
      className={`relative w-full overflow-hidden ${aspectClass} ${className}`}
    >
      {!hasError && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`absolute inset-0 h-full w-full object-cover opacity-100 ${imgClassName}`}
        />
      )}

      {hasError && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
          style={{ backgroundColor: fallbackBgColor }}
        >
          <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#2F2F2F] bg-white text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] mb-3">
            <Laptop className="h-6 w-6" />
          </div>
          <span className="relative z-10 text-[13px] md:text-xs font-extrabold tracking-wide text-[#2F2F2F]">
            {fallbackLabel}
          </span>
        </div>
      )}

      {overlayScrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F2F2F]/80 via-[#2F2F2F]/20 to-transparent"
        />
      )}

      {children}
    </div>
  );
};
