import Link from 'next/link';
import { Glyph } from '@/components/Icons';
import { contact } from '@/lib/contact';
import { audienceTiles, nav, wallets } from '@/lib/nav';
import { socialLinks } from '@/lib/social';

export function Footer() {
  return (
    <footer className="relative -mt-[calc(var(--radius)*1.6)] bg-navy pt-[calc(var(--radius)*1.6)] text-white">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {audienceTiles.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="tile flex aspect-[1.35] flex-col justify-between border border-white/20 p-5 sm:p-7 lg:-ml-px"
          >
            <Glyph name={tile.glyph} className="h-9 w-9 self-end sm:h-11 sm:w-11" />
            <span className="text-lg font-semibold sm:text-xl">{tile.label}</span>
          </Link>
        ))}
      </div>

      <div className="wrap grid gap-12 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:pt-20">
        <div>
          <img src="/logo.png" alt="e-KOFI" className="h-10 w-auto rounded-lg bg-white px-3 py-2" />
          <p className="mt-6 max-w-sm text-white/80">Safe Money. Fast Payments. Made for Students.</p>
          <p className="mt-2 max-w-sm text-sm text-white/55">Built in Kigali by Craft Hub Rwanda.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-2.5">
            {[...nav, ...wallets, { href: '/demo', label: 'Request a demo' }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/85 hover:text-mint">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <p>
            <a href={contact.emailHref} className="hover:text-mint">
              {contact.email}
            </a>
          </p>
          <p>
            <a href={contact.phoneHref} className="hover:text-mint">
              {contact.phoneDisplay}
            </a>
          </p>
          <p className="mt-6 text-white/85">
            {contact.place}
            <br />
            {contact.street}, {contact.district}
            <br />
            {contact.city}
          </p>
          <p className="mt-2">
            <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className="text-sm text-mint hover:text-white">
              Open in Maps
            </a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-white px-4 text-sm font-semibold text-navy hover:bg-mint"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} e-KOFI. Meal payments by fingerprint.</p>
        <p>Powered by Craft Hub Rwanda</p>
      </div>
    </footer>
  );
}
