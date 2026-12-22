import type { ReactNode } from 'react';
import { Glyph, type GlyphName } from '@/components/Icons';
import { Eyebrow } from '@/components/ui';

type Item = { title: string; text: string; n?: string };

/** Full-width numbered rows with a hairline between them. */
export function NumberedRows({ items, eyebrow, title }: { items: Item[]; eyebrow?: string; title?: string }) {
  return (
    <section className="wrap pb-[clamp(4rem,8vw,8rem)]">
      {title ? (
        <div className="mb-12 max-w-3xl" data-reveal>
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="t-h2 mt-4 text-navy">{title}</h2>
        </div>
      ) : null}
      <ol className="border-t border-navy/15">
        {items.map((item, i) => (
          <li
            key={item.title}
            className="grid gap-4 border-b border-navy/15 py-10 md:grid-cols-[0.5fr_1fr_1.2fr] md:gap-10 md:py-14"
            data-reveal
          >
            <span className="t-h2 text-teal">{item.n ?? String(i + 1).padStart(2, '0')}</span>
            <h3 className="t-h3 text-navy">{item.title}</h3>
            <p className="text-ink/75">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const tones = ['bg-mint', 'bg-white', 'bg-sun', 'bg-white', 'bg-lilac', 'bg-white'];

/** Rounded cards with a bold glyph, in a 2- or 3-column grid. */
export function PointCards({
  items,
  glyphs,
  cols = 2,
}: {
  items: Item[];
  glyphs?: GlyphName[];
  cols?: 2 | 3;
}) {
  return (
    <section className="wrap pb-[clamp(4rem,8vw,8rem)]">
      <ul className={`grid gap-6 ${cols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {items.map((item, i) => (
          <li
            key={item.title}
            className={`flex min-h-[18rem] flex-col justify-between gap-10 rounded-r p-8 text-navy sm:p-10 ${tones[i % tones.length]}`}
            data-reveal
            style={{ ['--d' as string]: i % cols }}
          >
            {glyphs?.[i] ? <Glyph name={glyphs[i]} className="h-11 w-11" /> : <span className="t-h3 text-pine">{String(i + 1).padStart(2, '0')}</span>}
            <div>
              <h2 className="t-h3">{item.title}</h2>
              <p className="mt-3 text-ink/75">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Navy panel for a single strong statement. */
export function Panel({ eyebrow, title, children }: { eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section className="wrap pb-[clamp(2rem,4vw,4rem)]">
      <div className="relative overflow-hidden rounded-r bg-navy px-7 py-14 text-white sm:px-14 sm:py-20" data-reveal>
        <div aria-hidden="true" className="absolute -right-[10%] -top-[40%] aspect-square w-[45%] rounded-full bg-teal/25" />
        <div className="relative max-w-3xl">
          {eyebrow ? <Eyebrow className="text-mint">{eyebrow}</Eyebrow> : null}
          <h2 className="t-h2 mt-4">{title}</h2>
          <div className="mt-6 text-white/80">{children}</div>
        </div>
      </div>
    </section>
  );
}
