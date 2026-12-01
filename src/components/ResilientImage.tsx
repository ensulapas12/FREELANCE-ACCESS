import React, { useState } from 'react';
import { Laptop, Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  overlayScrim?: boolean;
  children?: React.ReactNode;
}

/**
 * ResilientImage
 * Renders photos with referrerPolicy="no-referrer" and an automatic bright
 * festival pastel + vector fallback if an external photo fails to load.
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  overlayScrim = false,
  children,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#FBE7A6] via-[#E8F4FD] to-[#DFF5E8] ${aspectClass} ${className}`}
    >
      {!hasError && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {/* Bright festival fallback layer */}
      {(hasError || !isLoaded) && (
        <div
          aria-hidden={!hasError}
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FBE7A6] via-[#E8F4FD] to-[#D6F3E2]"
        >
          <svg
            className="absolute inset-0 h-full w-full opacity-35"
            viewBox="0 0 400 300"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="330" cy="60" r="78" stroke="#1F5FBF" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="70" cy="240" r="60" stroke="#1E9E4A" strokeWidth="2" />
            <path d="M0 180 Q 150 120 400 200" stroke="#E0583A" strokeWidth="1.5" strokeOpacity="0.4" />
          </svg>
          <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#2F2F2F] bg-white text-[#2F2F2F] shadow-[2px_2px_0_#2F2F2F] mb-3">
            {hasError ? <Laptop className="h-6 w-6" /> : <Sparkles className="h-5 w-5" />}
          </div>
          <span className="relative z-10 text-xs font-extrabold tracking-wide text-[#2F2F2F]">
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
