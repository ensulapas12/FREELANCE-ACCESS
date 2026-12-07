import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_META } from '../data/programData';

export interface NavItem {
  to: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/protection-support', label: 'Protection & Support' },
  { to: '/services', label: 'Services' },
  { to: '/partners', label: 'Partners' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/visit-the-hub', label: 'Visit the Hub' },
];

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const currentPath = normalizePath(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu automatically when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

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

  const isJoinActive = currentPath === '/join';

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
        className="relative z-10 pointer-events-auto mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-2.5 lg:gap-4 xl:gap-6 rounded-full border-2 border-[#2F2F2F] bg-[#F6F5F1] px-3.5 sm:px-5 lg:px-6 shadow-[0_4px_0_#2F2F2F]"
      >
        {/* Zone 1: Logo + Brand Title (links to Home) */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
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
          <span className="truncate font-display text-base sm:text-lg xl:text-xl tracking-tight text-[#1F5FBF]">
            {SITE_META.brand}
          </span>
        </Link>

        {/* Zone 2: Single-Line Desktop Nav Links with Animated Green Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13px] xl:text-sm font-extrabold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF] ${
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
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Black Pill CTA Button + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/join"
            aria-current={isJoinActive ? 'page' : undefined}
            className={`hidden lg:inline-flex min-h-[40px] items-center justify-center rounded-full border-2 border-[#2F2F2F] px-3.5 xl:px-5 py-2 text-[11px] xl:text-xs font-black uppercase tracking-wide text-white shadow-[2px_2px_0_#FFC93C] transition-colors duration-150 active:scale-[0.96] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF] ${
              isJoinActive
                ? 'bg-[#1E9E4A]'
                : 'bg-[#2F2F2F] hover:bg-[#1E9E4A]'
            }`}
          >
            <span>Join the Community</span>
          </Link>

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
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[48px] items-center rounded-2xl border-2 px-4 py-2.5 text-base font-extrabold transition-colors ${
                      isActive
                        ? 'border-[#2F2F2F] bg-[#FFC93C] text-[#2F2F2F]'
                        : 'border-[#2F2F2F]/15 bg-white text-[#2F2F2F] hover:border-[#2F2F2F]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                to="/join"
                aria-current={isJoinActive ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`mt-1 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-[#2F2F2F] px-5 py-3 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#FFC93C] transition-transform active:scale-[0.96] whitespace-nowrap ${
                  isJoinActive ? 'bg-[#1E9E4A]' : 'bg-[#2F2F2F]'
                }`}
              >
                <span>Join the Community</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
