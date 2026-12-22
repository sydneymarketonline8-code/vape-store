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
// TEMPORARY (2026-12-23): this should be https://www.ausvapeking.com to match
// the Ausvapeking rebrand, but ausvapeking.com currently resolves to a separate
// WordPress/WooCommerce store, NOT this app on Vercel. Pointing the origin there
// made every canonical, og:url, JSON-LD url and sitemap entry on the live site
// redirect to that other store, handing it this store's search ranking.
// Flip this back to the ausvapeking.com origin the moment that domain's DNS
// points at Vercel — and make www the primary domain there, or switch this to
// the apex, so canonicals do not point at a host that 308s.
//
// To move domains, change this one line. The origin below contains the token
// "vapesau" (vapehub|vapesau|stralia) — never bulk find/replace that token.
export const SITE_URL = 'https://www.vapehubvapesaustralia.com'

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
