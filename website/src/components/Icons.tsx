type IconProps = { className?: string };

export function FingerprintIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M24 40V27" />
        <path d="M16.5 36.5C13 33.2 11 29 11 24a13 13 0 0 1 26 0c0 2.8-.5 5.2-1.4 7.4" />
        <path d="M19 33.5c-2.2-2.2-3.4-5-3.4-8.5a8.4 8.4 0 0 1 16.8 0c0 2-.3 3.8-.9 5.4" />
        <path d="M21.2 30c-1.1-1.4-1.7-3.2-1.7-5.2a4.5 4.5 0 0 1 9 0c0 1.1-.2 2.1-.5 3" />
        <path d="M13 22.5a11.2 11.2 0 0 1 21.2-5" />
      </g>
    </svg>
  );
}

/* Solid glyphs: bold single-colour marks for steps, tiles and tags. */

export function FingerprintGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round">
        <path d="M24 42V28" />
        <path d="M14.5 38C10.5 34.4 8 29.6 8 24a16 16 0 0 1 32 0c0 3-.5 5.8-1.6 8.3" />
        <path d="M18.6 33.6c-2-2.4-3.1-5.4-3.1-9a8.5 8.5 0 0 1 17 0c0 1.9-.3 3.6-.8 5.2" />
      </g>
    </svg>
  );
}

export function WalletGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M8 14a6 6 0 0 1 6-6h18l4 6H8Z" fill="currentColor" />
      <path
        fillRule="evenodd"
        d="M6 18a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V18Zm27 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CounterGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 6a16 16 0 0 1 16 16H8A16 16 0 0 1 24 6Z" fill="currentColor" />
      <rect x="4" y="26" width="40" height="6" rx="3" fill="currentColor" />
      <rect x="10" y="36" width="28" height="6" rx="3" fill="currentColor" />
    </svg>
  );
}

export function LedgerGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="6" y="6" width="36" height="9" rx="4.5" fill="currentColor" />
      <rect x="6" y="19.5" width="26" height="9" rx="4.5" fill="currentColor" />
      <rect x="6" y="33" width="36" height="9" rx="4.5" fill="currentColor" />
      <circle cx="39" cy="24" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function ShieldGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M24 4 41 10.5v12.6C41 33.5 34 40.6 24 45 14 40.6 7 33.5 7 23.1V10.5L24 4Zm-6.6 19.4-2.8 2.8 6.6 6.6 12.6-12.6-2.8-2.8-9.8 9.8-3.8-3.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SchoolGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 4 44 16H4L24 4Z" fill="currentColor" />
      <path fillRule="evenodd" d="M8 20h32v22H28V31a4 4 0 0 0-8 0v11H8V20Z" fill="currentColor" />
    </svg>
  );
}

export function ParentGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="17" cy="12" r="7" fill="currentColor" />
      <circle cx="34" cy="20" r="5" fill="currentColor" />
      <path d="M4 42a13 13 0 0 1 26 0H4Z" fill="currentColor" />
      <path d="M26 42a9 9 0 0 1 18 0H26Z" fill="currentColor" />
    </svg>
  );
}

export function StudentGlyph({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 6 46 17 24 28 2 17 24 6Z" fill="currentColor" />
      <path d="M11 24.5v9C14 38 34 38 37 33.5v-9L24 31l-13-6.5Z" fill="currentColor" />
    </svg>
  );
}

export function SparkGlyph({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.88 9.88 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z"
      />
    </svg>
  );
}

export const glyphs = {
  fingerprint: FingerprintGlyph,
  wallet: WalletGlyph,
  counter: CounterGlyph,
  ledger: LedgerGlyph,
  shield: ShieldGlyph,
  school: SchoolGlyph,
  parent: ParentGlyph,
  student: StudentGlyph,
  whatsapp: WhatsAppIcon,
} as const;

export type GlyphName = keyof typeof glyphs;

export function Glyph({ name, className }: { name: GlyphName; className?: string }) {
  const Icon = glyphs[name];
  return <Icon className={className} />;
}
