import type { Metadata } from 'next';
import { PointCards } from '@/components/Blocks';
import { DemoBand } from '@/components/DemoBand';
import { PageIntro } from '@/components/PageIntro';
import { ArrowButton, LinkArrow } from '@/components/ui';
import { WhatsAppTopUp } from '@/components/WhatsAppTopUp';
import { PhotoVisual, TopUpVisual, WalletVisual } from '@/components/Visuals';

export const metadata: Metadata = {
  title: 'For parents',
  description: 'Meal money stays in a student wallet. Children pay at the school canteen with a fingerprint.',
};

const points = [
  {
    title: 'The money is for meals',
    text: 'You add Rwandan francs to your child’s wallet. That balance is there for the canteen.',
  },
  {
    title: 'Your child pays with a finger',
    text: 'The fingerprint stays with your child. That is how the canteen confirms who is paying.',
  },
  {
    title: 'The balance stays in the wallet',
    text: 'What is left after lunch remains on the wallet for the next meal. You can see that the money was used at school.',
  },
];

export default function ParentsPage() {
  return (
    <>
      <PageIntro
        eyebrow="For parents"
        title="Meal money your child can use with a fingerprint."
        lede="Put lunch money in one wallet. At the canteen, your child places a finger, and the meal is paid from that balance."
        visual={<TopUpVisual />}
      >
        <ArrowButton href="/parents/wallet">Top up my child’s wallet</ArrowButton>
        <p className="mt-4 text-sm text-ink/60">Use the Student ID only. No account to create.</p>
        <LinkArrow href="#whatsapp" className="mt-6 text-navy">
          Or top up with a WhatsApp message
        </LinkArrow>
      </PageIntro>

      <WhatsAppTopUp />

      <PointCards items={points} glyphs={['wallet', 'fingerprint', 'ledger']} cols={3} />

      <section
        aria-labelledby="cash-title"
        className="wrap grid items-center gap-12 pb-[clamp(3rem,6vw,6rem)] lg:grid-cols-2"
      >
        <div className="card-visual aspect-[3/2] w-full" data-reveal>
          <PhotoVisual src="/images/empty-wallet.webp" alt="An empty wallet: cash that was lost or taken." position="50% 55%" />
        </div>
        <div data-reveal style={{ ['--d' as string]: 1 }}>
          <p className="eyebrow">Why a wallet</p>
          <h2 id="cash-title" className="t-h2 mt-4 text-navy">
            Cash in a pocket can be lost or taken.
          </h2>
          <p className="mt-6 max-w-lg text-ink/75">
            Money in the e-KOFI wallet is spent at the canteen with your child’s fingerprint, and what is left stays in
            the wallet for the next meal.
          </p>
        </div>
      </section>

      <section className="wrap grid items-center gap-12 pb-[clamp(3rem,6vw,6rem)] lg:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow">Example wallet</p>
          <h2 className="t-h2 mt-4 text-navy">See what lunch money was spent on.</h2>
          <p className="mt-6 max-w-lg text-ink/75">
            An example only. A real wallet shows your child’s balance and the meals paid by fingerprint.
          </p>
        </div>
        <div className="card-visual aspect-[4/3] w-full" data-reveal style={{ ['--d' as string]: 1 }}>
          <WalletVisual />
        </div>
      </section>

      <DemoBand
        title="Ask your school about e-KOFI"
        text="Parents are welcome to request a demo. We will explain how the wallet and the fingerprint work together."
      />
    </>
  );
}
