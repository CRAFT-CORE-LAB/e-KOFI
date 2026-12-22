import Link from 'next/link';
import type { ReactNode } from 'react';

type Tone = 'dark' | 'light' | 'white' | 'mint';

const labelTone: Record<Tone, string> = {
  dark: 'bg-navy text-white group-hover:bg-ink',
  light: 'bg-white text-navy',
  white: 'bg-white text-navy',
  mint: 'bg-mint text-navy',
};

const arrowTone: Record<Tone, string> = {
  dark: 'bg-mint text-navy',
  light: 'bg-mint text-navy',
  white: 'bg-navy text-mint',
  mint: 'bg-navy text-white',
};

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M4 12h15m-5.5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 4v15m-6-5.5 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M7 17 17 7M8.5 7H17v8.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Pill label with a round arrow beside it. */
export function ArrowButton({
  href,
  children,
  tone = 'dark',
  className = '',
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link href={href} className={`btn group ${className}`}>
      <span className={`btn__label ${labelTone[tone]}`}>{children}</span>
      <span className={`btn__arrow ${arrowTone[tone]}`}>
        <ArrowRight />
      </span>
    </Link>
  );
}

export function LinkArrow({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children}
      <ArrowUpRight />
    </Link>
  );
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/** Small centred section heading: eyebrow over a large title. */
export function SectionHead({
  eyebrow,
  title,
  className = '',
  align = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  className?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-4xl ${className}`} data-reveal>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="t-h2 mt-4">{title}</h2>
    </div>
  );
}

/** Splits a sentence into word spans that fill in as the block scrolls past. */
export function FillText({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <p className={`fill-text ${className}`} data-progress="through" style={{ ['--n' as string]: words.length }}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="w" style={{ ['--i' as string]: i }}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}
