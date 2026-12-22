import type { Metadata } from 'next';
import { PointCards } from '@/components/Blocks';
import { DemoBand } from '@/components/DemoBand';
import { PageIntro } from '@/components/PageIntro';
import { ArrowButton } from '@/components/ui';
import { CounterVisual, PhotoVisual } from '@/components/Visuals';

export const metadata: Metadata = {
  title: 'For canteens',
  description: 'Serve lunch faster. Enter the amount, take a fingerprint, and keep the earning with the canteen.',
};

const points = [
  {
    title: 'The counter stays fast',
    text: 'At the lunch rush, each student is a short stop: the price, a finger on the reader, and Paid.',
  },
  {
    title: 'The earning stays with the canteen',
    text: 'When a meal is paid, the amount leaves the student wallet and is credited to the canteen.',
  },
  {
    title: 'Less cash to count',
    text: 'The canteen takes a fingerprint payment. Staff spend the service on meals, and the record shows what was earned.',
  },
];

export default function CanteensPage() {
  return (
    <>
      <PageIntro
        eyebrow="For canteens"
        title="Amount, fingerprint, paid."
        lede="The lunch line should keep moving. e-KOFI lets the canteen take a fingerprint payment and keep a clear record of the earning."
        visual={
          <PhotoVisual src="/images/canteen-counter.webp" alt="A school canteen counter with drinks and snacks." position="40% 50%" />
        }
      >
        <ArrowButton href="/demo">Request a demo</ArrowButton>
      </PageIntro>

      <PointCards items={points} glyphs={['counter', 'wallet', 'ledger']} cols={3} />

      <section className="wrap grid items-center gap-12 pb-[clamp(3rem,6vw,6rem)] lg:grid-cols-2">
        <div className="card-visual aspect-[4/3] w-full" data-reveal>
          <CounterVisual />
        </div>
        <div data-reveal style={{ ['--d' as string]: 1 }}>
          <p className="eyebrow">At the counter</p>
          <h2 className="t-h2 mt-4 text-navy">The price, a finger, and Paid.</h2>
          <p className="mt-6 max-w-lg text-ink/75">
            An example meal. The reader confirms the student, then the wallet pays the canteen.
          </p>
        </div>
      </section>

      <DemoBand
        title="See a lunch service with e-KOFI"
        text="We will walk through the counter: price, fingerprint, and a payment credited to the canteen."
      />
    </>
  );
}
