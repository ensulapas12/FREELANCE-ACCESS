import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_META } from '../data/programData';
import { getNavbarClearance, scrollToSectionId } from '../utils/scrollNavigation';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'protection-support', label: 'Protection & Support', href: '#protection-support' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'partners', label: 'Partners', href: '#partners' },
  { id: 'visit-the-hub', label: 'Visit the Hub', href: '#visit-the-hub' },
];

const OBSERVED_SECTION_IDS = [
  'protection-support',
  'services',
  'partners',
  'how-it-works',
  'join',
  'visit-the-hub',
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  // IntersectionObserver scroll-spy with rootMargin matching sticky navbar height
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const navH = getNavbarClearance();
    const visibleSet = new Set<string>();

    const updateActive = () => {
      if (window.scrollY < 100) {
        setActiveId('');
        return;
      }
      // Highlight matching navbar link for the topmost visible observed section
      for (const id of OBSERVED_SECTION_IDS) {
        if (visibleSet.has(id)) {
          if (NAV_ITEMS.some((n) => n.id === id)) {
            setActiveId(id);
          } else if (id === 'how-it-works' || id === 'join') {
            setActiveId('partners');
          }
          return;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        }
        updateActive();
      },
      {
        rootMargin: `-${Math.round(navH + 20)}px 0px -55% 0px`,
        threshold: 0,
      }
    );

    for (const id of OBSERVED_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onScrollTop = () => {
      if (window.scrollY < 100) setActiveId('');
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  // Lock page scroll while mobile slide-down menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (NAV_ITEMS.some((item) => item.id === id)) {
      setActiveId(id);
    }

    if (mobileOpen) {
      setMobileOpen(false);
      window.requestAnimationFrame(() => {
        scrollToSectionId(id);
      });
    } else {
      scrollToSectionId(id);
    }
  };

  return (
    <header
      id="site-navbar"
      className="sticky top-0 z-50 w-full px-4 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-6 pointer-events-none"
    >
      {/* Outside-tap backdrop for mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setMobileOpen(false)}
            className="pointer-events-auto fixed inset-0 z-0 bg-[#2F2F2F]/25 lg:hidden"
          />
        )}
      </AnimatePresence>

      <div
        id="site-navbar-bar"
        className="relative z-10 pointer-events-auto mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-3 sm:gap-8 rounded-full border-2 border-[#2F2F2F] bg-[#F6F5F1] px-3.5 sm:px-6 shadow-[0_4px_0_#2F2F2F]"
      >
        {/* Zone 1: Logo + Brand Title */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="inline-flex min-w-0 items-center gap-2 whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF]"
        >
          <img
            src="/favicon-32x32.png"
            alt="FREELANCE ACCESS logo"
            width={28}
            height={28}
            loading="eager"
            decoding="async"
            className="h-7 w-7 shrink-0 rounded-lg border border-[#2F2F2F]/25 object-cover"
          />
          <span className="truncate font-display text-base sm:text-xl tracking-tight text-[#1F5FBF]">
            {SITE_META.brand}
          </span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links with Animated Green Underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 text-sm font-extrabold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF] ${
                  isActive ? 'text-[#1F5FBF]' : 'text-[#2F2F2F]/80 hover:text-[#2F2F2F]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-[#1E9E4A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Black Pill CTA Button + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#join"
            onClick={(e) => handleNavClick(e, 'join')}
            className="hidden lg:inline-flex min-h-[40px] items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-5 py-2 text-xs font-black uppercase tracking-wide text-white shadow-[2px_2px_0_#FFC93C] transition-transform duration-150 hover:bg-[#1E9E4A] active:scale-[0.96] whitespace-nowrap shrink-0"
          >
            <span>Join the Community</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white text-[#2F2F2F] transition-transform active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-[#1F5FBF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 pointer-events-auto lg:hidden mx-auto mt-2 max-w-6xl rounded-3xl border-2 border-[#2F2F2F] bg-[#F6F5F1] p-4 shadow-[0_4px_0_#2F2F2F]"
          >
            <div className="flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex min-h-[48px] items-center rounded-2xl border-2 px-4 py-2.5 text-base font-extrabold transition-colors ${
                      isActive
                        ? 'border-[#2F2F2F] bg-[#FFC93C] text-[#2F2F2F]'
                        : 'border-[#2F2F2F]/15 bg-white text-[#2F2F2F] hover:border-[#2F2F2F]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <a
                href="#join"
                onClick={(e) => handleNavClick(e, 'join')}
                className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#FFC93C] transition-transform active:scale-[0.96] whitespace-nowrap"
              >
                <span>Join the Community</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
