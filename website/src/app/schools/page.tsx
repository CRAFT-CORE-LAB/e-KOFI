import type { Metadata } from 'next';
import { PointCards } from '@/components/Blocks';
import { DemoBand } from '@/components/DemoBand';
import { PageIntro } from '@/components/PageIntro';
import { ArrowButton } from '@/components/ui';
import { PhotoVisual } from '@/components/Visuals';

export const metadata: Metadata = {
  title: 'For schools',
  description: 'e-KOFI helps schools replace canteen cash with fingerprint payments and a record of every meal.',
};

const points = [
  {
    title: 'Less cash on campus',
    text: 'Students arrive at the canteen ready to pay with a fingerprint. Meal money is already in the wallet, so the school handles less cash.',
  },
  {
    title: 'A record of every meal',
    text: 'Each payment is posted and kept. Schools can see that a meal was paid, which student paid, and which canteen received it.',
  },
  {
    title: 'Students identified by fingerprint',
    text: 'The reader matches the finger to the student who is standing there. The right wallet pays for the meal.',
  },
  {
    title: 'Clear in plain language',
    text: 'Balances, meals, and canteen earnings are amounts in Rwandan francs. The story of a lunch is simple enough to explain to a parent.',
  },
];

export default function SchoolsPage() {
  return (
    <>
      <PageIntro
        eyebrow="For schools"
        title="A canteen that does not run on cash."
        lede="e-KOFI gives every student a wallet and a fingerprint. Lunch is paid at the counter, and the school keeps a record of the meal."
      >
        <ArrowButton href="/demo">Request a demo</ArrowButton>
      </PageIntro>

      <section
        aria-labelledby="pocket-money-title"
        className="wrap grid items-center gap-[clamp(2rem,5vw,5rem)] pb-[clamp(4rem,8vw,8rem)] lg:grid-cols-[0.8fr_1.2fr]"
      >
        <div data-reveal>
          <p className="eyebrow text-pine">Pocket money today</p>
          <h2 id="pocket-money-title" className="t-h2 mt-4 text-navy">
            Each student’s money, in each student’s wallet.
          </h2>
          <p className="mt-6 max-w-lg text-ink/75">
            Today, pocket money sent through the matron or patron is kept together with her own money and the other
            students’. With e-KOFI, the parent tops up the student’s own wallet with MTN MoMo, Airtel Money or
            WhatsApp, and the student pays at the canteen with a fingerprint.
          </p>
        </div>
        <figure className="card-visual aspect-[984/766] w-full" data-reveal style={{ ['--d' as string]: 1 }}>
          <PhotoVisual
            src="/images/matron-vs-ekofi.png"
            alt="Today, pocket money sent to the matron gets mixed with everyone else's. With e-KOFI it goes into the student's own wallet and is spent with a fingerprint."
            fit="contain"
            bg="bg-cream"
          />
        </figure>
      </section>
      <PointCards items={points} glyphs={['school', 'ledger', 'fingerprint', 'wallet']} />
      <DemoBand
        title="Bring fingerprint payments to your canteen"
        text="Request a demo and we will show the path from enrollment to a meal marked Paid."
      />
    </>
  );
}
