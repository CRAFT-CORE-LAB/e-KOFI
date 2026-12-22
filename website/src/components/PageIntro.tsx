import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui';

/** Opening block for inner pages: eyebrow, very large title, lede, and an optional visual. */
export function PageIntro({
  eyebrow,
  title,
  lede,
  visual,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  visual?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pb-[clamp(3rem,7vw,7rem)] pt-[clamp(9rem,16vw,15rem)]">
      <div aria-hidden="true" className="shape-mint-soft pointer-events-none absolute -right-[12vw] -top-[18vw] aspect-square w-[58vw] rounded-full" />
      <div className={`wrap relative grid items-end gap-12 ${visual ? 'lg:grid-cols-[1.25fr_0.75fr]' : ''}`}>
        <div className="rise">
          <Eyebrow className="text-pine">{eyebrow}</Eyebrow>
          <h1 className="t-h1 mt-5 max-w-5xl text-navy">{title}</h1>
          <p className="t-lede mt-7 max-w-2xl text-ink/75">{lede}</p>
          {children ? <div className="mt-9">{children}</div> : null}
        </div>
        {visual ? (
          <div className="rise card-visual aspect-[4/5] w-full max-w-md justify-self-end" style={{ animationDelay: '120ms' }}>
            {visual}
          </div>
        ) : null}
      </div>
    </header>
  );
}
