/**
 * Shared hash-anchor scroll navigation utility.
 * Dynamically measures the sticky floating navbar height, scrolls smoothly with
 * 16px breathing room, updates the URL hash via history.replaceState, and runs
 * one post-scroll alignment check so content-visibility/late images never leave
 * a heading clipped behind the floating navbar.
 */

let cleanupPendingAlignment: (() => void) | null = null;

export function getNavbarClearance(): number {
  if (typeof document === 'undefined') return 76;
  const bar = document.getElementById('site-navbar-bar');
  if (bar) {
    const rect = bar.getBoundingClientRect();
    return Math.max(rect.bottom, bar.offsetHeight + 10);
  }
  const header = document.getElementById('site-navbar');
  return header ? header.getBoundingClientRect().height : 76;
}

export function scrollToSectionId(id: string, instant = false): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  if (cleanupPendingAlignment) {
    cleanupPendingAlignment();
    cleanupPendingAlignment = null;
  }

  const prefersReduced =
    instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    window.history.replaceState(null, '', '#home');
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  const navHeight = getNavbarClearance();
  const initialTop =
    target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

  window.scrollTo({
    top: Math.max(0, initialTop),
    behavior,
  });

  window.history.replaceState(null, '', `#${id}`);

  // Re-check once after scrolling settles in case content-visibility or fonts shifted layout
  let corrected = false;
  let timerId = 0;

  const onScrollEnd = () => {
    verifyAlignment();
  };

  const cleanup = () => {
    window.removeEventListener('scrollend', onScrollEnd);
    if (timerId) window.clearTimeout(timerId);
  };

  const verifyAlignment = () => {
    if (corrected) return;
    corrected = true;
    cleanup();
    cleanupPendingAlignment = null;

    const freshNavHeight = getNavbarClearance();
    const delta = target.getBoundingClientRect().top - freshNavHeight - 16;
    if (Math.abs(delta) > 4) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + delta),
        behavior: 'auto',
      });
    }
  };

  cleanupPendingAlignment = cleanup;
  window.addEventListener('scrollend', onScrollEnd, { once: true });
  timerId = window.setTimeout(verifyAlignment, prefersReduced ? 60 : 700);
}

export function alignInitialHashOnLoad(): void {
  if (typeof window === 'undefined') return;
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash === 'home') return;

  window.requestAnimationFrame(() => {
    window.setTimeout(() => {
      scrollToSectionId(rawHash, true);
    }, 80);
  });
}
