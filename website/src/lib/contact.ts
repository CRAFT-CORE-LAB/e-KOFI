export const contact = {
  phoneDisplay: '+250 792 431 896',
  phoneHref: 'tel:+250792431896',
  email: 'info@e-kofi.com',
  emailHref: 'mailto:info@e-kofi.com',
  place: 'Norrsken House Kigali',
  street: '1 KN 78 St',
  district: 'Kiyovu, Nyarugenge',
  city: 'Kigali, Rwanda',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Norrsken+House+Kigali+1+KN+78+St',
} as const;

/**
 * The WhatsApp number parents message to top up a student wallet: Shaka's number,
 * which forwards e-KOFI messages to the backend (see backend/docs/whatsapp-wallet-topup.md).
 * `number` is digits only with the country code. If it is emptied, the chat buttons hide.
 */
export const whatsapp = {
  number: '250799762749',
  display: '+250 799 762 749',
} as const;

/** A wa.me link that opens the chat with "Hi" already typed, or null when no number is set. */
export function whatsappHref(text = 'Hi') {
  const digits = whatsapp.number.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
