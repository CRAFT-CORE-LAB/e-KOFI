'use client';

import { useRef, type ReactNode } from 'react';
import { ArrowRight } from '@/components/ui';

/** Horizontal, snap-scrolling row of cards with round previous / next buttons. */
export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: 'smooth' });
  }

  return (
    <div>
      <ul
        ref={ref}
        className="rail flex gap-6 overflow-x-auto px-[var(--gutter)] pb-2"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </ul>
      <div className="mt-8 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => move(-1)}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-mint text-navy transition-colors hover:bg-navy hover:text-white"
        >
          <span className="sr-only">Previous</span>
          <ArrowRight className="h-6 w-6 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-mint text-navy transition-colors hover:bg-navy hover:text-white"
        >
          <span className="sr-only">Next</span>
          <ArrowRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
