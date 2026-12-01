import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'partners', label: 'Partners', href: '#partners' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'outcomes', label: 'Outcomes', href: '#outcomes' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPos = window.scrollY + 150;
      const sections = [...NAV_ITEMS, { id: 'join-community', label: 'Join Community', href: '#join-community' }];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 pointer-events-none">
      <div
        className={`relative z-50 pointer-events-auto mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-3 rounded-full border-2 border-[#2F2F2F] bg-[#F6F5F1]/95 px-4 sm:px-6 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_6px_0_#2F2F2F]' : 'shadow-[0_4px_0_#2F2F2F]'
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-base min-[360px]:text-lg sm:text-xl tracking-tight text-[#1F5FBF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF] rounded-sm"
        >
          FREELANCE ACCESS
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1.5 text-sm font-extrabold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5FBF] rounded-sm ${
                  isActive ? 'text-[#1F5FBF]' : 'text-[#2F2F2F]/80 hover:text-[#2F2F2F]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-x-0 -bottom-0.5 h-1 rounded-full bg-[#1E9E4A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Black Pill Primary CTA (desktop) + Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#join-community"
            onClick={(e) => handleLinkClick(e, 'join-community')}
            className="hidden lg:inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2F2F2F] px-5 py-2 text-xs font-extrabold uppercase tracking-wide text-white transition-transform duration-150 hover:bg-[#1F5FBF] active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F2F2F]"
          >
            Join the Community
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-white text-[#2F2F2F] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#1F5FBF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Slide-Down Mobile Menu Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto lg:hidden fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#F6F5F1] px-4 pt-24 pb-8"
          >
            <div className="mx-auto flex w-full max-w-md flex-col gap-2.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex min-h-[48px] items-center justify-between rounded-2xl border-2 px-5 py-3 text-base font-extrabold transition-colors ${
                      isActive
                        ? 'border-[#2F2F2F] bg-[#FFC93C] text-[#2F2F2F] shadow-[3px_3px_0_#2F2F2F]'
                        : 'border-[#2F2F2F]/15 bg-white text-[#2F2F2F] hover:border-[#2F2F2F]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <a
                href="#join-community"
                onClick={(e) => handleLinkClick(e, 'join-community')}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-[#2F2F2F] bg-[#2F2F2F] px-6 py-3.5 text-sm font-black uppercase tracking-wide text-white shadow-[4px_4px_0_#FFC93C] whitespace-nowrap"
              >
                Join the Community
              </a>
            </div>

            <p className="mt-8 text-center text-xs font-bold text-[#2F2F2F]/60">
              FREELANCE ACCESS · Naga City
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
