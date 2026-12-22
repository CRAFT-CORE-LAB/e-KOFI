import Link from 'next/link';
import type { ReactNode } from 'react';
import { DemoBand } from '@/components/DemoBand';
import { Glyph, type GlyphName } from '@/components/Icons';
import { Rail } from '@/components/Rail';
import { ArrowButton, ArrowDown, Eyebrow, FillText, LinkArrow, SectionHead } from '@/components/ui';
import {
  CounterVisual,
  MarkVisual,
  PhotoVisual,
  ReaderVisual,
  ShieldVisual,
  TopUpVisual,
  WalletVisual,
} from '@/components/Visuals';

type Tag = { glyph: GlyphName; label: string };

const audiences: {
  href: string;
  title: string;
  tags: Tag[];
  aspect: string;
  visual: ReactNode;
}[][] = [
  [
    {
      href: '/schools',
      title: 'For schools',
      aspect: 'aspect-[4/3]',
      visual: <PhotoVisual src="/images/fingerprint-reader.webp" alt="The fingerprint reader a student touches to pay." />,
      tags: [
        { glyph: 'school', label: 'Less cash on campus' },
        { glyph: 'ledger', label: 'A record of every meal' },
        { glyph: 'fingerprint', label: 'Fingerprint ID' },
      ],
    },
    {
      href: '/canteens',
      title: 'For canteens',
      aspect: 'aspect-square',
      visual: (
        <PhotoVisual src="/images/canteen-counter.webp" alt="A school canteen counter with drinks and snacks." />
      ),
      tags: [
        { glyph: 'counter', label: 'A faster lunch line' },
        { glyph: 'wallet', label: 'Earnings credited' },
        { glyph: 'fingerprint', label: 'Amount, fingerprint, paid' },
      ],
    },
  ],
  [
    {
      href: '/parents',
      title: 'For parents',
      aspect: 'aspect-[4/5]',
      visual: <TopUpVisual />,
      tags: [
        { glyph: 'wallet', label: 'Top-ups in Rwandan francs' },
        { glyph: 'student', label: 'Student ID only' },
        { glyph: 'parent', label: 'No account to create' },
        { glyph: 'whatsapp', label: 'Top up on WhatsApp' },
      ],
    },
    {
      href: '/students',
      title: 'For students',
      aspect: 'aspect-[4/3]',
      visual: <WalletVisual />,
      tags: [
        { glyph: 'wallet', label: 'See your balance' },
        { glyph: 'ledger', label: 'Meal history' },
        { glyph: 'student', label: 'No app to install' },
      ],
    },
  ],
];

const steps: {
  glyph: GlyphName;
  title: string;
  text: string;
  href: string;
  link: string;
  pills: string[];
  tone: string;
}[] = [
  {
    glyph: 'fingerprint',
    title: 'Enroll a fingerprint',
    text: 'The school registers the student and saves a fingerprint, linked to that student’s wallet. From then on, the finger is how the canteen recognizes who is paying.',
    href: '/how-it-works',
    link: 'How enrollment works',
    pills: ['Student wallet', 'Fingerprint', 'School and class'],
    tone: 'bg-mint text-navy',
  },
  {
    glyph: 'wallet',
    title: 'Add meal money',
    text: 'A parent or the school adds Rwandan francs, from the parent wallet or with a WhatsApp message. The balance is a whole number of francs, and it is what the student can spend at the canteen.',
    href: '/parents#whatsapp',
    link: 'Top up on WhatsApp',
    pills: ['Parent wallet', 'WhatsApp', 'Rwandan francs'],
    tone: 'bg-coral text-navy',
  },
  {
    glyph: 'counter',
    title: 'Pay at the counter',
    text: 'The canteen enters the meal amount. The student places a finger on the reader. The wallet is debited, the canteen is credited, and the counter shows Paid.',
    href: '/canteens',
    link: 'For canteens',
    pills: ['Meal amount', 'Fingerprint', 'Paid'],
    tone: 'bg-sun text-navy',
  },
  {
    glyph: 'ledger',
    title: 'Every meal recorded',
    text: 'Each payment is posted and kept. Schools can see that a meal was paid, which student paid, and which canteen received it.',
    href: '/schools',
    link: 'For schools',
    pills: ['Meal history', 'Canteen earnings', 'School record'],
    tone: 'bg-pine text-white',
  },
  {
    glyph: 'shield',
    title: 'Safe by design',
    text: 'The fingerprint stays with the student. Balances are exact francs, and a completed payment remains on the record as it was.',
    href: '/security',
    link: 'Security',
    pills: ['Fingerprint', 'Exact francs', 'Posted meals'],
    tone: 'bg-lilac text-navy',
  },
];

const questions = [
  {
    q: 'Does a parent need an account to top up?',
    a: 'No. Open the parent wallet, enter your child’s Student ID, choose an amount in Rwandan francs, and confirm the payment on your phone.',
  },
  {
    q: 'Can I top up on WhatsApp?',
    a: 'Yes. Message e-KOFI on WhatsApp with the student ID, or the full name and school. Confirm the student and the amount, then approve the MTN MoMo or Airtel Money prompt on your phone.',
  },
  {
    q: 'How does a student pay for lunch?',
    a: 'The canteen enters the meal amount. The student places a finger on the reader. The wallet pays, and the counter shows Paid.',
  },
  {
    q: 'What happens to money left after lunch?',
    a: 'It stays in the wallet for the next meal. Parents can see that the money was used at school.',
  },
  {
    q: 'How does a student check the balance?',
    a: 'Create a password once with your Student ID, then sign in from a phone browser to see your balance and meal history. No app to install.',
  },
  {
    q: 'Who receives the money for a meal?',
    a: 'The canteen. When a meal is paid, the amount leaves the student wallet and is credited to the canteen.',
  },
];

const walletCards: { glyph: GlyphName; title: string; text: string; href: string; link: string; tone: string }[] = [
  {
    glyph: 'parent',
    title: 'Top up my child’s wallet',
    text: 'Use the Student ID only, or send a WhatsApp message. No account to create.',
    href: '/parents/wallet',
    link: 'Open parent wallet',
    tone: 'bg-coral',
  },
  {
    glyph: 'student',
    title: 'Open my wallet',
    text: 'Student ID and password. Works in your phone browser.',
    href: '/students/wallet',
    link: 'Student sign in',
    tone: 'bg-lilac',
  },
  {
    glyph: 'fingerprint',
    title: 'See a fingerprint payment',
    text: 'Tell us about your school and we will walk through a payment with you.',
    href: '/demo',
    link: 'Request a demo',
    tone: 'bg-mint',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="intro" className="wrap-narrow scroll-mt-24 py-[clamp(5rem,11vw,11rem)] text-center">
        <FillText
          className="t-big mx-auto max-w-5xl"
          text="e-KOFI replaces cash in the school canteen. A student places a finger, the wallet pays in Rwandan francs, and the meal is done. Wallets for students, top-ups for parents, a faster line for canteens, and a record of every meal for the school."
        />
        <LinkArrow href="/demo" className="mt-10">
          Request a demo
        </LinkArrow>
      </section>

      <section className="pb-[clamp(5rem,9vw,9rem)]">
        <SectionHead eyebrow="Who it’s for" title="One wallet for the whole lunch line" className="wrap" />
        <div className="wrap mt-[clamp(3rem,6vw,6rem)] grid gap-x-[6vw] gap-y-20 md:grid-cols-2">
          {audiences.map((column, c) => (
            <div key={c} className={`flex flex-col gap-20 md:gap-28 ${c === 1 ? 'md:pt-[clamp(8rem,20vw,22rem)]' : ''}`}>
              {column.map((card) => (
                <AudienceCard key={card.href} {...card} />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-20 flex justify-center" data-reveal>
          <ArrowButton href="/how-it-works">See how it works</ArrowButton>
        </div>
      </section>

      <section className="dome relative bg-navy text-white" aria-labelledby="steps-title">
        <Pinned />

        <ol className="wrap relative flex flex-col gap-6 pb-[clamp(5rem,10vw,10rem)]">
          {steps.map((step, i) => (
            <li key={step.title} className={`stack-card rounded-r ${step.tone}`} style={{ ['--i' as string]: i }}>
              <div className="flex min-h-[clamp(24rem,62vh,34rem)] flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
                <div className="flex items-center gap-5">
                  <Glyph name={step.glyph} className="h-11 w-11 sm:h-14 sm:w-14" />
                  <h3 className="t-h3">{step.title}</h3>
                  <span className="ml-auto hidden text-sm font-semibold opacity-60 sm:block">0{i + 1} / 0{steps.length}</span>
                </div>
                <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                  <div>
                    <p className="max-w-2xl">{step.text}</p>
                    <LinkArrow href={step.href} className="mt-6">
                      {step.link}
                    </LinkArrow>
                  </div>
                  <ul className="flex flex-wrap gap-2 lg:flex-col lg:items-end">
                    {step.pills.map((pill) => (
                      <li key={pill} className="tag-outline">
                        {pill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="wrap grid items-center gap-12 pb-[clamp(6rem,13vw,13rem)] pt-[clamp(3rem,6vw,6rem)] lg:grid-cols-2">
          <div data-reveal>
            <Eyebrow className="text-mint">About</Eyebrow>
            <h2 className="t-h2 mt-4">Who we are</h2>
            <p className="mt-6 max-w-xl text-white/80">
              e-KOFI is built in Kigali by Craft Hub Rwanda, a Rwandan software company that designs, builds and implements
              systems for institutions and businesses. We started with a practical problem: cash in the school canteen.
            </p>
            <p className="mt-4 max-w-xl text-white/80">
              Our way of working stays simple. Understand the problem, design for daily use, build and test, then improve it
              together with the schools that use it.
            </p>
            <ArrowButton href="/demo" tone="light" className="mt-9">
              Talk to us
            </ArrowButton>
          </div>
          <div className="card-visual aspect-[4/3] w-full" data-reveal style={{ ['--d' as string]: 1 }}>
            <MarkVisual />
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-14 py-[clamp(6rem,12vw,12rem)] lg:grid-cols-12">
        <div className="lg:col-span-5 lg:col-start-2" data-reveal>
          <Eyebrow>Security</Eyebrow>
          <h2 className="t-h2 mt-4 text-navy">A payment the student carries with them.</h2>
          <p className="mt-6 max-w-xl text-ink/75">
            e-KOFI confirms the student with a fingerprint, then moves the meal amount from the wallet to the canteen. Every
            payment is written down with the student, the canteen and the amount in Rwandan francs, and a posted meal stays as
            it was.
          </p>
          <ArrowButton href="/security" className="mt-9">
            How a meal is protected
          </ArrowButton>
        </div>
        <div className="card-visual aspect-[4/5] w-full lg:col-span-5 lg:col-start-8" data-reveal style={{ ['--d' as string]: 1 }}>
          <ShieldVisual />
        </div>
      </section>

      <section className="pb-[clamp(5rem,10vw,10rem)]" aria-labelledby="faq-title">
        <div className="wrap mb-12 text-center" data-reveal>
          <Eyebrow>Questions</Eyebrow>
          <h2 id="faq-title" className="t-h2 mt-4 text-navy">
            What people ask us
          </h2>
        </div>
        <Rail label="Questions and answers">
          {questions.map((item, i) => (
            <li
              key={item.q}
              className={`flex w-[min(86vw,40rem)] shrink-0 flex-col rounded-r p-8 sm:p-11 ${
                i % 2 === 0 ? 'bg-navy text-white' : 'border border-navy/25 text-navy'
              }`}
            >
              <span aria-hidden="true" className="text-[4.5rem] font-semibold leading-[0.8] text-mint">
                ?
              </span>
              <h3 className="mt-6 text-xl font-semibold leading-snug sm:text-2xl">{item.q}</h3>
              <p className={`mt-4 ${i % 2 === 0 ? 'text-white/80' : 'text-ink/75'}`}>{item.a}</p>
            </li>
          ))}
        </Rail>
      </section>

      <section className="wrap pb-[clamp(2rem,4vw,4rem)]">
        <SectionHead eyebrow="Wallets" title="Open a wallet in your browser" />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {walletCards.map((card, i) => (
            <li key={card.href} data-reveal style={{ ['--d' as string]: i }}>
              <Link href={card.href} className="card-link group flex h-full flex-col rounded-r bg-white p-7 sm:p-9">
                <span className={`card-visual flex aspect-[16/9] items-center justify-center ${card.tone}`}>
                  <span className="card-visual__media text-navy">
                    <Glyph name={card.glyph} className="h-16 w-16" />
                  </span>
                </span>
                <h3 className="mt-8 text-xl font-semibold text-navy sm:text-2xl">{card.title}</h3>
                <p className="mt-3 text-ink/70">{card.text}</p>
                <span className="link-arrow mt-auto pt-8 text-navy">
                  {card.link}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M8.5 7H17v8.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <DemoBand
        title="Ready to bring e-KOFI to your school?"
        text="See a fingerprint payment at the canteen, from the first enrollment to a meal marked Paid."
      />
    </>
  );
}

function Hero() {
  return (
    <section className="hero relative overflow-hidden pb-[clamp(4rem,7vw,7rem)]" data-progress="exit">
      <div aria-hidden="true" className="hero__shape-a shape-mint absolute -left-[16vw] top-[30%] aspect-square w-[66vw] rounded-full" />
      <div aria-hidden="true" className="hero__shape-b shape-mint-soft absolute -right-[14vw] top-[22%] aspect-square w-[48vw] rounded-full" />

      <div
        aria-hidden="true"
        className="hero__float-a card-visual absolute right-[6vw] top-[clamp(6.5rem,9vw,9rem)] z-0 aspect-[3/4] w-[clamp(8.5rem,21vw,23rem)]"
      >
        <ReaderVisual />
      </div>

      <h1 className="sr-only">e-KOFI student wallet. Cashless school canteen payments in Rwanda.</h1>
      <div aria-hidden="true" className="t-display relative z-10 select-none pt-[13.5rem] sm:pt-[clamp(11rem,19vw,17rem)] text-navy">
        <span className="hero__word hero__word--a pl-[1.5vw]">Student</span>
        <span className="hero__word hero__word--b pl-[22vw]">Wallet</span>
      </div>

      <div className="hero__float-b card-visual relative z-[5] ml-[var(--gutter)] mt-[clamp(1.5rem,3vw,3rem)] aspect-[16/10] w-[min(82vw,40rem)] lg:ml-[7vw] lg:w-[38vw]">
        <PhotoVisual src="/images/students-lunch.webp" alt="Students in school uniform eating lunch together." position="50% 35%" eager />
      </div>

      <div className="relative z-10 mt-[clamp(3.5rem,6vw,6rem)] flex flex-col items-center gap-10 px-6 text-center">
        <div>
          <p className="t-lede text-ink">Safe Money. Fast Payments. Made for Students.</p>
          <p className="mt-1 text-ink/60">Cashless school canteens in Rwanda.</p>
        </div>
        <a href="#intro" className="relative inline-flex h-32 w-32 items-center justify-center" aria-label="How it works: scroll to the introduction">
          <svg viewBox="0 0 120 120" className="badge-spin absolute inset-0 h-full w-full text-ink" aria-hidden="true">
            <defs>
              <path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
            </defs>
            <text fontSize="11" fontWeight="600" letterSpacing="2" fill="currentColor">
              <textPath href="#badge-circle" textLength="286" lengthAdjust="spacing">HOW IT WORKS · HOW IT WORKS · </textPath>
            </text>
          </svg>
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-navy text-mint transition-transform duration-300 hover:scale-105">
            <ArrowDown className="h-7 w-7" />
          </span>
        </a>
      </div>
    </section>
  );
}

function Pinned() {
  return (
    <div className="pin relative h-[280vh]" data-progress="pin">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <div aria-hidden="true" className="pin__float pin__float--1 card-visual absolute left-[36%] top-[18%] aspect-[3/4] w-[clamp(9rem,17vw,19rem)]">
          <PhotoVisual src="/images/students-lunch.webp" alt="" position="50% 40%" />
        </div>
        <div aria-hidden="true" className="pin__float pin__float--2 card-visual absolute right-[3vw] top-[8%] aspect-[4/5] w-[clamp(10rem,22vw,24rem)]">
          <PhotoVisual src="/images/canteen-fridge.webp" alt="" position="50% 45%" />
        </div>
        <div aria-hidden="true" className="pin__float pin__float--3 card-visual absolute left-[5vw] top-[34%] aspect-[4/5] w-[clamp(11rem,24vw,26rem)]">
          <CounterVisual />
        </div>
        <div aria-hidden="true" className="pin__float pin__float--4 card-visual absolute right-[18vw] top-[40%] aspect-[3/4] w-[clamp(9rem,16vw,18rem)]">
          <WalletVisual />
        </div>

        <h2 id="steps-title" className="t-h1 relative z-10 px-6 text-center">
          <span className="block">From enrollment</span>
          <span className="pin__line-b block">to a paid meal</span>
        </h2>
      </div>
    </div>
  );
}

function AudienceCard({
  href,
  title,
  tags,
  aspect,
  visual,
}: {
  href: string;
  title: string;
  tags: Tag[];
  aspect: string;
  visual: ReactNode;
}) {
  return (
    <div data-reveal>
      <Link href={href} className="card-link group block">
        <div className={`card-visual ${aspect}`}>
          <div className="card-visual__media h-full w-full">{visual}</div>
        </div>
        <h3 className="mt-6 text-xl font-semibold text-navy">{title}</h3>
      </Link>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag.label} className="tag text-navy">
            <Glyph name={tag.glyph} className="h-4 w-4" />
            {tag.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
