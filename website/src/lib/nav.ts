import type { GlyphName } from '@/components/Icons';

/** The centred pill navigation. */
export const nav = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/schools', label: 'Schools' },
  { href: '/parents', label: 'Parents' },
  { href: '/students', label: 'Students' },
  { href: '/canteens', label: 'Canteens' },
  { href: '/security', label: 'Security' },
] as const;

/** Wallet pages, reached from the menu, the footer and the home page. */
export const wallets = [
  { href: '/parents/wallet', label: 'Parent wallet' },
  { href: '/students/wallet', label: 'Student wallet' },
] as const;

/** The row of large tiles at the top of the footer. */
export const audienceTiles: { href: string; label: string; glyph: GlyphName }[] = [
  { href: '/schools', label: 'For schools', glyph: 'school' },
  { href: '/parents', label: 'For parents', glyph: 'parent' },
  { href: '/students', label: 'For students', glyph: 'student' },
  { href: '/canteens', label: 'For canteens', glyph: 'counter' },
  { href: '/security', label: 'Security', glyph: 'shield' },
];
