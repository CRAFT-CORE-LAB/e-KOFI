import type { Metadata } from 'next';
import { ParentPortal } from '@/components/ParentPortal';
import { WhatsAppTopUp } from '@/components/WhatsAppTopUp';

export const metadata: Metadata = {
  title: 'Parent wallet',
  description: 'Add lunch money to your child’s e-KOFI wallet using their Student ID.',
};

export default function ParentWalletPage() {
  return (
    <div className="rise pb-20 pt-[clamp(7rem,10vw,9rem)]">
      <ParentPortal />
      <div className="mt-[clamp(3rem,6vw,6rem)]">
        <WhatsAppTopUp />
      </div>
    </div>
  );
}
