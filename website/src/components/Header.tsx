'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowButton } from '@/components/ui';
import { nav, wallets } from '@/lib/nav';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      {/* Logo and call to action sit at the top of the page and scroll away. */}
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="wrap flex h-[6.5rem] items-center justify-between">
          <Link href="/" className="relative z-[70] shrink-0 rounded-md" aria-label="e-KOFI home">
            <img src="/logo.png" alt="e-KOFI" className="h-9 w-auto sm:h-10" />
          </Link>
          <div className="hidden xl:block">
            <ArrowButton href="/demo">Request a demo</ArrowButton>
          </div>
        </div>
      </header>

      {/* The pill stays on screen while the page scrolls. */}
      <nav className="nav-pill hidden xl:flex" aria-label="Primary">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="fixed right-[var(--gutter)] top-[1.6rem] z-[80] inline-flex h-[3.25rem] items-center rounded-full bg-mint px-6 text-base font-medium text-navy xl:hidden"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      {open ? (
        <div id="site-menu" className="fixed inset-0 z-[75] overflow-y-auto bg-cream xl:hidden">
          <div className="wrap flex min-h-full flex-col pb-10 pt-[7.5rem]">
            <nav aria-label="Primary">
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className="block py-1.5 text-[clamp(2.1rem,8vw,3.2rem)] font-medium leading-tight tracking-tight text-navy"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="mt-8 flex flex-wrap gap-2">
              {wallets.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="tag-outline text-navy">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <ArrowButton href="/demo">Request a demo</ArrowButton>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
