// Store-wide contact + payment config.

// Canonical origin for canonicals, og:url, JSON-LD, robots.txt and the sitemap.
//
// Hardcoded (no env override), for the same reason as WHATSAPP_NUMBER below: a
// stale NEXT_PUBLIC_SITE_URL in the host silently overrode this and pointed the
// ENTIRE live site — every canonical, og:url, JSON-LD url, the robots.txt Host
// and every sitemap URL — at www.vapesau.com.au, a suspended domain. Two
// brands have now been suspended (aussievape.com.au, then vapesau.com.au), and
// vapehubvapesaustralia.com was retired in the Ausvapeking rebrand, so
// the origin must not be settable from outside the repo.
//
// NOTE: this origin is correct for the Ausvapeking brand but is AHEAD of DNS.
// As of 2026-12-23 ausvapeking.com still points at OrangeHost (209.172.2.60),
// where a separate WordPress/WooCommerce store is served, and www 301s to that
// apex; this app is served from Vercel. Until ausvapeking.com's DNS is pointed
// at Vercel, every canonical, og:url, JSON-LD url and sitemap entry here
// resolves to that other store. Set deliberately, with that understood.
//
// On cutover: make www the primary domain in Vercel (this origin uses www), or
// change this to the apex — a canonical must not point at a host that 308s.
// Move MX to a dedicated mail host FIRST: the MX record is the apex itself, so
// repointing the apex A record breaks every @ausvapeking.com mailbox.
//
// To move domains, change this one line.
export const SITE_URL = 'https://www.ausvapeking.com'

// Brand tagline / logo strapline. Deliberately differentiated from the sibling
// site aussievapes.com.au (see memory) — do NOT use "Australia's #1 / largest".
export const SITE_TAGLINE = 'Vape Deals, Bundles & Bulk Packs'

// WhatsApp number in international format, digits only (for wa.me links).
// Hardcoded (no env override) so a stale NEXT_PUBLIC_WHATSAPP_NUMBER in the
// host can't bring back a previous/banned number. To change it, edit here.
export const WHATSAPP_NUMBER = '61468224122'

// Social profile links. Only entries with a real URL are rendered (no dead "#"
// links). Add your handles here, e.g. { name: 'Instagram', url: 'https://instagram.com/ausvapeking' }.
export const SOCIAL_LINKS: { name: 'Instagram' | 'Facebook' | 'Twitter'; url: string }[] = [
  // { name: 'Instagram', url: 'https://instagram.com/yourhandle' },
  // { name: 'Facebook',  url: 'https://facebook.com/yourpage' },
]

export type PaymentMethod = 'payid' | 'crypto'

export const PAYMENT_METHODS: { id: PaymentMethod; label: string; blurb: string }[] = [
  { id: 'payid', label: 'PayID', blurb: 'Instant bank transfer via PayID' },
  { id: 'crypto', label: 'Cryptocurrency', blurb: 'Pay with BTC, ETH, USDT & more' },
]

export function paymentMethodLabel(method?: string | null): string {
  return PAYMENT_METHODS.find(m => m.id === method)?.label ?? 'PayID or Cryptocurrency'
}

/** Build a wa.me deep link with a prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
