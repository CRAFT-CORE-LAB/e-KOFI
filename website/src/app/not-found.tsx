import { ArrowButton, Eyebrow } from '@/components/ui';

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pb-[clamp(5rem,10vw,10rem)] pt-[clamp(10rem,18vw,16rem)]">
      <div aria-hidden="true" className="shape-mint pointer-events-none absolute -left-[16vw] top-[20%] aspect-square w-[60vw] rounded-full" />
      <div className="wrap relative">
        <Eyebrow className="text-pine">404</Eyebrow>
        <h1 className="t-h1 mt-5 max-w-4xl text-navy">This page is not on the e-KOFI site.</h1>
        <p className="t-lede mt-7 max-w-xl text-ink/75">The page you asked for is not here. You can return home or request a demo.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ArrowButton href="/">Back home</ArrowButton>
          <ArrowButton href="/demo" tone="white">
            Request a demo
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
