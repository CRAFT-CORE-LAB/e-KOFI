import type { Metadata } from 'next';
import { Panel, PointCards } from '@/components/Blocks';
import { DemoBand } from '@/components/DemoBand';
import { PageIntro } from '@/components/PageIntro';
import { ShieldVisual } from '@/components/Visuals';

export const metadata: Metadata = {
  title: 'Security',
  description: 'Fingerprint payments for the school canteen, with every meal kept on the record in Rwandan francs.',
};

const points = [
  {
    title: 'The fingerprint stays with the student',
    text: 'The reader uses the student’s own finger to confirm who is paying. That is the payment at the counter.',
  },
  {
    title: 'Each payment is recorded',
    text: 'A meal is written down with the student, the canteen, and the amount in Rwandan francs.',
  },
  {
    title: 'Posted meals stay as they were',
    text: 'A completed payment remains on the record. The history of lunch is something the school can trust.',
  },
  {
    title: 'Balances are exact francs',
    text: 'Wallet amounts are whole Rwandan francs, so a meal and the balance after it add up cleanly.',
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageIntro
        eyebrow="Security"
        title="A payment the student carries with them."
        lede="e-KOFI confirms the student with a fingerprint, then moves the meal amount from the wallet to the canteen."
        visual={<ShieldVisual />}
      />
      <PointCards items={points} glyphs={['fingerprint', 'ledger', 'shield', 'wallet']} />
      <Panel eyebrow="At the reader" title="Payment is a fingerprint">
        <p>Students pay by placing a finger on the canteen reader. The fingerprint is the payment.</p>
      </Panel>
      <DemoBand
        title="Questions about how a meal is protected?"
        text="Request a demo and we will walk through enrollment, the wallet, and a fingerprint payment."
      />
    </>
  );
}
