import { FingerprintIcon } from '@/components/Icons';

/*
 * Card visuals. They stand in for photography: each is a small, honest scene
 * of the product (a reader, a wallet, a top-up, a counter), drawn in HTML so it
 * stays sharp at any size. Example amounts are labelled as examples nearby.
 */

function Check({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PaidChip({ amount, className = '' }: { amount?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.95rem] font-semibold text-navy shadow-[0_8px_30px_rgb(11_31_58/0.12)] ${className}`}>
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal text-white">
        <Check className="h-3.5 w-3.5" />
      </span>
      Paid{amount ? <span className="font-normal text-muted">· {amount}</span> : null}
    </span>
  );
}

/** Navy panel with a large fingerprint on the reader. */
export function ReaderVisual({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-navy ${className}`}>
      <div className="absolute -right-[18%] -top-[12%] aspect-square w-[70%] rounded-full bg-teal/90" />
      <div className="absolute -bottom-[30%] -left-[20%] aspect-square w-[80%] rounded-full bg-[#12305a]" />
      <div className="relative flex aspect-square w-[58%] items-center justify-center rounded-[28%] bg-white/95 text-pine shadow-[0_20px_60px_rgb(0_0_0/0.25)]">
        <FingerprintIcon className="h-[70%] w-[70%]" />
      </div>
      <div className="absolute bottom-[8%] left-1/2 hidden -translate-x-1/2 whitespace-nowrap sm:block">
        <PaidChip amount="800 RWF" />
      </div>
    </div>
  );
}

/** A student wallet balance with the last meals. */
export function WalletVisual({ className = '' }: { className?: string }) {
  const rows = [
    { label: 'Lunch', when: 'Today', amount: '−800' },
    { label: 'Lunch', when: 'Yesterday', amount: '−800' },
    { label: 'Top-up', when: 'Monday', amount: '+10,000' },
  ];
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-lilac ${className}`}>
      <div className="absolute -left-[12%] top-[8%] aspect-square w-[46%] rounded-full bg-white/35" />
      <div className="relative w-[74%] max-w-[22rem] rounded-[1.6rem] bg-white p-[6%] text-navy shadow-[0_24px_60px_rgb(11_31_58/0.18)]">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">Student wallet</p>
        <p className="mt-2 text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-none tracking-tight">12,400 RWF</p>
        <ul className="mt-5 space-y-2.5">
          {rows.map((row, i) => (
            <li key={i} className="flex items-center justify-between gap-3 rounded-xl bg-cream px-3 py-2.5 text-[0.85rem]">
              <span className="flex items-center gap-2">
                <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${row.amount.startsWith('+') ? 'bg-mint text-pine' : 'bg-navy text-white'}`}>
                  {row.amount.startsWith('+') ? <span className="text-sm font-bold">+</span> : <FingerprintIcon className="h-4 w-4" />}
                </span>
                <span>
                  <span className="font-semibold">{row.label}</span>
                  <span className="text-muted"> · {row.when}</span>
                </span>
              </span>
              <span className={`font-semibold ${row.amount.startsWith('+') ? 'text-pine' : ''}`}>{row.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A parent adds money with the Student ID. */
export function TopUpVisual({ className = '' }: { className?: string }) {
  const amounts = ['1,000', '2,000', '5,000', '10,000'];
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-coral ${className}`}>
      <div className="absolute -bottom-[25%] -right-[10%] aspect-square w-[62%] rounded-full bg-[#ff8466]" />
      <div className="relative w-[64%] max-w-[19rem] rounded-[2rem] border-[6px] border-navy bg-white p-[5%] text-navy shadow-[0_24px_60px_rgb(80_20_0/0.25)]">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">Parent wallet</p>
        <p className="mt-3 text-[0.8rem] text-muted">Student ID</p>
        <p className="mt-1 rounded-xl bg-cream px-3 py-2 font-semibold tracking-wide">STU-000005</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {amounts.map((value) => (
            <span
              key={value}
              className={`rounded-xl px-2 py-2 text-center text-[0.8rem] font-semibold ${value === '5,000' ? 'bg-navy text-white' : 'bg-cream'}`}
            >
              {value}
            </span>
          ))}
        </div>
        <p className="mt-3 rounded-full bg-teal px-3 py-2.5 text-center text-[0.82rem] font-semibold text-navy">Add 5,000 RWF</p>
      </div>
    </div>
  );
}

/** The counter: amount first, then the finger, then Paid. */
export function CounterVisual({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-sun ${className}`}>
      <div className="absolute -left-[15%] -top-[25%] aspect-square w-[60%] rounded-full bg-[#fbe9a6]" />
      <div className="relative w-[70%] max-w-[22rem] rounded-[1.6rem] bg-navy p-[6%] text-white shadow-[0_24px_60px_rgb(11_31_58/0.25)]">
        <p className="text-[0.75rem] text-white/60">1 · Meal amount</p>
        <p className="mt-1 text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-none tracking-tight">800 RWF</p>
        <div className="mt-5 flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-pine">
            <FingerprintIcon className="h-8 w-8" />
          </span>
          <span>
            <span className="block text-[0.75rem] text-white/60">2 · Student</span>
            <span className="block font-semibold">Fingerprint</span>
          </span>
        </div>
        <p className="mt-5 text-[0.75rem] text-white/60">3 · Result</p>
        <p className="mt-1 text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-none tracking-tight text-teal">Paid</p>
      </div>
    </div>
  );
}

/** The brand mark at large scale, for the studio block. */
export function MarkVisual({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-mint ${className}`}>
      <div className="relative aspect-square w-[62%]">
        <div className="absolute bottom-0 left-0 aspect-square w-[82%] rounded-full bg-navy" />
        <div className="absolute right-0 top-0 aspect-square w-[42%] rounded-full border-[0.6rem] border-mint bg-teal" />
      </div>
    </div>
  );
}

/** Security: a fingerprint inside a shield. */
export function ShieldVisual({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-pine ${className}`}>
      <div className="absolute -right-[20%] -top-[20%] aspect-square w-[70%] rounded-full bg-teal/40" />
      <svg viewBox="0 0 200 220" className="relative w-[46%]" aria-hidden="true">
        <path d="M100 8 186 40v60c0 54-36 92-86 112C50 192 14 154 14 100V40L100 8Z" fill="#fbf5ee" />
        <g fill="none" stroke="#0f766e" strokeWidth="2.6" strokeLinecap="round" transform="translate(40 42) scale(2.5)">
          <path d="M24 40V27" />
          <path d="M16.5 36.5C13 33.2 11 29 11 24a13 13 0 0 1 26 0c0 2.8-.5 5.2-1.4 7.4" />
          <path d="M19 33.5c-2.2-2.2-3.4-5-3.4-8.5a8.4 8.4 0 0 1 16.8 0c0 2-.3 3.8-.9 5.4" />
          <path d="M21.2 30c-1.1-1.4-1.7-3.2-1.7-5.2a4.5 4.5 0 0 1 9 0c0 1.1-.2 2.1-.5 3" />
          <path d="M13 22.5a11.2 11.2 0 0 1 21.2-5" />
        </g>
      </svg>
    </div>
  );
}

/**
 * One of the project's own images, filling its card. A `.webp` src is served with the `.jpg` of the same name
 * as the fallback, so every `.webp` in public/images needs its `.jpg` beside it.
 */
export function PhotoVisual({
  src,
  alt,
  className = '',
  position = 'center',
  bg = 'bg-mist',
  fit = 'cover',
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  bg?: string;
  fit?: 'cover' | 'contain';
  eager?: boolean;
}) {
  const fallback = src.endsWith('.webp') ? src.replace(/\.webp$/, '.jpg') : null;
  const img = (
    <img
      src={fallback ?? src}
      alt={alt}
      className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
      style={{ objectPosition: position }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
  return (
    <div className={`relative h-full w-full overflow-hidden ${bg} ${className}`}>
      {fallback ? (
        <picture className="contents">
          <source srcSet={src} type="image/webp" />
          {img}
        </picture>
      ) : (
        img
      )}
    </div>
  );
}
