import type { Metadata } from 'next';
import { PointCards } from '@/components/Blocks';
import { DemoBand } from '@/components/DemoBand';
import { PageIntro } from '@/components/PageIntro';
import { ArrowButton } from '@/components/ui';
import { WalletVisual } from '@/components/Visuals';

export const metadata: Metadata = {
  title: 'For students',
  description: 'Check your e-KOFI wallet balance and see meals paid at the canteen.',
};

const points = [
  {
    title: 'See your balance',
    text: 'Know how much lunch money is left on your wallet before you go to the canteen.',
  },
  {
    title: 'Your school and class',
    text: 'When you sign in, you see your name, school, and class so you know it is the right wallet.',
  },
  {
    title: 'Meal history',
    text: 'Every meal paid with your fingerprint is listed with the date and amount.',
  },
];

export default function StudentsPage() {
  return (
    <>
      <PageIntro
        eyebrow="For students"
        title="Your lunch wallet, on the web."
        lede="Create a password once with your Student ID, then sign in anytime to check balance and history. No app to install."
        visual={<WalletVisual />}
      >
        <ArrowButton href="/students/wallet">Open my wallet</ArrowButton>
        <p className="mt-4 text-sm text-ink/60">Student ID and password. Works in your phone browser.</p>
      </PageIntro>
      <PointCards items={points} glyphs={['wallet', 'school', 'ledger']} cols={3} />
      <DemoBand
        title="First time?"
        text="Ask your teacher for your Student ID, then choose a password on the wallet page. Parents add money from the parent wallet."
        href="/students/wallet"
        cta="Open my wallet"
      />
    </>
  );
}
