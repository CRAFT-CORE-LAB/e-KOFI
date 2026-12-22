import type { Metadata } from 'next';
import { ContactDetails } from '@/components/ContactDetails';
import { DemoForm } from '@/components/DemoForm';
import { Eyebrow } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Request a demo',
  description: 'Ask e-KOFI to show fingerprint payments for your school canteen.',
};

const covered = [
  'Enrollment and the student’s fingerprint',
  'A wallet balance in Rwandan francs',
  'A canteen counter that ends on Paid',
];

export default function DemoPage() {
  return (
    <section className="relative overflow-hidden pb-[clamp(4rem,8vw,8rem)] pt-[clamp(9rem,16vw,14rem)]">
      <div aria-hidden="true" className="shape-mint-soft pointer-events-none absolute -right-[12vw] -top-[18vw] aspect-square w-[58vw] rounded-full" />
      <div className="wrap relative grid items-start gap-14 lg:grid-cols-2">
        <div className="rise">
          <Eyebrow className="text-pine">Request a demo</Eyebrow>
          <h1 className="t-h1 mt-5 text-navy">See a fingerprint payment.</h1>
          <p className="t-lede mt-7 max-w-xl text-ink/75">
            Tell us who you are and which school you have in mind. We will show how a student pays for lunch with a finger, and
            how the wallet and the canteen stay in step.
          </p>
          <ul className="mt-9 flex flex-wrap gap-2">
            {covered.map((item) => (
              <li key={item} className="tag text-navy">
                <span className="h-2 w-2 rounded-full bg-teal" />
                {item}
              </li>
            ))}
          </ul>
          <ContactDetails className="mt-10 text-base leading-7" />
        </div>
        <div className="rise" style={{ animationDelay: '120ms' }}>
          <DemoForm />
        </div>
      </div>
    </section>
  );
}
