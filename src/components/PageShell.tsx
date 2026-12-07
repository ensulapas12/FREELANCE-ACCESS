import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AppRouteMeta } from '../data/routesData';
import { CutoutHeading, WavyDivider } from './PosterPrimitives';

function setMetaTag(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Updates document.title and meta description, scrolls cleanly to top on page mount,
 * and moves accessibility focus to the page's primary h1 without scrolling.
 */
export function usePageMetadata(title: string, description: string): void {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);

    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.style.scrollBehavior = prevScrollBehavior;

    const rafId = window.requestAnimationFrame(() => {
      const h1 = document.querySelector<HTMLElement>('main h1');
      if (h1) {
        if (!h1.hasAttribute('tabindex')) {
          h1.setAttribute('tabindex', '-1');
        }
        h1.focus({ preventScroll: true });
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [title, description]);
}

export const BrandedLoader: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="flex min-h-[55vh] flex-1 items-center justify-center bg-[#F6F5F1] px-4 py-16"
  >
    <div className="inline-flex items-center gap-3 rounded-full border-2 border-[#2F2F2F] bg-white px-5 py-2.5 shadow-[4px_4px_0_#2F2F2F]">
      <img
        src="/favicon-32x32.png"
        alt=""
        width={24}
        height={24}
        className="h-6 w-6 rounded-md border border-[#2F2F2F]/25"
      />
      <span className="font-display text-base tracking-wide text-[#1F5FBF]">
        Loading...
      </span>
    </div>
  </div>
);

interface InnerPageLayoutProps {
  meta: AppRouteMeta;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const InnerPageLayout: React.FC<InnerPageLayoutProps> = ({
  meta,
  maxWidthClass = 'max-w-6xl',
  children,
}) => {
  usePageMetadata(meta.documentTitle, meta.description);

  return (
    <section className={`page-transition-enter relative flex-1 ${meta.bgClass} pt-5 sm:pt-10`}>
      <div className={`relative z-10 mx-auto ${maxWidthClass} px-4 sm:px-6`}>
        {/* Compact Breadcrumb + Page Title + Intro Line */}
        <nav aria-label="Breadcrumb" className="mb-2 sm:mb-3">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] md:text-xs font-extrabold text-[#2F2F2F]/75">
            <li>
              <Link
                to="/"
                className="inline-flex min-h-[32px] items-center hover:text-[#1F5FBF] hover:underline focus-visible:outline-2 focus-visible:outline-[#1F5FBF]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#2F2F2F]">
              {meta.pageTitle}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl space-y-2">
          <CutoutHeading
            as="h1"
            text={meta.pageTitle}
            sizeClass="text-[clamp(1.75rem,6.4vw,3rem)]"
          />
          <p className="text-base sm:text-lg font-bold leading-relaxed text-[#2F2F2F]/85">
            {meta.description}
          </p>
        </div>

        {/* Focused Page Content */}
        <div className="mt-5 sm:mt-8">{children}</div>

        {/* Bottom "Next" Card (page title only, no new text) */}
        <div className="mt-8 sm:mt-12">
          <Link
            to={meta.nextPath}
            className="group flex items-center justify-between gap-4 rounded-2xl sm:rounded-[24px] border-[2.5px] border-[#2F2F2F] bg-white px-4 py-3.5 sm:px-6 sm:py-5 shadow-[4px_4px_0_#2F2F2F] transition-transform duration-150 md:hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF]"
          >
            <div className="min-w-0 flex items-center gap-2.5 sm:gap-3">
              <span className="inline-flex shrink-0 items-center rounded-full border-2 border-[#2F2F2F] bg-[#FFC93C] px-2.5 sm:px-3 py-0.5 text-[12px] font-black uppercase tracking-wider text-[#2F2F2F]">
                Next
              </span>
              <span className="font-display text-lg sm:text-2xl text-[#2F2F2F] leading-tight truncate">
                {meta.nextTitle}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#1F5FBF] text-white shadow-[2px_2px_0_#2F2F2F] transition-all duration-150 md:group-hover:translate-x-0.5 md:group-hover:bg-[#1E9E4A]"
            >
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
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
