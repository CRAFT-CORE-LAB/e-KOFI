'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * One small motion layer for the whole site.
 *
 * - `[data-reveal]` fades and lifts in once it scrolls into view.
 * - `[data-progress]` gets a `--p` custom property from 0 to 1 as it moves
 *   through the viewport; CSS turns that into the hero drift, the filled
 *   statement and the pinned dark section.
 *     exit:    0 when its top meets the viewport top, 1 once it has scrolled away
 *     through: 0 as it enters from below, 1 as it reaches the upper part of the screen
 *     pin:     0 to 1 across the sticky stretch of a tall section
 *
 * With reduced motion, everything is shown at rest and nothing is tracked.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-in'));
    }

    let observer: IntersectionObserver | undefined;
    if (!reduce && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );
      reveals.forEach((el) => observer?.observe(el));
    }

    if (reduce) {
      return () => observer?.disconnect();
    }

    const tracked = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'));
    let frame = 0;

    function update() {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of tracked) {
        const rect = el.getBoundingClientRect();
        const mode = el.dataset.progress;
        let p = 0;
        if (mode === 'pin') {
          p = -rect.top / Math.max(1, rect.height - vh);
        } else if (mode === 'through') {
          p = (vh * 0.9 - rect.top) / (rect.height + vh * 0.45);
        } else {
          p = -rect.top / Math.max(1, rect.height);
        }
        p = Math.min(1, Math.max(0, p));
        el.style.setProperty('--p', p.toFixed(4));
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
