import { ArrowButton } from '@/components/ui';

/** Mint call-to-action panel with stacked half-circles on the right. */
export function DemoBand({
  title,
  text,
  href = '/demo',
  cta = 'Request a demo',
}: {
  title: string;
  text: string;
  href?: string;
  cta?: string;
}) {
  return (
    <section className="wrap py-[clamp(4rem,9vw,9rem)]">
      <div className="relative overflow-hidden rounded-r bg-mint" data-reveal>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] items-center justify-end md:flex">
          <span className="h-[78%] w-[24%] rounded-l-full bg-gradient-to-r from-white/0 to-white/80" />
          <span className="h-[78%] w-[24%] rounded-l-full bg-gradient-to-r from-white/0 to-white/80" />
          <span className="aspect-square h-[78%] rounded-full bg-gradient-to-r from-white/30 to-white/90" />
        </div>
        <div className="relative px-6 py-14 sm:px-12 md:w-[62%] md:py-20 lg:pl-[22%] lg:w-[78%]">
          <h2 className="t-h2 max-w-xl text-navy">{title}</h2>
          <p className="mt-5 max-w-lg text-navy/80">{text}</p>
          <ArrowButton href={href} tone="white" className="mt-8">
            {cta}
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
