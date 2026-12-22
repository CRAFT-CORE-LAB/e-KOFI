import { whatsapp, whatsappHref } from '@/lib/contact';
import { WhatsAppIcon } from '@/components/Icons';
import { ArrowRight, Eyebrow } from '@/components/ui';

export { WhatsAppIcon };

/*
 * How a parent tops up a student wallet by chatting on WhatsApp.
 * The steps and the example messages follow the assistant's real replies
 * (backend/src/whatsapp/copy.ts): find the student, confirm, amount, review, approve on the phone.
 */

/** White pill (for dark backgrounds) with a WhatsApp mark that opens the chat. Renders nothing until a number is set. */
export function WhatsAppButton({ className = '', label = 'Top up on WhatsApp' }: { className?: string; label?: string }) {
  const href = whatsappHref();
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn group ${className}`}>
      <span className="btn__label gap-3 bg-white text-navy group-hover:bg-mist">
        <WhatsAppIcon className="h-5 w-5 text-[#25d366]" />
        {label}
      </span>
      <span className="btn__arrow bg-mint text-navy">
        <ArrowRight />
      </span>
    </a>
  );
}

const steps = [
  {
    title: 'Send a message',
    text: 'Write “Hi”, or say who the money is for: the student ID from the school card, or the student’s full name and school.',
  },
  {
    title: 'Confirm the student',
    text: 'e-KOFI shows the student’s name, class and school. Check that it is your child, then confirm.',
  },
  {
    title: 'Choose the amount',
    text: 'Any amount from 100 to 500,000 RWF. Before you pay, you see what the student receives and the 3% service fee.',
  },
  {
    title: 'Approve on your phone',
    text: 'Tap Confirm payment and approve the MTN MoMo or Airtel Money prompt. e-KOFI messages you as soon as the wallet is credited.',
  },
];

export function WhatsAppTopUp({ id = 'whatsapp' }: { id?: string }) {
  return (
    <section id={id} className="wrap scroll-mt-24 pb-[clamp(4rem,8vw,8rem)]">
      <div className="grid overflow-hidden rounded-r bg-navy text-white lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-7 sm:p-12 lg:p-16" data-reveal>
          <Eyebrow className="flex items-center gap-2 text-mint">
            <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
            Top up on WhatsApp
          </Eyebrow>
          <h2 className="t-h2 mt-5">Send lunch money with a WhatsApp message.</h2>
          <p className="mt-5 max-w-xl text-white/75">
            No app and no account. Chat with e-KOFI on WhatsApp, and the money goes straight into your child’s wallet.
          </p>

          <ol className="mt-10 space-y-7">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mint text-lg font-semibold text-navy">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-white/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-start gap-3">
            <WhatsAppButton />
            {whatsapp.display ? <p className="text-sm text-white/60">WhatsApp: {whatsapp.display}</p> : null}
            <p className="text-sm text-white/60">
              Linked by the school? Send “balance” to see your child’s balance.
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center bg-[#12305a] px-6 py-12 sm:px-12" data-reveal style={{ ['--d' as string]: 1 }}>
          <div aria-hidden="true" className="absolute -right-[20%] -top-[15%] aspect-square w-[70%] rounded-full bg-teal/25" />
          <ChatExample />
        </div>
      </div>
    </section>
  );
}

function Bubble({ from, children }: { from: 'me' | 'bot'; children: React.ReactNode }) {
  return (
    <div className={`flex ${from === 'me' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.82rem] leading-snug shadow-sm ${
          from === 'me' ? 'rounded-br-md bg-[#d9fdd3] text-[#0b1f14]' : 'rounded-bl-md bg-white text-ink'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function ChoiceButtons({ labels }: { labels: string[] }) {
  return (
    <div className="flex justify-start">
      <div className="grid w-[85%] gap-1">
        {labels.map((label) => (
          <span key={label} className="rounded-xl bg-white px-3 py-2 text-center text-[0.8rem] font-semibold text-[#0a7cff] shadow-sm">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A phone-sized chat with an example top-up, in the assistant's own words. */
function ChatExample() {
  return (
    <figure className="relative w-full max-w-[22rem]">
      <div className="overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-[#efe7dc] shadow-[0_30px_80px_rgb(0_0_0/0.35)]">
        <div className="flex items-center gap-3 bg-[#0b3d36] px-4 py-3 text-white">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white">
            <span className="relative block h-5 w-5">
              <span className="absolute bottom-0 left-0 h-4 w-4 rounded-full bg-navy" />
              <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-teal" />
            </span>
          </span>
          <span>
            <span className="block text-sm font-semibold leading-tight">e-KOFI</span>
            <span className="block text-[0.7rem] text-white/70">Student wallet top-up</span>
          </span>
        </div>
        <div className="space-y-2.5 px-3 py-4">
          <Bubble from="me">Send 5,000 to Keza Uwase at Green Hills Academy</Bubble>
          <Bubble from="bot">
            I found the following student:
            <br />
            <br />
            Student Name: Keza Uwase
            <br />
            Class: S2 A
            <br />
            School: Green Hills Academy
            <br />
            <br />
            Is this your child?
          </Bubble>
          <ChoiceButtons labels={['Yes, confirm']} />
          <Bubble from="bot">
            Please review your wallet top-up:
            <br />
            <br />
            You pay: 5,000 RWF
            <br />
            Student receives: 4,850 RWF
            <br />
            Service fee: 150 RWF
          </Bubble>
          <ChoiceButtons labels={['Confirm payment']} />
          <Bubble from="bot">
            <strong>Payment Successful!</strong> 4,850 RWF has been credited to the student’s e-KOFI wallet.
          </Bubble>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-white/60">An example conversation. Names are examples.</figcaption>
    </figure>
  );
}
