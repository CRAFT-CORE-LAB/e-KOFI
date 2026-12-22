import type { Metadata } from 'next';
import { NumberedRows, Panel } from '@/components/Blocks';
import { DemoBand } from '@/components/DemoBand';
import { PageIntro } from '@/components/PageIntro';
import { ArrowButton } from '@/components/ui';
import { CounterVisual } from '@/components/Visuals';

export const metadata: Metadata = {
  title: 'How fingerprint payment works',
  description: 'How a student pays for a school meal with a fingerprint and a wallet in Rwandan francs.',
};

const steps = [
  {
    title: 'The school enrolls the student',
    text: 'Each student gets a wallet. The school saves a fingerprint and links it to that student. From then on, the finger is how the canteen recognizes who is paying.',
  },
  {
    title: 'Meal money goes into the wallet',
    text: 'A parent or the school adds money in Rwandan francs. The balance is a whole number of francs, and it is what the student can spend at the canteen.',
  },
  {
    title: 'The student pays with a finger',
    text: 'At lunch, the canteen enters the meal amount. The student places a finger on the reader. The wallet is debited, the canteen is credited, and the counter shows Paid.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro
        eyebrow="How it works"
        title="From a fingerprint to a paid meal."
        lede="e-KOFI is built for the school canteen. The student pays by placing a finger on the reader. The wallet covers the meal."
        visual={<CounterVisual />}
      >
        <ArrowButton href="/demo">Request a demo</ArrowButton>
      </PageIntro>
      <NumberedRows items={steps} eyebrow="Three steps" title="Enroll, top up, pay." />
      <Panel eyebrow="At the counter" title="What happens at the counter">
        <p>
          The server types the price first. The fingerprint confirms which student pays. The canteen sees Paid, and the amount
          moves from the student wallet to the canteen.
        </p>
      </Panel>
      <DemoBand
        title="Watch it with your own canteen in mind"
        text="Tell us about your school and we will walk through a fingerprint payment with you."
      />
    </>
  );
}
